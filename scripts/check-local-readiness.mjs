import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { once } from 'node:events'
import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { createServer } from 'node:net'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { performance } from 'node:perf_hooks'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { format as formatWithPrettier } from 'prettier'

const siteRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const webRoot = join(siteRoot, 'apps', 'web')
const appRoot = join(webRoot, 'app')
const publicRoot = join(webRoot, 'public')
const buildRoot = join(webRoot, '.next')
const baselinePath = join(
  siteRoot,
  'docs',
  'reference',
  'generated',
  'site-local-readiness-baseline.json',
)
const environmentSchemaPath = join(
  siteRoot,
  'docs',
  'reference',
  'site-environment-variable-contract.json',
)
const writeBaseline = process.argv.includes('--write-baseline')
const testSourceInputDigest = process.argv.includes(
  '--test-source-input-digest',
)
const excludedDirectories = new Set([
  '.next',
  '.turbo',
  'coverage',
  'node_modules',
])
const failures = []

const fail = (message) => failures.push(message)
const delay = (milliseconds) =>
  new Promise((resolveDelay) => setTimeout(resolveDelay, milliseconds))

const walk = (directory) => {
  if (!existsSync(directory)) return []
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (excludedDirectories.has(entry.name)) return []
    const path = join(directory, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })
}

const sha256 = (value) => createHash('sha256').update(value).digest('hex')

let environmentSchema
try {
  environmentSchema = JSON.parse(readFileSync(environmentSchemaPath, 'utf8'))
} catch (error) {
  fail(
    `Site environment-variable contract is unreadable: ${error instanceof Error ? error.message : String(error)}`,
  )
  environmentSchema = { variables: [] }
}

const environmentVariables = Array.isArray(environmentSchema.variables)
  ? environmentSchema.variables
  : []
const siteUrlVariable = environmentVariables.find(
  (entry) => entry?.name === 'NEXT_PUBLIC_SITE_URL',
)
if (environmentSchema.schemaVersion !== 1) {
  fail('Site environment-variable contract schemaVersion must be 1')
}
if (environmentSchema.repository !== 'unisane-site') {
  fail('Site environment-variable contract repository must be unisane-site')
}
if (environmentVariables.length !== 1 || !siteUrlVariable) {
  fail(
    'Site environment-variable contract must declare only NEXT_PUBLIC_SITE_URL',
  )
}
if (siteUrlVariable?.secret !== false) {
  fail('NEXT_PUBLIC_SITE_URL must be declared public, not secret')
}
if (siteUrlVariable?.approvedValueState !== 'unresolved') {
  fail(
    'NEXT_PUBLIC_SITE_URL must remain unresolved until its domain owner approves it',
  )
}
if (
  siteUrlVariable?.requirements?.publicRelease !==
    'owner-approved-value-required' ||
  siteUrlVariable?.requirements?.productionDeployment !==
    'owner-approved-provider-value-required'
) {
  fail(
    'NEXT_PUBLIC_SITE_URL must remain fail-closed for release and deployment',
  )
}
try {
  const placeholder = new URL(siteUrlVariable?.safePlaceholder)
  if (
    placeholder.protocol !== 'https:' ||
    placeholder.hostname !== 'example.invalid' ||
    placeholder.username ||
    placeholder.password ||
    placeholder.pathname !== '/' ||
    placeholder.search ||
    placeholder.hash
  ) {
    fail(
      'NEXT_PUBLIC_SITE_URL safe placeholder must be the reserved https://example.invalid origin',
    )
  }
} catch {
  fail('NEXT_PUBLIC_SITE_URL safe placeholder must be an absolute URL')
}

const normaliseRoute = (route) => {
  if (route === '/') return route
  return route.replace(/\/+$/, '') || '/'
}

const percentile = (values, percentage) => {
  const sorted = [...values].sort((left, right) => left - right)
  const index = Math.min(
    sorted.length - 1,
    Math.max(0, Math.ceil((percentage / 100) * sorted.length) - 1),
  )
  return Number((sorted[index] ?? 0).toFixed(3))
}

const decodeEntities = (value) =>
  value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))

