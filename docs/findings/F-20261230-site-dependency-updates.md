---
id: 'F-20261230-site-dependency-updates'
owner: 'site-maintainers'
repository: unisane-site
scope: workspace
role: finding
lifecycle: historical
authority: supporting
provenance: accepted
view: exception
severity: MUST
status: resolved
---

# December 2026 website dependency review

The 29 December [Dependabot inventory](https://github.com/unisanetech/unisane-site/security/dependabot)
at `946556b` contained 128 records for 75 advisories. The 12 critical and 44 high
records covered 35 distinct advisories. The same dependency can appear in both
a manifest and the lockfile. All 128 affected ranges were checked against their
original files, including optional and development dependencies. The comparison
reproduced all 128 records at `946556b` and found zero matches after the update.

## Updated dependencies

| Scope | Versions in the reviewed lockfile |
| --- | --- |
| Web application | Next.js and eslint-config-next 16.5.3, React and React DOM 19.1.10 |
| Image and CSS processing | Sharp 0.35.6, PostCSS 8.5.23 and 8.5.35, source-map-js 1.3.0 |
| Test runner | Vitest and @vitest/mocker 4.1.12, Vite 7.3.8 |
| Workspace tooling | Turbo 2.11.18, js-yaml 4.3.3, cross-spawn 7.1.2 |
| Parsers and matching | Zod 4.6.7, minimatch 3.1.5 and 11.0.31, brace-expansion 1.1.22 and 5.1.6, semver 6.3.2 and 7.8.6 |

Next.js now requests the corrected image and CSS dependencies directly. Check
each server copy against the
[image optimizer advisory](https://github.com/advisories/GHSA-7qx7-33qx-rqx2)
before release. The lint dependency on Zod and the
[Vite development server](https://github.com/advisories/GHSA-p4f5-76q4-ffq7)
were included in the full scan. The lockfile keeps the existing compatible
Vite 7 line. No override, local package reference or audit exception is required.

## Verification

Skopos task `T-6a89a82d` covers the site only. With Node 24.13.0 and pnpm
10.26.0, run `pnpm install --frozen-lockfile`, `pnpm audit` and
`pnpm audit --prod`. The two scans reported zero advisories at all severities
for lockfile SHA-256
`2aef5926fbce47329d63296b62110f0c76fef730b82b7c679e30291ce1974ca8`.
Recheck the [site workflow](https://github.com/unisanetech/unisane-site/actions/workflows/ci.yml)
and Dependabot on the revision selected for delivery. Advisory data can change
after a successful scan.

The [local readiness baseline](../reference/generated/site-local-readiness-baseline.json)
binds the production build to the application sources and toolchain. Check it
with `pnpm verify:local-readiness` and use `pnpm check:cold-checkout` for an
independent frozen install and CI sequence from a clean commit. The updated
build retains all 10 routes, 10 journeys, 33 cross-page links and 86 images.
The pages now reference 16 JavaScript chunks instead of 18, reducing the number
of static URLs checked from 114 to 112. The compressed bundle grew from 209,631
to 219,274 bytes. No performance budget has been approved.

Existing running previews keep their prior artifacts until rebuilt. Publishing,
host inspection, live process replacement and the security response ownership
decision in [SECURITY.md](../../SECURITY.md) remain separate.
