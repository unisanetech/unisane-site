# unisane-site

The Unisane product website runs as a standalone Next.js app in `apps/web`.
Install with `corepack pnpm install --frozen-lockfile`, then run `pnpm dev`.
The homepage and `/en-in/business` pages belong to this app. Restaurant POS and its
resources use root-relative links on the current host and are served separately.
Keep the existing host rules for those pages, social images and assets. The site
does not define extra redirects for retired pages. Product destinations live in
`apps/web/lib/content/products.ts`.
See the [implementation and launch checklist](docs/work/plans/product-website.md).

This materialized foundation is target-owned and has no runtime/build dependency on Unisane Infrastructure or sibling repositories. It does not itself establish remote, release, deployment, legal, or agent-ready authority.

This local repository is a non-authoritative review candidate derived from umbrella
commit `e3cb9c768c1b3b96c059269b2a68d0db1624b9bc`. The umbrella
`dev` branch remains the writable Site authority until a separately approved cutover.

## Local verification

For a combined local preview, copy the public static export's `en-in`,
`marketing/pos` and `pos-share` directories into the ignored `.pos-preview/`
folder at the repository root, preserving their paths. Run `pnpm build` and
`pnpm preview` to serve both publications at http://127.0.0.1:3107.
The normal site-only dev server and production build do not include the POS export.

The company, Business and POS pages share `<unisane-header>` and
`<unisane-footer>`. Edit their common layout in `apps/web/public/navigation/`.
Each publication renders its product links as HTML children. The footer places
the logo and product links first, followed by the page's navigation groups
and a common bottom row. Serve both components' CSS and JavaScript from
`/navigation/` on the company host before switching the POS pages over.
Use the combined preview to test the switch.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm check:repository-boundary
corepack pnpm check:history-safety
corepack pnpm test
corepack pnpm typecheck
corepack pnpm lint
corepack pnpm build
```

Leave `NEXT_PUBLIC_SITE_URL` unset locally and on previews to use
`https://example.invalid`. For an approved production release, set it to
`https://www.unisane.com` for canonical, social and sitemap URLs.
All pages keep `noindex, follow` on both hosts until indexing is approved separately.

## Declared blockers

- content, rights, privacy, and legal owner approval, including the five unapproved
  `legal.*` manifest fields
- canonical domain, tracked network-target, DNS/registrar, privacy/security, and provider
  approval
- owner accessibility/SEO/performance/bundle/image budgets plus cross-platform CI and
  protected preview evidence
- authenticated authority, recovery, CODEOWNERS, security, branch, hosting, analytics,
  deployment, rollback, monitoring, incident, SLO, and cost ownership

The exact manifest fields and evidence requirements are preserved in the generated
foundation receipt and the Phase 2 reconciliation receipt.
