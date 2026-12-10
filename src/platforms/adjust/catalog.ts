/**
 * adjust-mcp-server: an open-source MCP server for the Adjust Report Service API.
 * Copyright 2026 GetMCPAds. https://www.getmcpads.com
 * SPDX-License-Identifier: Apache-2.0
 */

/** Documented Report Service dimensions accepted by adjust_run_report. */
export const ADJUST_DIMENSIONS = [
  "hour", "day", "week", "month", "year", "quarter", "app", "app_token",
  "network", "partner", "partner_name", "partner_id", "channel", "platform",
  "os_name", "device_type", "country", "country_code", "region", "ad_account_id",
  "store_id", "store_type", "currency", "currency_code", "campaign", "campaign_network",
  "campaign_id_network", "adgroup", "adgroup_network", "adgroup_id_network", "creative",
  "creative_network", "creative_id_network", "source_network", "source_id_network",
] as const;

/** Example standard metrics. Not exhaustive: event metrics come from adjust_list_events. */
export const ADJUST_STANDARD_METRICS = [
  "installs", "clicks", "impressions", "sessions", "daus", "waus", "maus", "events", "revenue_events",
  "revenue", "all_revenue", "cost", "network_installs", "network_cost", "network_ecpi",
] as const;

/** Active-user slugs are plural; Adjust refuses the singular names with a bare HTTP 400. */
export const ADJUST_ACTIVE_USER_SLUGS: Readonly<Record<string, string>> = { dau: "daus", wau: "waus", mau: "maus" };
export const ADJUST_ACTIVE_USERS_NOTE = "Active users are daus, waus and maus (not dau, wau, mau). On a day row they are that day's values (maus is the rolling 30 days); on a week, month or total they are Adjust's average of the daily values, not unique users. For the MAU of a month, read maus on its last day with the day dimension.";

export const ADJUST_OS_NAMES = [
  "android", "bada", "blackberry", "ios", "linux", "macos", "server", "symbian",
  "unknown", "webos", "windows", "windows-phone",
] as const;

export const ADJUST_RATE_LIMIT =
  "Adjust Report Service permits 50 requests per second per source IP address, with a burst allowance of 100. Clients behind the same NAT or proxy share this limit. HTTP 429 means wait before retrying.";
