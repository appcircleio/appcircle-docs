---
title: Publish Flow Configuration
sidebar_label: Publish Flow
description: Learn how to customize the publish flow in Appcircle
slug: /publish-to-stores-module/publish-flow
tags: [publish, publish flow, distribution]
sidebar_position: 1
---

import Screenshot from '@site/src/components/Screenshot';
import ContentRef from '@site/src/components/ContentRef';

# Publish Flow

Appcircle includes a predefined flow in the Publish to Stores module for publishing the application to stores (App Store, Google Play, Huawei AppGallery, Microsoft Intune). This flow can be customized according to your specific publishing requirements.

:::caution Runner Usage

Appcircle's Publish to Stores module requires a **runner** to operate. The runner dependency of each step in the **Publish Flows** is specified in the relevant step's documentation. For detailed information on runner dependencies, please refer to the documentation of the relevant steps.

:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-17_v2.png' />

When you select **Manage publish flow** from the **...** menu next to the profile name, the list of steps included in the publish flow will appear.

<Screenshot url='https://cdn.appcircle.io/docs/assets/publish-flow-w_v2.png' />

We can access the list of steps that can be used in a publish workflow by clicking on the **Manage flow** button. You can add or remove new steps and customize your publish workflow as you wish.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5764-flow1_v2.png' />

You can effortlessly obtain a **YAML** file of your current Publish Flow configurations on our platform with the **Download YAML** button at the bottom.
By simply selecting the download option, you'll receive a YAML file containing all the details of your existing workflow setup.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5764-flow3_v2.png' />

Customize your workflows effortlessly by uploading your YAML file with the **Replace flow** button at the top.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5764-flow4_v2.png' />

Simply select the file containing your desired configurations and integrate them seamlessly into the platform.

<Screenshot url='https://cdn.appcircle.io/docs/assets/publish-upload-workflow_v2.png' />
