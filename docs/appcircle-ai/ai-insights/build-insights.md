---
title: Build Insights
description: Understand the Appcircle Build Insights Report, its CI health score, and its Overview, Stability, Maturity, Duration, and Security tabs.
tags: [appcircle ai, ai insights, build insights]
sidebar_position: 1
---

import ContentRef from '@site/src/components/ContentRef';
import Screenshot from '@site/src/components/Screenshot';

# Build Insights Report

The **Build Insights Report** scores your CI health and shows what to fix first. It has five tabs: **Overview**, **Stability**, **Maturity**, **Duration**, and **Security**.

## How to Generate a Report

Each option needs the Appcircle MCP Server connected to your client. See the [Installation Guides](/appcircle-ai/ai-features-on-appcircle/appcircle-mcp/installation-guides) for Appcircle Cloud and self-hosted Appcircle servers.

**With the Appcircle Claude Assistant**

- Ask the [Appcircle Claude Assistant](/appcircle-ai/ai-assistants/appcircle-claude-assistant) in natural language, for example *how are our builds doing?* or *give me a build insights report for the last 30 days*.
- The `build-insights-report` skill makes one call to `get_build_insights` and renders a five-tab HTML report. It then gives a short chat summary: CI health and its level, the weakest tab, and the top suggestions.

**With the Appcircle Codex Assistant**

- Ask the [Appcircle Codex Assistant](/appcircle-ai/ai-assistants/appcircle-gpt-assistant) in natural language, for example *how are our builds doing?* or *give me a build insights report for the last 30 days*.
- The `build-insights-report` skill makes one call to `get_build_insights` and renders a five-tab HTML report. It then gives a short chat summary: CI health and its level, the weakest tab, and the top suggestions.

**With the Appcircle Copilot Assistant**

- Ask the [Appcircle Copilot Assistant](/appcircle-ai/ai-assistants/appcircle-copilot-assistant) in natural language, for example *how are our builds doing?* or *give me a build insights report for the last 30 days*.
- The `build-insights-report` skill makes one call to `get_build_insights` and renders a five-tab HTML report. It then gives a short chat summary: CI health and its level, the weakest tab, and the top suggestions.

**With Any Other MCP Client**

- Call `get_build_insights` directly from any MCP-compatible client (Cursor, Windsurf, Gemini CLI, and so on).
- You get the same data as structured JSON, which you can read, feed into another tool, or visualize yourself.

### Parameters

All parameters are optional.

| Parameter | Description |
|---|---|
| `start_date`, `end_date` | The period to report on, as `YYYY-MM-DD`, both days included. With neither, the report covers the last 30 days. With one, the other is set 30 days away, and the end date can't be later than today. The period can be at most 90 days. |
| `sections` | The tabs to return: any of `overview`, `stability`, `maturity`, `duration`, and `security`. The default is all five. |
| `include_sub_orgs` | Applies to main-organization tokens only. Defaults to `true`, which covers the whole organization tree. Set it to `false` to count only the main organization's own builds. A sub-organization token always covers only its own organization. |

## Report Tabs

:::info
Scores, levels, best practice checks, and recommended workflow steps reflect Appcircle's recommendations for mobile CI/CD. Teams make different choices, such as skipping scheduled builds, so use the report as guidance, not as a strict grade.
:::

Each of the four scored tabs (Stability, Maturity, Duration, and Security) gives:

- A score from 0 to 100.
- The factors behind the score.
- Prioritized issues, with the affected build profiles and builds.
- The lowest-scoring build profiles.

### Overview

**CI health** is a score from 0 to 100, the weighted average of the four scored tabs, with a level from **Low** to **Elite**.

- A tab that can't be scored is left out of the average.
- CI health isn't shown when the tabs that could be scored make up less than half of the weight.
- CI health is marked **partial** when part of a score covers only part of the organization tree.

The Overview also shows one row per tab, with its score, its issue count, and a key fact:

| Tab | Key fact |
|---|---|
| Stability | Success rate |
| Maturity | Share of automated builds |
| Duration | Median build duration |
| Security | Signing identities in use that have expired or expire within 90 days |

**Top suggestions** lists up to five issues from all tabs, ranked by priority and by how many builds they affect. Advisory issues that don't affect a score aren't included.

<Screenshot url="https://cdn.appcircle.io/docs/assets/AI-442-Build-Insights-Overview.png" alt="Build Insights Report Overview tab with CI health score and top suggestions" />

### Stability

Do builds pass, and how quickly do they recover?

- **Factors:** success rate, mean time to recovery (MTTR), flaky builds, and builds that pass with warnings.
- **Flaky build:** a commit that both passed and failed on the same branch, workflow, and configuration. Editing the workflow between two runs of the same commit also counts.
- **Issues:** a workflow that never passes, a branch failing for over 24 hours, a low success rate, flaky builds, slow recovery, and warnings.

Select **View all** in the issues list to open every issue, highest priority first. Each issue lists the affected build profiles with their branch, workflow, and configuration, and details such as the step where builds fail.

<Screenshot url="https://cdn.appcircle.io/docs/assets/AI-442-Build-Insights-Stability.png" alt="Build Insights Report Stability tab with the View all panel listing every issue and its affected build profiles" />

### Maturity

How complete and automated is your CI setup?

