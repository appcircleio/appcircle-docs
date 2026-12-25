---
title: Appcircle ChatGPT and Codex Assistant
description: Install the Appcircle Codex Plugin in Codex and the ChatGPT desktop app for MCP tools and Appcircle-aware skills, or use the Appcircle ChatGPT web assistant.
tags: [appcircle ai, gpt, codex, assistant]
sidebar_position: 2
---

Appcircle offers two ways to work with Appcircle from OpenAI tools:

- **Appcircle Codex Plugin**: a plugin for Codex and the ChatGPT desktop app that bundles the [Appcircle MCP Server](/appcircle-ai/ai-features-on-appcircle/appcircle-mcp) with Appcircle-aware skills, so you can ask about your own Appcircle organization or how to use Appcircle.
- **Appcircle ChatGPT web assistant**: an assistant in ChatGPT on the web that answers Appcircle questions, with step-by-step guidance and troubleshooting support. Use it if you prefer an assistant on the web.

:::warning
The Appcircle GPT Assistant, the custom GPT in ChatGPT, is deprecated. Use the [Appcircle Codex Plugin](#how-to-use-appcircle-codex-plugin) or the [Appcircle ChatGPT web assistant](#how-to-use-appcircle-chatgpt-web-assistant) instead.
:::

## How to Use Appcircle Codex Plugin

The plugin registers the [Appcircle MCP Server](/appcircle-ai/ai-features-on-appcircle/appcircle-mcp) and the following Appcircle-aware skills:

| Skill | Purpose |
|-------|---------|
| `appcircle-assistant` | Answers Appcircle questions using official sources (`docs.appcircle.io` and `appcircle.io`) |
| `build-insights-report` | Renders a visual Build Insights Report (health & trends, root cause, workflow quality, artifact health, queue time, and CI maturity) from the `get_build_insights_report` MCP tool. See [Build Insights](/appcircle-ai/ai-insights/build-insights) for the full metric reference |

MCP tools are available in Codex. Installing the plugin in the ChatGPT desktop app gets you the skills, not the MCP tools.

### Install the Plugin

1. Add the Appcircle marketplace:
   ```bash
   codex plugin marketplace add appcircleio/appcircle-ai-plugins
   ```
2. Install the plugin:
   - **Codex CLI:** run `/plugins` and install the Appcircle plugin.
   - **ChatGPT desktop app:** restart the app, open the **Plugins Directory**, pick the Appcircle source, and install the plugin.
3. Ask an Appcircle question. For "how do I" or troubleshooting questions, for example "How do I set up automatic code signing for my iOS builds," Codex uses the `appcircle-assistant` skill. For questions about your own organization, for example "List my build profiles," Codex uses the Appcircle MCP tools, which need the MCP server connected below.

### Connect the MCP Server in Codex

The plugin can't pass your token to the MCP server in Codex, so register the server yourself by following the [Codex installation guide](/appcircle-ai/ai-features-on-appcircle/appcircle-mcp/installation-guides/codex). It covers Appcircle Cloud and self-hosted Appcircle servers, and replaces the plugin's own `appcircle` entry.

To access the source code of this plugin, please use the following link:

https://github.com/appcircleio/appcircle-ai-plugins

## How to Use Appcircle ChatGPT Web Assistant

To access the Appcircle ChatGPT web assistant, please use the following link:

https://chatgpt.com/b/appcircle