const parseAttributes = (source) => {
  const attributes = {}
  const pattern = /\s([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
  for (const match of source.matchAll(pattern)) {
    attributes[match[1].toLowerCase()] = decodeEntities(
      match[2] ?? match[3] ?? match[4] ?? '',
    )
  }
  return attributes
}

const stripMarkup = (source) =>
  decodeEntities(
    source
      .replace(/<!--.*?-->/gs, ' ')
      .replace(/<(?:script|style)\b[^>]*>.*?<\/(?:script|style)>/gis, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim()

const findTags = (html, tagName) =>
  [...html.matchAll(new RegExp(`<${tagName}\\b([^>]*)>`, 'gi'))].map((match) =>
    parseAttributes(match[1]),
  )

const findContainerTags = (html, tagName) =>
  [
    ...html.matchAll(
      new RegExp(`<${tagName}\\b([^>]*)>([\\s\\S]*?)<\\/${tagName}>`, 'gi'),
    ),
  ].map((match) => ({
    attributes: parseAttributes(match[1]),
    text: stripMarkup(match[2]),
  }))

const attributeValue = (attributes, name) => attributes[name.toLowerCase()]

const sourceFiles = walk(webRoot).filter((path) =>
  new Set(['.js', '.mjs', '.ts', '.tsx']).has(extname(path)),
)
const pageFiles = walk(appRoot).filter((path) => path.endsWith('page.tsx'))
const routes = pageFiles
  .map((path) => {
    const directory = relative(appRoot, dirname(path)).replaceAll('\\', '/')
    return directory ? `/${directory}` : '/'
  })
  .map(normaliseRoute)
  .sort()
const routeSet = new Set(routes)
const officialOrigin = 'https://www.unisane.com'
const invoicePdf = '/marketing/billing/gst-invoice.pdf'
const menuCredits = '/marketing/home/register-photos-credits.txt'

const inputFiles = [
  ...walk(webRoot),
  join(siteRoot, '.node-version'),
  environmentSchemaPath,
  join(siteRoot, 'package.json'),
  join(siteRoot, 'pnpm-lock.yaml'),
  join(siteRoot, 'pnpm-workspace.yaml'),
  join(siteRoot, 'turbo.json'),
  join(siteRoot, 'scripts', 'check-local-readiness.mjs'),
]
  .filter(
    (path) =>
      existsSync(path) &&
      !path.endsWith('.tsbuildinfo') &&
      !path.includes(`${join(webRoot, '.next')}/`) &&
      !path.includes(`${join(webRoot, '.turbo')}/`),
  )
  .sort((left, right) =>
    relative(siteRoot, left).localeCompare(relative(siteRoot, right)),
  )

const createSourceInputDigest = (overrides = new Map()) => {
  const sourceInputHash = createHash('sha256')
  for (const path of inputFiles) {
    sourceInputHash.update(relative(siteRoot, path))
    sourceInputHash.update('\0')
    sourceInputHash.update(overrides.get(path) ?? readFileSync(path))
    sourceInputHash.update('\0')
  }
  return sourceInputHash.digest('hex')
}

const sourceInputDigest = createSourceInputDigest()
const inputDigestMutationTargets = [
  join(siteRoot, '.node-version'),
  environmentSchemaPath,
  join(siteRoot, 'pnpm-lock.yaml'),
]
const inputDigestMutationRegression = inputDigestMutationTargets.map((path) => {
  const mutatedBytes = Buffer.concat([
    readFileSync(path),
    Buffer.from('\0local-readiness-regression-byte'),
  ])
  const mutatedDigest = createSourceInputDigest(new Map([[path, mutatedBytes]]))
  const changed = mutatedDigest !== sourceInputDigest
  if (!changed) {
    fail(
      `source input digest did not change for an in-memory mutation of ${relative(siteRoot, path)}`,
    )
  }
  return {
    path: relative(siteRoot, path),
    changed,
    mutatedDigest,
  }
})

const stableProjection = (value) => ({
  schemaVersion: value.schemaVersion,
  generatedBy: value.generatedBy,
  sourceInputDigest: value.sourceInputDigest,
  methodology: value.methodology,
  environment: {
    node: value.environment.node,
    packageManager: value.environment.packageManager,
    next: value.environment.next,
  },
  scope: value.scope,
  assertions: value.assertions,
  baselines: {
    performance: {
      evaluation: value.baselines.performance.evaluation,
      ownerThresholds: value.baselines.performance.ownerThresholds,
      method: value.baselines.performance.method,
    },
    bundle: {
      ...value.baselines.bundle,
      routeHtml: value.baselines.bundle.routeHtml.map(
        ({ route, htmlBytes }) => ({ route, htmlBytes }),
      ),
    },
    images: value.baselines.images,
  },
})

const stableReceiptsEqual = (left, right) =>
  JSON.stringify(stableProjection(left)) ===
  JSON.stringify(stableProjection(right))

if (testSourceInputDigest) {
  if (!existsSync(baselinePath)) {
    fail('local readiness baseline is missing')
  } else {
    const expected = JSON.parse(readFileSync(baselinePath, 'utf8'))
    const currentCandidate = { ...expected, sourceInputDigest }
    for (const field of [
      'platform',
      'architecture',
      'node',
      'packageManager',
      'next',
    ]) {
      const observedOnly = field === 'platform' || field === 'architecture'
      const changed = {
        ...currentCandidate,
        environment: { ...expected.environment, [field]: 'different' },
      }
      if (stableReceiptsEqual(currentCandidate, changed) !== observedOnly) {
        fail(`incorrect readiness comparison for environment.${field}`)
      }
    }
    if (!stableReceiptsEqual(expected, currentCandidate)) {
      fail(
        'committed local readiness baseline is stale before the input-digest regression',
      )
    }
    for (const result of inputDigestMutationRegression) {
      const mutatedCandidate = {
        ...currentCandidate,
        sourceInputDigest: result.mutatedDigest,
      }
      if (stableReceiptsEqual(currentCandidate, mutatedCandidate)) {
        fail(
          `stable baseline comparison ignored an in-memory mutation of ${result.path}`,
        )
      }
    }
  }
  console.log(
    JSON.stringify(
      {
        result: failures.length === 0 ? 'pass' : 'fail',
        mode: 'test-source-input-digest',
        network: 'none',
        repositoryMutation: 'none',
        sourceInputDigest,
        cases: inputDigestMutationRegression.map(({ path, changed }) => ({
          path,
          changed,
          staleBaselineDetected: changed,
        })),
        failures,
      },
      null,
      2,
    ),
  )
  process.exit(failures.length === 0 ? 0 : 1)
}

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
const placeholderOrigin =
  siteUrlVariable?.safePlaceholder || 'https://example.invalid'
let canonicalOrigin = placeholderOrigin
if (configuredSiteUrl) {
  const url = URL.parse(configuredSiteUrl)
  if (
    url &&
    [officialOrigin, placeholderOrigin].includes(url.origin) &&
    url.href === `${url.origin}/`
  ) {
    canonicalOrigin = url.origin
  } else {
    fail(
      `Leave NEXT_PUBLIC_SITE_URL unset for previews or use ${officialOrigin} for production`,
    )
  }
}

const routeHtml = new Map()
for (const route of routes) {
  const file =
    route === '/'
      ? join(buildRoot, 'server', 'app', 'index.html')
      : join(buildRoot, 'server', 'app', `${route.slice(1)}.html`)
  if (!existsSync(file)) {
    fail(
      `built route HTML is missing for ${route}: ${relative(siteRoot, file)}`,
    )
    continue
  }
  routeHtml.set(route, readFileSync(file, 'utf8'))
}

const frameworkErrorSurfaces = {
  customNotFoundSource: existsSync(join(appRoot, 'not-found.tsx')),
  customErrorSource: existsSync(join(appRoot, 'error.tsx')),
  customGlobalErrorSource: existsSync(join(appRoot, 'global-error.tsx')),
  builtFrameworkNotFound: existsSync(
    join(buildRoot, 'server', 'app', '_not-found.html'),
  ),
  builtFrameworkGlobalError: existsSync(
    join(buildRoot, 'server', 'app', '_global-error.html'),
  ),
}
if (!frameworkErrorSurfaces.builtFrameworkNotFound) {
  fail('Next.js framework not-found artifact is missing')
}
if (!frameworkErrorSurfaces.builtFrameworkGlobalError) {
  fail('Next.js framework global-error artifact is missing')
}

const routeAnalyses = []
const routeIds = new Map()
const routeLinks = new Map()
const crossPageSections = []

for (const route of routes) {
  const html = routeHtml.get(route)
  if (!html) continue
  const htmlTags = findTags(html, 'html')
  const mainTags = findContainerTags(html, 'main')
  const navTags = findContainerTags(html, 'nav')
  const imageTags = findTags(html, 'img')
  const buttonTags = findContainerTags(html, 'button')
  const anchorTags = findContainerTags(html, 'a')
  const footers = [
    ...html.matchAll(/<unisane-footer\b[^>]*>([\s\S]*?)<\/unisane-footer>/gi),
  ]
  if (footers.length !== 1) fail(`${route}: expected one shared footer`)
  const footerLinks = findTags(footers[0]?.[1] ?? '', 'a').map((a) => a.href)
  if (new Set(footerLinks).size !== footerLinks.length)
    fail(`${route}: repeated footer destination`)
  for (const target of [...routes, '/en-in/pos/restaurant']) {
    if (!footerLinks.includes(target))
      fail(`${route}: missing footer destination ${target}`)
  }
  const headingMatches = [
    ...html.matchAll(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi),
  ]
  const headingLevels = headingMatches.map((match) => Number(match[1]))
  const ids = findTags(html, '[a-z][a-z0-9:-]*')
    .map((attributes) => attributeValue(attributes, 'id'))
    .filter(Boolean)
  const idSet = new Set(ids)
  routeIds.set(route, idSet)

  if (
    htmlTags.length !== 1 ||
    !['en', 'en-IN'].includes(attributeValue(htmlTags[0], 'lang'))
  ) {
    fail(`${route}: expected one html element with lang="en" or lang="en-IN"`)
  }
  if (mainTags.length !== 1)
    fail(`${route}: expected exactly one main landmark`)
  if (headingLevels.filter((level) => level === 1).length !== 1) {
    fail(`${route}: expected exactly one h1`)
  }
  for (let index = 1; index < headingLevels.length; index += 1) {
    if (headingLevels[index] > headingLevels[index - 1] + 1) {
      fail(
        `${route}: heading level skips from h${headingLevels[index - 1]} to h${headingLevels[index]}`,
      )
    }
  }
  if (ids.length !== idSet.size) fail(`${route}: duplicate HTML id exists`)

  for (const navigation of navTags) {
    const label =
      attributeValue(navigation.attributes, 'aria-label') ||
      attributeValue(navigation.attributes, 'aria-labelledby')
    if (!label) fail(`${route}: nav landmark has no accessible name`)
  }
  for (const image of imageTags) {
    if (!Object.hasOwn(image, 'alt'))
      fail(`${route}: image has no alt attribute`)
  }
  for (const button of buttonTags) {
    const name = attributeValue(button.attributes, 'aria-label') || button.text
    if (!name) fail(`${route}: button has no accessible name`)
  }
  for (const anchor of anchorTags) {
    const href = attributeValue(anchor.attributes, 'href')
    const name = attributeValue(anchor.attributes, 'aria-label') || anchor.text
    if (href?.includes('#')) fail(`${route}: hash link is not allowed: ${href}`)
    const targetId = attributeValue(anchor.attributes, 'data-section')
    if (targetId) crossPageSections.push({ sourceRoute: route, href, targetId })
    if (href && !name) fail(`${route}: link ${href} has no accessible name`)
    if (attributeValue(anchor.attributes, 'target') === '_blank') {
      const rel = attributeValue(anchor.attributes, 'rel') ?? ''
      if (!/(?:^|\s)(?:noopener|noreferrer)(?:\s|$)/.test(rel)) {
        fail(`${route}: external target ${href} lacks noopener/noreferrer`)
      }
    }
  }

  for (const attributes of findTags(html, '[a-z][a-z0-9:-]*')) {
    for (const relationship of ['aria-controls', 'aria-labelledby']) {
      const references = (attributeValue(attributes, relationship) ?? '')
        .split(/\s+/)
        .filter(Boolean)
      for (const reference of references) {
        if (
          relationship === 'aria-controls' &&
          attributeValue(attributes, 'role') === 'tab' &&
          attributeValue(attributes, 'aria-selected') !== 'true'
        ) {
          continue
        }
        if (!idSet.has(reference)) {
          fail(`${route}: ${relationship} references missing id ${reference}`)
        }
      }
    }
  }

  const title = stripMarkup(
    html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '',
  )
  const metaTags = findTags(html, 'meta')
  const linkTags = findTags(html, 'link')
  const findMeta = (attributeName, value) =>
    metaTags.find(
      (attributes) =>
        attributeValue(attributes, attributeName)?.toLowerCase() ===
        value.toLowerCase(),
    )
  const description = attributeValue(
    findMeta('name', 'description') ?? {},
    'content',
  )
  const robots = attributeValue(findMeta('name', 'robots') ?? {}, 'content')
  const openGraphTitle = attributeValue(
    findMeta('property', 'og:title') ?? {},
    'content',
  )
  const openGraphDescription = attributeValue(
    findMeta('property', 'og:description') ?? {},
    'content',
  )
  const openGraphUrl = attributeValue(
    findMeta('property', 'og:url') ?? {},
    'content',
  )
  const twitterCard = attributeValue(
    findMeta('name', 'twitter:card') ?? {},
    'content',
  )
  const canonical = attributeValue(
    linkTags.find((attributes) =>
      (attributeValue(attributes, 'rel') ?? '')
        .split(/\s+/)
        .includes('canonical'),
    ) ?? {},
    'href',
  )
  const expectedCanonical =
    route === '/' ? canonicalOrigin : new URL(route, canonicalOrigin).toString()
  if (!title) fail(`${route}: title metadata is missing`)
  if (!description) fail(`${route}: description metadata is missing`)
  const directives = new Set(robots?.toLowerCase().split(/[\s,]+/))
  if (
    !directives.has('noindex') ||
    directives.has('index') ||
    !directives.has('follow') ||
    directives.has('nofollow') ||
    directives.has('none')
  ) {
    fail(`${route}: expected robots noindex, follow`)
  }
  if (!openGraphTitle || !openGraphDescription || !openGraphUrl) {
    fail(`${route}: required Open Graph metadata is incomplete`)
  }
  if (!twitterCard) fail(`${route}: Twitter card metadata is missing`)
  if (canonical !== expectedCanonical) {
    fail(
      `${route}: canonical ${canonical ?? '<missing>'} does not match ${expectedCanonical}`,
    )
  }
  if (openGraphUrl !== expectedCanonical) {
    fail(
      `${route}: og:url ${openGraphUrl ?? '<missing>'} does not match ${expectedCanonical}`,
    )
  }

  for (const [attributeName, attributeValueName] of [
    ['property', 'og:image'],
    ['name', 'twitter:image'],
  ]) {
    const images = metaTags.filter(
      (attributes) =>
        attributeValue(attributes, attributeName) === attributeValueName,
    )
    if (images.length !== 1 || !attributeValue(images[0], 'content')) {
      fail(`${route}: expected one ${attributeValueName} URL`)
      continue
    }
    const target = new URL(
      attributeValue(images[0], 'content'),
      canonicalOrigin,
    )
    if (
      target.origin !== canonicalOrigin ||
      !target.pathname.startsWith('/images/') ||
      !existsSync(join(publicRoot, target.pathname.slice(1)))
    ) {
      fail(
        `${route}: invalid local ${attributeValueName} target: ${target.pathname}`,
      )
    }
  }

  const links = anchorTags
    .map((anchor) => attributeValue(anchor.attributes, 'href'))
    .filter(Boolean)
  if (route === '/') {
    if (!findContainerTags(html, 'h1')[0]?.text) {
      fail('Homepage headline is empty')
    }
    if (!navTags.length) fail('Homepage navigation is missing')
    const pos = '/en-in/pos'
    const resources = '/en-in/resources/'
    const destinations = new Set(links)
    if (
      !buttonTags.some(
        ({ attributes }) =>
          attributeValue(attributes, 'aria-controls') === 'contact',
      )
    )
      fail('Homepage is missing a control for contact')
    if (
      !crossPageSections.some(
        ({ sourceRoute, href, targetId }) =>
          sourceRoute === route &&
          href === '/en-in/business' &&
          targetId === 'how-it-works',
      )
    )
      fail('Homepage is missing the Business demo link')
    for (const href of [
      pos,
      `${pos}/restaurant`,
      `${pos}/restaurant/cafe`,
      `${pos}/restaurant/bakery`,
      `${pos}/restaurant/quick-service`,
      `${pos}/restaurant/pricing`,
      resources + 'food-cost-calculator',
      resources + 'restaurant-menu-excel',
      resources + 'restaurant-daily-sales-report',
      resources + 'choose-restaurant-pos',
      ...routes.filter((path) => path.startsWith('/en-in/business')),
      menuCredits,
    ]) {
      if (!destinations.has(href)) fail(`Homepage is missing a link to ${href}`)
    }
  }
  if (route === '/en-in/business/billing' && !links.includes(invoicePdf)) {
    fail('Billing must link to its sample GST invoice')
  }
  routeLinks.set(route, links)
  routeAnalyses.push({
    route,
    title,
    descriptionBytes: Buffer.byteLength(description ?? ''),
    canonical,
    robots,
    headingLevels,
    mainCount: mainTags.length,
    navLabels: navTags.map(
      (navigation) =>
        attributeValue(navigation.attributes, 'aria-label') ??
        attributeValue(navigation.attributes, 'aria-labelledby'),
    ),
    imageCount: imageTags.length,
    buttonCount: buttonTags.length,
    linkCount: anchorTags.length,
  })
}

const adjacency = new Map(routes.map((route) => [route, new Set()]))
for (const { sourceRoute, href, targetId } of crossPageSections) {
  if (!routeIds.get(href)?.has(targetId)) {
    fail(`${sourceRoute}: ${href} is missing section ${targetId}`)
  }
}
for (const [sourceRoute, links] of routeLinks) {
  for (const rawLink of links) {
    let target
    try {
      target = new URL(rawLink, `http://site.local${sourceRoute}`)
    } catch {
      fail(`${sourceRoute}: invalid link target ${rawLink}`)
      continue
    }
    if (target.origin === officialOrigin) {
      fail(`${sourceRoute}: use a root-relative navigation link for ${rawLink}`)
      continue
    }
    if (/^\/en-in\/(?:pos|resources)(?:\/|$)/.test(target.pathname)) {
      if (rawLink !== target.pathname)
        fail(
          `${sourceRoute}: expected a root-relative POS path, found ${rawLink}`,
        )
      continue
    }
    if (target.origin !== 'http://site.local') continue
    if ([invoicePdf, menuCredits].includes(target.pathname)) continue
    const targetRoute = normaliseRoute(target.pathname)
    if (!routeSet.has(targetRoute)) {
      fail(`${sourceRoute}: internal route target does not exist: ${rawLink}`)
      continue
    }
    adjacency.get(sourceRoute)?.add(targetRoute)
  }
}

const findJourney = (start, goal) => {
  const queue = [[start]]
  const visited = new Set([start])
  while (queue.length > 0) {
    const path = queue.shift()
    const current = path.at(-1)
    if (current === goal) return path
    for (const next of adjacency.get(current) ?? []) {
      if (visited.has(next)) continue
      visited.add(next)
      queue.push([...path, next])
    }
  }
  return undefined
}

const visitorJourneys = []
for (const route of routes) {
  const fromHome = findJourney('/', route)
  const toHome = findJourney(route, '/')
  if (!fromHome) fail(`no retained navigation journey reaches ${route} from /`)
  if (!toHome) fail(`no retained navigation journey returns from ${route} to /`)
  visitorJourneys.push({ route, fromHome, toHome })
}

const imageDimensions = (buffer, extension) => {
  if (
    extension === '.png' &&
    buffer.length >= 24 &&
    buffer.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
  ) {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) }
  }
  if (
    extension === '.ico' &&
    buffer.length >= 22 &&
    buffer.readUInt16LE(0) === 0 &&
    buffer.readUInt16LE(2) === 1
  ) {
    return {
      width: buffer[6] === 0 ? 256 : buffer[6],
      height: buffer[7] === 0 ? 256 : buffer[7],
    }
  }
  return { width: null, height: null }
}

const imageFiles = walk(publicRoot)
  .filter((path) => /\.(?:avif|ico|jpe?g|png|svg|webp)$/.test(path))
  .sort((left, right) =>
    relative(publicRoot, left).localeCompare(relative(publicRoot, right)),
  )
const imageAssets = imageFiles.map((path) => {
  const buffer = readFileSync(path)
  const digest = sha256(buffer)
  if (!path.endsWith(`.${digest.slice(0, 12)}${extname(path)}`)) {
    fail(
      `${relative(publicRoot, path)}: stale image filename. Run pnpm images:version`,
    )
  }
  return {
    path: `/${relative(publicRoot, path).replaceAll('\\', '/')}`,
    bytes: buffer.length,
    sha256: digest,
    ...imageDimensions(buffer, extname(path)),
  }
})

const staticChunksRoot = join(buildRoot, 'static', 'chunks')
const bundleAssets = walk(staticChunksRoot)
  .filter((path) => new Set(['.css', '.js']).has(extname(path)))
  .sort((left, right) =>
    relative(staticChunksRoot, left).localeCompare(
      relative(staticChunksRoot, right),
    ),
  )
  .map((path) => {
    const buffer = readFileSync(path)
    return {
      path: relative(buildRoot, path).replaceAll('\\', '/'),
      type: extname(path).slice(1),
      bytes: buffer.length,
      gzipBytes: gzipSync(buffer, { level: 9 }).length,
    }
  })
if (bundleAssets.length === 0)
  fail('built JavaScript/CSS chunk inventory is empty')

const builtRouteAssets = routes.map((route) => {
  const html = routeHtml.get(route) ?? ''
  const buffer = Buffer.from(html)
  return {
    route,
    htmlBytes: buffer.length,
    htmlGzipBytes: gzipSync(buffer, { level: 9 }).length,
  }
})

const reservePort = async () => {
  const server = createServer()
  server.unref()
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const address = server.address()
  const port = typeof address === 'object' && address ? address.port : undefined
  await new Promise((resolveClose) => server.close(resolveClose))
  if (!port) throw new Error('could not reserve a loopback port')
  return port
}

const runLoopbackChecks = async () => {
  const port = await reservePort()
  const origin = `http://127.0.0.1:${port}`
  const child = spawn(
    process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm',
    [
      '--filter',
      '@unisane-site/web',
      'exec',
      'next',
      'start',
      '--hostname',
      '127.0.0.1',
      '--port',
      String(port),
    ],
    {
      cwd: siteRoot,
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  )
  let logs = ''
  const capture = (chunk) => {
    logs = `${logs}${chunk.toString('utf8')}`.slice(-16_384)
  }
  child.stdout.on('data', capture)
  child.stderr.on('data', capture)

  const stop = async () => {
    if (child.exitCode !== null) return
    child.kill('SIGTERM')
    await Promise.race([once(child, 'exit'), delay(3_000)])
    if (child.exitCode === null) child.kill('SIGKILL')
  }

  try {
    const deadline = Date.now() + 30_000
    let ready = false
    while (Date.now() < deadline && child.exitCode === null) {
      try {
        const response = await fetch(`${origin}/`)
        await response.arrayBuffer()
        if (response.status === 200) {
          ready = true
          break
        }
      } catch {
        await delay(100)
      }
    }
    if (!ready) throw new Error(`Next server did not become ready.\n${logs}`)

    const sitemap = await (await fetch(origin + '/sitemap.xml')).text()
    for (const route of routes) {
      if (!sitemap.includes('<loc>' + canonicalOrigin + route + '</loc>')) {
        fail(`${route}: missing canonical URL in sitemap`)
      }
    }

    const runtimePages = new Map()
    const performanceRows = []
    for (const route of routes) {
      for (let warmup = 0; warmup < 2; warmup += 1) {
        const response = await fetch(`${origin}${route}`)
        await response.arrayBuffer()
      }
      const durations = []
      let responseBytes = 0
      let html = ''
      for (let sample = 0; sample < 5; sample += 1) {
        const startedAt = performance.now()
        const response = await fetch(`${origin}${route}`)
        const buffer = Buffer.from(await response.arrayBuffer())
        durations.push(performance.now() - startedAt)
        responseBytes = buffer.length
        html = buffer.toString('utf8')
        if (response.status !== 200) {
          fail(`${route}: loopback status was ${response.status}, expected 200`)
        }
        if (!response.headers.get('content-type')?.includes('text/html')) {
          fail(`${route}: loopback response is not HTML`)
        }
        if (response.headers.get('cache-control')?.includes('immutable')) {
          fail(`${route}: HTML must not be cached as immutable`)
        }
      }
      runtimePages.set(route, html)
      performanceRows.push({
        route,
        sampleCount: durations.length,
        responseBytes,
        medianMilliseconds: percentile(durations, 50),
        p95Milliseconds: percentile(durations, 95),
      })
    }

    const missingPath = '/__site_readiness_missing__'
    const missingResponse = await fetch(`${origin}${missingPath}`, {
      redirect: 'manual',
    })
    const missingBody = Buffer.from(await missingResponse.arrayBuffer())
    if (missingResponse.status !== 404) {
      fail(
        `missing-route loopback status was ${missingResponse.status}, expected 404`,
      )
    }
    if (!missingResponse.headers.get('content-type')?.includes('text/html')) {
      fail('missing-route loopback response is not HTML')
    }

    const images = new Map(
      imageAssets.map(({ path, sha256 }) => [origin + path, sha256]),
    )
    const staticTargets = new Set([
      origin + invoicePdf,
      origin + menuCredits,
      ...images.keys(),
    ])
    for (const html of runtimePages.values()) {
      for (const tagName of ['img', 'link', 'script']) {
        for (const attributes of findTags(html, tagName)) {
          for (const name of ['href', 'src']) {
            const value = attributeValue(attributes, name)
            if (!value) continue
            const target = new URL(value, origin)
            if (
              target.origin === origin &&
              (target.pathname.startsWith('/_next/') ||
                target.pathname.startsWith('/images/') ||
                target.pathname.startsWith('/marketing/') ||
                target.pathname.endsWith('favicon.ico'))
            ) {
              staticTargets.add(target.toString())
            }
          }
          const srcset = attributeValue(attributes, 'srcset')
          if (srcset) {
            for (const candidate of srcset.split(',')) {
              const value = candidate.trim().split(/\s+/)[0]
              if (!value) continue
              const target = new URL(value, origin)
              if (target.origin === origin) staticTargets.add(target.toString())
            }
          }
        }
      }
    }
    for (const target of [...staticTargets].sort()) {
      const response = await fetch(target)
      const body = Buffer.from(await response.arrayBuffer())
      const cache = response.headers.get('cache-control')
      if (images.has(target)) {
        if (cache !== 'public, max-age=31536000, immutable') {
          fail(`${target}: unexpected image cache policy: ${cache}`)
        }
        if (
          !response.headers.get('content-type')?.startsWith('image/') ||
          sha256(body) !== images.get(target)
        ) {
          fail(`${target}: response does not match the versioned image`)
        }
      } else if (
        (target === origin + invoicePdf || target === origin + menuCredits) &&
        cache?.includes('immutable')
      ) {
        fail(`${target}: unversioned downloads must not be cached as immutable`)
      }
      if (response.status !== 200) {
        fail(
          `static runtime target returned ${response.status}: ${new URL(target).pathname}`,
        )
      }
    }

    return {
      origin: 'loopback-ephemeral-port',
      routePerformance: performanceRows,
      missingRoute: {
        path: missingPath,
        status: missingResponse.status,
        responseBytes: missingBody.length,
      },
      verifiedStaticTargetCount: staticTargets.size,
    }
  } finally {
    await stop()
  }
}

let loopback
try {
  loopback = await runLoopbackChecks()
} catch (error) {
  fail(
    `loopback verification failed: ${error instanceof Error ? error.message : String(error)}`,
  )
  loopback = {
    origin: 'loopback-ephemeral-port',
    routePerformance: [],
    missingRoute: null,
    verifiedStaticTargetCount: 0,
  }
}

const rootPackage = JSON.parse(
  readFileSync(join(siteRoot, 'package.json'), 'utf8'),
)
const webPackage = JSON.parse(
  readFileSync(join(webRoot, 'package.json'), 'utf8'),
)
const bundleTotals = bundleAssets.reduce(
  (totals, asset) => ({
    bytes: totals.bytes + asset.bytes,
    gzipBytes: totals.gzipBytes + asset.gzipBytes,
    javascriptBytes:
      totals.javascriptBytes + (asset.type === 'js' ? asset.bytes : 0),
    cssBytes: totals.cssBytes + (asset.type === 'css' ? asset.bytes : 0),
  }),
  { bytes: 0, gzipBytes: 0, javascriptBytes: 0, cssBytes: 0 },
)
const imageTotals = imageAssets.reduce(
  (totals, asset) => ({
    bytes: totals.bytes + asset.bytes,
    largestBytes: Math.max(totals.largestBytes, asset.bytes),
  }),
  { bytes: 0, largestBytes: 0 },
)

const receipt = {
  schemaVersion: 1,
  generatedBy: 'scripts/check-local-readiness.mjs',
  sourceInputDigest,
  methodology: {
    generationCommand: 'pnpm refresh:local-readiness-baseline',
    verificationCommand: 'pnpm verify:local-readiness',
    buildCommand: 'pnpm build',
    network: 'loopback-only; no external requests',
    runtimeWarmupRequestsPerRoute: 2,
    runtimeMeasuredRequestsPerRoute: 5,
    sourceInputIdentity:
      'SHA-256 over sorted repository-relative path, NUL, file bytes, and NUL for the app tree plus the environment-variable contract, checker, root package, lockfile, Node selector, workspace, and Turbo configuration.',
    sourceInputMutationRegressionCommand:
      'node scripts/check-local-readiness.mjs --test-source-input-digest',
    environmentInterpretation:
      'Compare Node, package manager and Next.js versions across builds. Record the host platform and architecture for diagnostics only.',
    portabilityInterpretation:
      'This local receipt does not establish cold-clone or cross-platform CI readiness.',
    timingInterpretation:
      'Observed local response timing is environment-specific and is not pass/fail without an owner threshold.',
    bundleInterpretation:
      'Built JavaScript and CSS byte/gzip counts plus raw route HTML byte counts are deterministic comparison baselines, not approved budgets.',
    routeHtmlCompressionInterpretation:
      'Route HTML gzip bytes are host-observed because same-source Next builds contain generated variance; they remain reported but are excluded from stable equality.',
    imageInterpretation:
      'Tracked public image byte counts, dimensions, and digests are inventory baselines, not rights or performance approval.',
  },
  environment: {
    node: process.version,
    packageManager: rootPackage.packageManager,
    next: webPackage.dependencies.next,
    platform: process.platform,
    architecture: process.arch,
  },
  scope: {
    retainedRoutes: routes,
    visitorJourneys,
    crossPageSections: crossPageSections.sort((left, right) =>
      JSON.stringify(left).localeCompare(JSON.stringify(right)),
    ),
    frameworkErrorSurfaces,
    canonicalInput: {
      environmentVariable: 'NEXT_PUBLIC_SITE_URL',
      source: configuredSiteUrl
        ? 'environment-override-unapproved'
        : 'source-fallback-unapproved',
      observedValue: canonicalOrigin,
      ownerApproval: 'required',
    },
    environmentSchema: {
      path: relative(siteRoot, environmentSchemaPath),
      variableCount: environmentVariables.length,
      publicVariableNames: environmentVariables
        .filter((entry) => entry?.secret === false)
        .map((entry) => entry.name)
        .sort(),
      safePlaceholder: siteUrlVariable?.safePlaceholder ?? null,
      approvedValueState: siteUrlVariable?.approvedValueState ?? null,
      validationResult: failures.length === 0 ? 'pass' : 'fail',
    },
  },
  assertions: {
    result: failures.length === 0 ? 'pass' : 'fail',
    inputDigestMutationRegression: inputDigestMutationRegression.map(
      ({ path, changed }) => ({ path, changed }),
    ),
    routeCount: routes.length,
    routeAnalyses,
    loopbackMissingRouteStatus: loopback.missingRoute?.status ?? null,
    verifiedStaticTargetCount: loopback.verifiedStaticTargetCount,
  },
  baselines: {
    performance: {
      evaluation: 'observed-not-evaluated',
      ownerThresholds: {
        medianMilliseconds: null,
        p95Milliseconds: null,
      },
      method: 'Next production server on an ephemeral loopback port',
      routes: loopback.routePerformance,
    },
    bundle: {
      evaluation: 'baseline-only',
      ownerThresholds: {
        totalBytes: null,
        totalGzipBytes: null,
        routeHtmlBytes: null,
      },
      totals: bundleTotals,
      routeHtml: builtRouteAssets,
      assets: bundleAssets,
    },
    images: {
      evaluation: 'baseline-only-rights-unresolved',
      ownerThresholds: {
        totalBytes: null,
        largestAssetBytes: null,
        perAssetBytes: null,
      },
      count: imageAssets.length,
      totals: imageTotals,
      assets: imageAssets,
    },
  },
}

if (writeBaseline && failures.length === 0) {
  writeFileSync(
    baselinePath,
    await formatWithPrettier(JSON.stringify(receipt), { parser: 'json' }),
  )
} else if (!writeBaseline) {
  if (!existsSync(baselinePath)) {
    fail(
      'local readiness baseline is missing; run pnpm refresh:local-readiness-baseline after review',
    )
  } else {
    const expected = JSON.parse(readFileSync(baselinePath, 'utf8'))
    if (!stableReceiptsEqual(expected, receipt)) {
      fail(
        'local readiness baseline is stale; inspect the change and run pnpm refresh:local-readiness-baseline when authorized',
      )
    }
  }
}

const summary = {
  result: failures.length === 0 ? 'pass' : 'fail',
  mode: writeBaseline ? 'write-baseline' : 'verify-baseline',
  sourceInputDigest,
  inputDigestMutationRegression: inputDigestMutationRegression.map(
    ({ path, changed }) => ({ path, changed }),
  ),
  routeCount: routes.length,
  crossPageSectionCount: crossPageSections.length,
  visitorJourneyCount: visitorJourneys.length,
  frameworkErrorSurfaces,
  verifiedStaticTargetCount: loopback.verifiedStaticTargetCount,
  canonicalInput: receipt.scope.canonicalInput,
  performance: receipt.baselines.performance,
  bundleTotals,
  imageCount: imageAssets.length,
  imageTotals,
  ownerThresholdStatus: 'absent-fail-closed',
  failures,
}
console.log(JSON.stringify(summary, null, 2))
if (failures.length > 0) process.exitCode = 1