- **Workflow completeness:** the recommended step categories present in the workflows used by Push, PR, and Scheduled builds.
- **Best practices:** the share of build profiles that pass nine checks, listed below.
- **Automated builds:** the share of finished builds not started by hand.

The nine best practice checks:

- [PR builds](/build/build-process-management/build-manually-or-with-triggers#auto-build-pullmerge-requests) or a configured PR trigger
- [Scheduled builds](/build/build-process-management/build-manually-or-with-triggers#scheduled-builds-beta)
- Builds run in sub-organizations rather than the main organization
- [Custom scripts from Git](/workflows/common-workflow-steps/custom-script-from-git)
- [Versioning](/versioning)
- [Build cache](/workflows/common-workflow-steps/build-cache)
- [Build priorities](/build/build-process-management/configurations#build-priority)
- [Auto cancel](/build/build-process-management/build-manually-or-with-triggers#auto-cancel-redundant-pipeline)
- [Commit build status](/build/manage-the-connections/connection-guides#commit-build-status)

The Maturity tab also shows:

- A step grid of the most active build profiles per flow (Push, PR, and Scheduled).
- The organization's build profiles with no builds in the period.

Workflow, configuration, and trigger checks read your **current setup**, not the setup at build time. They cover the calling organization's own build profiles.

<Screenshot url="https://cdn.appcircle.io/docs/assets/AI-442-Build-Insights-Maturity.png" alt="Build Insights Report Maturity tab with score, best practice checks, and step grid" />

### Duration

How fast and predictable are builds?

- **P95 vs P50:** whether slow builds stay within 3× the typical (median) build time, per build profile, branch, workflow, and configuration.
- **P50 trend:** whether the median build time got slower than in the previous period of the same length, or in the last 7 days.
- **Queue wait:** the share of builds that waited over 3 minutes to start. Long queue waits can mean you need more concurrency or a larger [machine plan](/infrastructure/machine-plans).

The Duration tab also shows the median and P95 build duration, which aren't scored, and a calendar of queue wait per day.

<Screenshot url="https://cdn.appcircle.io/docs/assets/AI-442-Build-Insights-Duration.png" alt="Build Insights Report Duration tab with score, build duration factors, and queue wait calendar" />

### Security

Are signing identities, secrets, and security scans in good shape?

- **[Signing identities](/signing-identities):** certificates, provisioning profiles, and keystores that are expired but still used, expire within 30 days, or haven't been used in 90 days (advisory). Use comes from signing activity over the 90 days ending at the report's end date.
- **Secrets management**, per build profile: a plain environment variable or step input that looks like a secret, or no [environment variable group](/environment-variables) selected. Secret values are never returned or shown, only their names.
- **Security steps**, per build profile: static source scanning, dependency (SCA) scanning, binary scanning, and dynamic scanning in the workflows used.

The Security tab also shows:

- Signing identities in use that expire within 90 days.
- A security steps grid.

<Screenshot url="https://cdn.appcircle.io/docs/assets/AI-442-Build-Insights-Security.png" alt="Build Insights Report Security tab with score, expiring signing identities, and security steps grid" />

## FAQ

### What's the Default Time Range?

The last 30 days. Pass `start_date` and `end_date` to use a different period of up to 90 days.

The previous period of the same length is used only for the Duration P50 trend. Other metrics don't show a change against the previous period.

### Can I Get This Report Without the Appcircle Claude, Codex, or Copilot Assistant?

Yes. Any MCP client can call `get_build_insights` and get the report data as JSON.

The visual HTML report shown on this page comes from the `build-insights-report` skill in the [Appcircle Claude Assistant](/appcircle-ai/ai-assistants/appcircle-claude-assistant), the [Appcircle Codex Assistant](/appcircle-ai/ai-assistants/appcircle-gpt-assistant), and the [Appcircle Copilot Assistant](/appcircle-ai/ai-assistants/appcircle-copilot-assistant). You can also bring the same skill into your own workflows, and prompt your AI agent to adjust the report at any time, for example to focus on one tab or change how it looks.

### Why Is a Tab or Score Missing?

Anything that can't be calculated is shown as unavailable, never as zero. The other tabs are still shown. Reasons include:

- No builds in the period.
- No build profiles found.
- The build profile list couldn't be read.
- The calculation failed.

A permission your [access token](/appcircle-ai/ai-features-on-appcircle/appcircle-mcp/authentication) lacks can also hide part of the report, for example signing reports or environment variable groups. Generating the full report requires a token with at least the **Manager** role. Check your token's role permissions if a part you expect to see is consistently missing.

### Does the Report Include Builds From Sub-Organizations?

Yes, by default, for main-organization tokens. Set `include_sub_orgs` to `false` to leave them out.

Workflow, configuration, trigger, secrets, and security step checks cover only the calling organization's own build profiles.

### Why Do Some Checks Use Today's Setup?

Workflow, configuration, trigger, environment variable group, and signing identity checks read your current setup. Recent changes show up right away, even when you report on an older period.

### What Happened to `get_build_insights_report`?

`get_build_insights` replaces `get_build_insights_report`, which may be removed in a future release. The previous report had Health Snapshot & Trends, Root Cause, Workflow Quality, Artifact Health, Queue Time, and Maturity Assessment sections.

The `build-insights-report` skill supports both tools. If your Appcircle server doesn't offer `get_build_insights` yet, the skill uses `get_build_insights_report` and shows the previous report. Update the Appcircle plugin to get the new report.
