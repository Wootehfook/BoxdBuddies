# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Security

- Dev dependencies: bump `cross-spawn` 7.0.6 → 7.1.2 (GHSA-ghv9-86vm-4v8m) and override `ws` to 8.23.1 (GHSA-37g9-w4hg-h9qr; pinned at 8.21.0 by wrangler's `miniflare`). Dev/tooling only — the production dependency audit was already clean
- Dev dependencies: bump transitive `semver` to 6.3.2 / 7.8.6 (GHSA-rfgr-cjwv-66j6, ReDoS in range parsing) via `npm audit fix`. Dev/tooling only — production dependency audit clean
- Dev dependencies: raise the `ws` override 8.23.1 → 8.23.4 (GHSA-rx28-c24h-x234, GHSA-w7p6-25gg-jppr; pulled in by wrangler's `miniflare`) and bump transitive `minimatch` to 11.0.31 (GHSA-p9q2-3w37-w9wr, GHSA-49wm-jrhm-7jr8, GHSA-2mvf-44v5-7m6v) via `npm audit fix`. Dev/tooling only — production dependency audit clean
- TMDB cron worker dev tooling: override `ws` to 8.23.4 (GHSA-37g9-w4hg-h9qr, GHSA-rx28-c24h-x234, GHSA-w7p6-25gg-jppr; pinned at 8.21.0 by wrangler's `miniflare`) and bump transitive `semver` to 7.8.6 (GHSA-rfgr-cjwv-66j6). Not part of the deployed Worker bundle

### Fixed

- Release automation: the main→develop sync now squash-merges the release branch head (correct merge base = the develop cut point) instead of cherry-picking main's squash commit, which conflicted on every release; hotfixes still cherry-pick. The conflict report no longer gets skipped when a sync fails (#404)
- Release automation: `version-bump` now records main as a parent of the release branch (`-s ours`, tree unchanged) so release PRs show their real diff instead of conflicting, refuses to run if main has unsynced hotfix changes, and must be dispatched from `develop` (#404)

## [2.1.8] - 2026-11-30

### Fixed

- Movie cards no longer nest the genre-filter `<button>`s inside an `<a>` (invalid HTML); the card is now a keyboard-accessible `role="link"` element, and clicking a genre badge filters without also opening the film page (#326)
- Cron worker deploy failed for v2.1.7 (`ERESOLVE`) because the job ran on Node 20; it now runs on Node 22 and redeploys when the workflow changes, and can be re-run manually via `workflow_dispatch` (#388, #394)

### Changed

- CI: run all Node-based workflows on Node 22 (was 20, EOL) to match `engines: >=22.22.1`; unblocks jsdom 30+ (#393)
- Tests: stub `localStorage` via `vi.stubGlobal` and load jest-dom's Vitest entry point so the suite is compatible with Vitest 5 (#393)
- Tests: consolidate the copy-pasted `LocalStorageMock` into a shared `src/__tests__/helpers/localStorageMock.ts` helper (#402)
- Dependabot: drop the stale `cargo` (`/src-tauri`) config that failed every week; hold TypeScript 7 until typescript-eslint supports it (#393)
- Update dev dependencies: `vitest` 5.1.2, `jsdom` 31.0.1, `@testing-library/jest-dom` 8.0.0, `@vitejs/plugin-react` 6.3.0, `@typescript-eslint/*`, `@types/node`, `@types/react` (#389, #392, #395, #396, #397, #398, #399, #400)


## [2.1.7] - 2026-10-24

### Security

- Remove unauthenticated debug endpoints (`/admin/tmdb-test`, `/test/*`, `/letterboxd/test-movies`, `/popular`); `/admin/tmdb-test` exposed a TMDB API key prefix and several ran full-table D1 scans (#385)
- Validate Letterboxd usernames on every API entry point before cache reads or scraping (#385)
- Add root Functions middleware: CORS origin allowlist (replaces `*`), security headers on API responses, generic 500s for uncaught errors (#385)
- Add Content-Security-Policy, `frame-ancestors 'none'`, Permissions-Policy and COOP for static assets via `public/_headers` (#385)
- Require `ADMIN_SECRET` for cache-busting `forceRefresh` requests and for the cron worker `GET /status` endpoint (#385)
- Use constant-time comparison for admin secrets in Pages Functions and the cron worker (#385)
- Avatar proxy: re-validate post-redirect host, relay raster images only (no SVG), 2 MB cap, `nosniff` (#385)
- Stop returning internal error messages to clients (#385)
- SHA-pin actions in the worker deploy workflow; gate Dependabot auto-merge on PR author (#385)

### Fixed

- Unknown paths (e.g. `/wp-login.php`, `/.env`) now return a real 404 instead of the SPA shell, eliminating false-positive scanner findings (#385)
- Deploy `_routes.json` from `public/` so Functions routing actually applies (#385)
- Cron worker `npm ci` failure caused by a `@cloudflare/workers-types` peer conflict (#385)

### Changed

- Skip the full-catalog `COUNT(*)` and omit the `debug` payload on watchlist comparisons unless `DEBUG` is enabled (#385)
- Bound `/search` query length and page, and edge-cache results (#385)
- Cap `/letterboxd/watchlist-count` at 100 usernames per request; comparison endpoints now return 400 for invalid or more than 10 usernames instead of silently dropping them (#385)
- Resolve all `npm audit` advisories (0 vulnerabilities) and update dependencies including `vite`, `wrangler`, `eslint`, `lint-staged`, the React group, `@types/node` and testing libraries

## [2.1.6] - 2026-07-17

### Changed

- Trim editor/devcontainer extension recommendations to project-relevant tools (#313)
- Sync README with current version and app flow (#314)
- Harden backend TypeScript typings across letterboxd, TMDB sync, cache, comparison, and test endpoints; reduce `any` usage (#273–#279)
- Automate main-to-develop sync after releases and refine Dependabot auto-merge/grouping configuration (#297, #305, #306)
- Numerous dependency updates, including `vite`, `vitest`, `wrangler`, `prettier`, `eslint`, `typescript-eslint`, the React group, `jsdom`, `lint-staged`, and `@types/node`

## [2.1.5] - 2026-06-10

### Changed

- Bumped frontend tooling (`vite`, `vitest`, `wrangler`, `lint-staged`)
- Raised TypeScript compile targets to `ES2022`
- Introduced stronger Cloudflare D1 types array query responses in letterboxd functions

## [2.1.4] - 2026-05-25

### Changed

- Version bump and changelog maintenance; no functional changes documented.

## [2.1.3] - 2026-05-23

### Changed

- Enhance devcontainer setup (#238)
- Update TMDB cron schedule (#239)
- Upgrade major tooling/runtime dependencies, including Vite 8, TypeScript 6, ESLint 10, jsdom 29, and wrangler updates (#239)

## [2.1.2] - 2026-02-21

### Changed

- Add pre-upload quality check agent workflow (#235)
- Cleanup and consolidate GitHub workflows (#231)
- Resolve npm audit vulnerabilities with ecosystem workaround (#229)
- Bump actions/github-script from 7 to 8 (#217)
- Bump jsdom from 27.4.0 to 28.1.0 (#220)
- Bump vite from 7.3.0 to 7.3.1 (#195)
- Replace manual TMDB sync script with Cloudflare Worker cron job (#208)

### Fixed

- Fix SonarQube CPD duplication gate failure in watchlist-count-updates tests (#235)
- Fix branch protection rulesets using incorrect status check contexts (#223)
- Harden admin auth and cleanup cron sync (#210)

### Added

- Implement Gitflow branching infrastructure (#214)

## [2.1.1] - 2026-02-10

### Added

- Automated versioning and changelog management workflows (#162)
  - Version bump workflow with manual release creation
  - Automatic changelog updates on PR merge
  - Comprehensive validation and security measures
  - Integration with CI test suite

### Fixed

- Ensure version bump PR checks run (#190)
- Fix security audit failure by updating Vite to 7.1.12 (#138)
- Escape angle brackets in changelog workflow regex pattern (#170)
- Fix version bump workflow branch protection violations by creating PRs (#171)
- Consolidate changelog/version bump workflow fixes and security updates (#176)
- Fix navigator.onLine test isolation in watchlistFetcher (#180)

### Changed

- Add workflow-only required checks (#203)
- Harden changelog workflow_run PR context (#201)
- Update workflow signing and cleanup (#187)
- Prevent changelog PR loop and update changelog (#184)
- Opened PR for changelog updates (#181)
- Updated all site references from dev (boxdbud.pages.dev) to production (boxdbud.io) (#163)
  - README.md launch link and user guide
  - package.json homepage field
  - index.html Open Graph meta tags
  - API base URLs in backend services
- Update v2.1.0 release documentation (#122)
- Update CHANGELOG unreleased section with PRs merged since 9/13/2025 (#164)
- Open PRs for automated changelog updates (#181)
- Update CHANGELOG for PR #181 (#182)

#### Updated dependencies

- Upgraded multiple dev dependencies to latest versions
  - actions/checkout from 4 to 6
  - actions/setup-node from 5 to 6
  - actions/upload-artifact from 4 to 6
  - github/codeql-action from 3 to 4
  - @typescript-eslint/eslint-plugin from 8.43.0 to 8.46.2
  - @typescript-eslint/parser from 8.45.0 to 8.50.1
  - eslint-plugin-react-hooks from 5.2.0 to 7.0.1
  - lint-staged from 16.1.6 to 16.2.7
  - vite from 7.1.3 to 7.2.4 (security fix)
  - react to 19.2.0 and @types/react to 19.2.2
  - react-dom and @types/react-dom aligned to 19.2.2
- Bump lint-staged from 16.1.6 to 16.2.3 (#125)
- Bump @vitejs/plugin-react from 5.0.3 to 5.0.4 (#127)
- Bump react and @types/react (#128)
- Bump @typescript-eslint/eslint-plugin from 8.43.0 to 8.45.0 (#130)
- Bump github/codeql-action from 3 to 4 (#133)
- Bump actions/setup-node from 5 to 6 (#134)
- Bump actions/upload-artifact from 4 to 5 (#140)
- Bump lint-staged from 16.2.3 to 16.2.6 (#141)
- Bump @typescript-eslint/eslint-plugin from 8.45.0 to 8.46.2 (#142)
- Bump eslint-plugin-react-hooks from 5.2.0 to 7.0.1 (#143)
- Bump @typescript-eslint/parser from 8.45.0 to 8.46.2 (#144)
- Bump @testing-library/jest-dom from 6.8.0 to 6.9.1 (#146)
- Bump typescript from 5.9.2 to 5.9.3 (#147)
- Bump @types/node from 24.5.2 to 24.10.0 (#148)
- Bump @eslint/js from 9.36.0 to 9.39.0 (#149)
- Bump js-yaml from 4.1.0 to 4.1.1 (#150)
- Bump @vitejs/plugin-react from 5.0.4 to 5.1.1 (#151)
- Bump vite from 7.1.12 to 7.2.2 (#152)
- Bump eslint from 9.36.0 to 9.39.1 (#153)
- Bump jsdom from 27.0.0 to 27.2.0 (#154)
- Bump actions/checkout from 4 to 6 (#155)
- Bump lint-staged from 16.2.6 to 16.2.7 (#156)
- Bump wrangler from 4.38.0 to 4.51.0 (#157)
- Bump prettier from 3.6.2 to 3.7.3 (#159)
- Bump @typescript-eslint/parser from 8.46.2 to 8.48.0 (#160)
- Bump actions/upload-artifact from 5 to 6 (#161)
- Bump @eslint/js from 9.39.1 to 9.39.2 (#165)
- Bump vitest from 3.2.4 to 4.0.16 (#166)
- Bump vite from 7.2.4 to 7.3.0 (#167)
- Bump jsdom from 27.2.0 to 27.4.0 (#168)
- Bump @typescript-eslint/eslint-plugin from 8.46.2 to 8.50.1 (#169)

## [2.1.0] - 2025-09-13

### Added

- Genre badges display on movie cards for easy identification
- Enhanced movie information display

### Changed

- Improved UI/UX for better user experience
- Updated TMDB data integration

### Fixed

- Various bug fixes and performance improvements

## [2.0.0] - 2025-09-13

### Added

- Web-first experience with Cloudflare Pages + Functions
- D1 (SQLite) caching system for improved performance
- Attribution modal with GitHub links
- Responsive dark theme design

### Changed

- Platform migration from Desktop application to Web application
- Complete UI refresh and accessibility improvements
- Consistent TMDB poster handling

### Fixed

- Cleaned repository of generated artifacts
- Removed accidental secrets from repository

[Unreleased]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.1.8...HEAD
[2.1.8]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.1.7...v2.1.8
[2.1.7]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.1.6...v2.1.7
[2.1.6]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.1.5...v2.1.6
[2.1.5]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.1.4...v2.1.5
[2.1.4]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.1.3...v2.1.4
[2.1.3]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.1.2...v2.1.3
[2.1.2]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.1.1...v2.1.2
[2.1.1]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/Wootehfook/BoxdBuddies/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/Wootehfook/BoxdBuddies/releases/tag/v2.0.0
