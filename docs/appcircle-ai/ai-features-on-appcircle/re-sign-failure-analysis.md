---
title: Re-sign Failure Analysis
description: Use Troubleshoot with AI in the Appcircle re-sign logs to analyze a failed re-sign and understand what caused the error.
tags: [appcircle ai, ai, re-sign failure analysis, re-sign, troubleshooting]
sidebar_position: 3
---

import Screenshot from '@site/src/components/Screenshot';

# Re-sign Failure Analysis

Re-sign Failure Analysis helps you find out why a re-sign failed without reading through the full re-sign log line by line. Re-signing replaces the signing identity of a binary, such as the certificate and provisioning profile of an iOS app or the keystore of an Android app. When it fails, the actual cause is often buried in the log output. Re-sign Failure Analysis reviews the failed re-sign for you and explains the error.

Re-sign Failure Analysis starts from the re-sign log of a failed re-sign. You can open re-sign logs in two modules:

- **Testing Distribution:** From the binary's [re-sign history](/testing-distribution/resigning-binaries#re-sign-history).
- **Publish to Stores:** From the [re-sign history](/publish-to-stores-module/publish-information/history#accessing-resign-history) tab.

## Before You Start

- **Organization consent:** The first time anyone in your organization uses an AI failure analysis, Appcircle asks for acceptance of the AI disclaimer on behalf of the organization. Only an [Organization Manager](/account/my-organization/profile-and-team/role-management) or the [Organization Owner](/account/my-organization/profile-and-team/role-management) can accept it, and other members get an access denied message until one of them does. After acceptance, every member of the organization can use Re-sign Failure Analysis.
- **AI credits:** Each successful analysis uses 1 AI credit from your organization's shared monthly pool. A failed analysis doesn't use a credit. If your organization has no credits available, Appcircle shows a payment required message instead of running the analysis. To set or increase your credit allowance, contact [Appcircle](https://appcircle.io/contact).

## How It Works

When you select **Troubleshoot with AI**, Appcircle analyzes the failed re-sign and opens the **AI summary** panel. The summary has two sections:

- **Root cause:** Explains why the re-sign failed in plain language. It quotes the relevant lines from the re-sign log, such as the signing error message, so you can see the evidence behind the explanation.
- **Suggested fix:** Lists numbered steps to resolve the error, in Appcircle or in your signing identities.

Appcircle saves each successful analysis. When you select **Troubleshoot with AI** again, the panel shows the saved result with the time it was analyzed, without using another AI credit. If an analysis fails, you can retry it from the panel.

To learn which re-sign data is sent to the model and how it is anonymized, see the [AI FAQ and Disclaimer](https://appcircle.io/ai-faq).

## Analyze a Failed Re-sign

1. Open the re-sign history of the binary, in Testing Distribution or in Publish to Stores.
2. Open the log of the failed re-sign.
3. Select **Troubleshoot with AI**.

   <Screenshot url="https://cdn.appcircle.io/docs/assets/AI-437-Re-sign-Failure-Analysis-1.png" alt="Troubleshoot with AI button in the re-sign log" />

4. Review the **AI summary** panel, which shows the **Root cause** and **Suggested fix** sections.

   <Screenshot url="https://cdn.appcircle.io/docs/assets/AI-437-Re-sign-Failure-Analysis-2.png" alt="AI summary panel with root cause and suggested fix for a failed re-sign" />

## Give Feedback

Each summary ends with a **Was this helpful?** prompt. Select **Yes** or **No** to rate the summary. Your feedback helps Appcircle improve the accuracy of future analyses.

:::info
To learn how Appcircle uses your feedback, see [AI FAQ and Disclaimer](https://appcircle.io/ai-faq).
:::

<Screenshot url="https://cdn.appcircle.io/docs/assets/AI-437-Re-sign-Failure-Analysis-3.png" alt="Was this helpful feedback prompt in the AI summary panel for a failed re-sign" />
