# Changelog

## 1.0.3 - 2026-12-10 - Active user metrics
- `adjust_get_catalog` lists `daus`, `waus` and `maus` among the example metrics.
- `adjust_run_report` and `adjust_compare_periods` refuse the singular names `dau`, `wau` and `mau` before any request and name the native slug, instead of returning Adjust's bare HTTP 400.
- A report that reads active users warns that week, month and total values are Adjust's averages of daily values, not unique users. The report is not marked partial for it.
- Update the lockfile to `hono` 4.13.24, `@hono/node-server` 2.1.11 and `cross-spawn` 7.1.2, which fix the advisories GHSA-ghv9-86vm-4v8m, GHSA-jpvv-r467-5p4w and GHSA-4m76-xfj5-7975 among others. `npm audit --omit=dev` reports no vulnerability again.

## 1.0.2 - 2026-11-08 - Maintainer metadata update
- List the getmcpads team as maintainer in `package.json`, the README and `SOURCE_SYNC.md`.
- No change to tools, parameters, descriptions or runtime behaviour.

## 1.0.1 - 2026-10-26 - Zod 4 security update
- Update `zod` to 4.6.7. Every Zod release before 4.6.6 is covered by the high-severity advisory GHSA-mrhx-c7xc-m3w5: validating an oversized constrained collection can exhaust memory, and no Zod 3 release carries the fix. `npm audit --omit=dev` reports no vulnerability again.
- Keep the Zod 3 validation behaviour. A parameter default is still validated and completed before use, so an omitted object must still supply its required fields.
- Keep each parameter's own description when the parameter is optional or has a default. Zod 4 stores a description on the wrapped schema only, so the shared fallback description could otherwise replace it.
- Tool names, parameters and descriptions published over MCP are unchanged. `server-card.json` is regenerated with Zod 4's JSON Schema output, which spells some constraints differently.

## 1.0.0 - 2026-10-23 - First standalone release
- First standalone release, synchronized with getmcpads gateway revision `3e1c2c8`.
- Five native read tools: `adjust_list_apps`, `adjust_list_events`, `adjust_get_catalog`, `adjust_run_report` and `adjust_compare_periods`, plus the `adjust://guide` resource.
- Read-only by design. There is no write tool and no write setting.
- Require `ADJUST_API_TOKEN` and an explicit `ADJUST_APP_TOKENS` allowlist, validated at startup. `ADJUST_ENVIRONMENT` fixes production or sandbox data for every report.
- Send requests only to `automate.adjust.com`, refuse redirects, apply a 25 second timeout and a 20 MB response limit, and redact the API token from provider text.
- Keep native totals, treat HTTP 200 error bodies as failures and mark truncated, warned or paginated reports partial.
- Report configured app tokens that Adjust did not return, in `unavailableAppTokens`.
- Require Node.js 22.23.4, 24.22.1, 26.12.1 or a newer release of those lines, warn on stderr otherwise, and check Node 22, 24 and 26 in CI.
- Publish from version tags through `release.yml`: npm with provenance, the GitHub release, then the MCP Registry.
