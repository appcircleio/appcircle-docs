---
title: Publish Failure Analysis
description: Use Troubleshoot with AI in the Appcircle publish logs to analyze a failed publish and understand what caused the error.
tags: [appcircle ai, ai, publish failure analysis, publish history, troubleshooting]
sidebar_position: 2
---

import Screenshot from '@site/src/components/Screenshot';

# Publish Failure Analysis

Publish Failure Analysis helps you find out why a publish failed without reading through the full publish log line by line. When a publish step fails, for example while sending a binary to App Store Connect or Google Play, the actual cause of the failure is often buried among many lines of output. Publish Failure Analysis reviews the failed publish for you and explains the error.

Publish Failure Analysis starts from the publish log of a failed publish in the **Publish History** of the Publish to Stores module. For details on opening publish logs, see [Publish History](/publish-to-stores-module/publish-information/history#accessing-publish-history).

## Before You Start

- **Organization consent:** The first time anyone in your organization uses an AI failure analysis, Appcircle asks for acceptance of the AI disclaimer on behalf of the organization. Only an [Organization Manager](/account/my-organization/profile-and-team/role-management) or the [Organization Owner](/account/my-organization/profile-and-team/role-management) can accept it, and other members get an access denied message until one of them does. After acceptance, every member of the organization can use Publish Failure Analysis.
- **AI credits:** Each successful analysis uses 1 AI credit from your organization's shared monthly pool. A failed analysis doesn't use a credit. If your organization has no credits available, Appcircle shows a payment required message instead of running the analysis. To set or increase your credit allowance, contact [Appcircle](https://appcircle.io/contact).

## How It Works

When you select **Troubleshoot with AI**, Appcircle analyzes the failed publish and opens the **AI summary** panel. The summary has two sections:

- **Root cause:** Explains why the publish failed in plain language. It quotes the relevant lines from the publish log, such as the error message returned by the store, so you can see the evidence behind the explanation.
- **Suggested fix:** Lists numbered steps to resolve the error, in Appcircle, in your project, or in the store console.

Appcircle saves each successful analysis. When you select **Troubleshoot with AI** again, the panel shows the saved result with the time it was analyzed, without using another AI credit. If an analysis fails, you can retry it from the panel.

To learn which publish data is sent to the model and how it is anonymized, see the [AI FAQ and Disclaimer](https://appcircle.io/ai-faq).

## Analyze a Failed Publish

1. Open the publish profile that contains the failed publish in the Publish to Stores module.
2. Open the **History** section. The **Publish History** tab opens by default.
3. Select the failed publish entry to open its log.
4. Select **Troubleshoot with AI**.

   <Screenshot url="https://cdn.appcircle.io/docs/assets/AI-437-Publish-Failure-Analysis-1.png" alt="Troubleshoot with AI button in the publish log" />

5. Review the **AI summary** panel, which shows the **Root cause** and **Suggested fix** sections.

   <Screenshot url="https://cdn.appcircle.io/docs/assets/AI-437-Publish-Failure-Analysis-2.png" alt="AI summary panel with root cause and suggested fix for a failed publish" />

## Give Feedback

Each summary ends with a **Was this helpful?** prompt. Select **Yes** or **No** to rate the summary. Your feedback helps Appcircle improve the accuracy of future analyses.

:::info
To learn how Appcircle uses your feedback, see [AI FAQ and Disclaimer](https://appcircle.io/ai-faq).
:::

<Screenshot url="https://cdn.appcircle.io/docs/assets/AI-437-Publish-Failure-Analysis-3.png" alt="Was this helpful feedback prompt in the AI summary panel for a failed publish" />
