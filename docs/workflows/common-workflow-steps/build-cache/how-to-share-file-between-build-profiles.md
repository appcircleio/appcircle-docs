---
title: How to Share Files Between Build Profiles
description: Learn to share files between build profiles efficiently. Enhance collaboration and streamline your development process with our guide.
tags: [pipelines, data sharing, cache pull, cache push, efficiency]
---

import Screenshot from '@site/src/components/Screenshot';
import CacheDeprecationBranch from '@site/docs/workflows/common-workflow-steps/build-cache/\_cache-deprecation-branch-based.mdx';


# How to Share Files Between Build Profiles

With the build cache structure provided by Appcircle, cache files can be shared between different [**Build Profiles**](/build/manage-the-connections/connection-guides/). This sharing of files enables the faster generation of packages in different Build Profiles, reducing build time. Below is a simple, step-by-step example of how you can achieve this.

:::info

This simple example will use our [**CocoaPods**](https://cocoapods.org/) files in different build profiles. If you intend to use a cache other than dependencies, please refer to the documentation for the [**Cache Push**](/workflows/common-workflow-steps/build-cache/cache-push) component.

:::

:::caution

To share cache between Build Profiles, the [**Cache Pull**](/workflows/common-workflow-steps/build-cache/cache-pull) component must be added to the related pipeline.

:::

<CacheDeprecationBranch />

:::danger

Please note that the organizational structure of Appcircle is designed in such a way as to prevent any **security vulnerabilities**. Consequently, exchanging files between organizations or sub-organizations **is not permitted**.

You can find detailed information about the Appcircle organizational structure in the documentation [**here**](/account/my-organization).

:::

1. Firstly, the caching of CocoaPods files is initiated in the **`Appcircle Team`** build profile. These files will subsequently be utilized in the **`Appcircle Team 2`** build profile. To accomplish this, the [**Cache Push**](/workflows/common-workflow-steps/build-cache/cache-push) step should be incorporated into the workflow after the **CocoaPods Install** step in the initial build profile.

  <Screenshot url='https://cdn.appcircle.io/docs/assets/BE2911-buildCache_v2.png' />

2. After the successful completion of the build in the **`Appcircle Team`** build profile, the cached CocoaPods files are now available for use in the **`Appcircle Team 2`** build profile.

  <Screenshot url='https://cdn.appcircle.io/docs/assets/BE2911-cacheSuccess_v2.png' />

3. For the **`Appcircle Team 2`** build profile, the workflow steps need to be adjusted accordingly. To do this, the [**Cache Pull**](/workflows/common-workflow-steps/build-cache/cache-pull) step should be added to the workflow before the **CocoaPods Install** step for the relevant branch.

  <Screenshot url='https://cdn.appcircle.io/docs/assets/BE2911-buildPull_v2.png' />

4. Open the [**Cache Pull**](/workflows/common-workflow-steps/build-cache/cache-pull) step. The **Cache Label** input is set to `$AC_BUILD_PROFILE_ID/cache` by default, which points to the cache of the current build profile. To read the cache of the **`Appcircle Team`** build profile instead, replace `$AC_BUILD_PROFILE_ID` with the build profile ID of **`Appcircle Team`**.

   You can find the build profile ID in the Appcircle URL. For example, in the URL `my.appcircle.io/build/detail/edc136b9-85fc-4e0a-aa7c-602375a84f64`, the build profile ID is `edc136b9-85fc-4e0a-aa7c-602375a84f64`. The **Cache Label** input then becomes `edc136b9-85fc-4e0a-aa7c-602375a84f64/cache`.

   <Screenshot url='https://cdn.appcircle.io/docs/assets/BE2911-buildPullLabel_v2.png' />

   :::info

   The **Cache Label** of the **Cache Pull** step must match the **Cache Label** of the **Cache Push** step in the **`Appcircle Team`** build profile, with only `$AC_BUILD_PROFILE_ID` replaced. If that **Cache Push** step uses [branch-based caching](/workflows/common-workflow-steps/build-cache/how-to-configure-branch-based-caching), for example `$AC_BUILD_PROFILE_ID/$AC_BUILD_BRANCH_ID/cache`, also replace `$AC_BUILD_BRANCH_ID` with the ID of the **`Appcircle Team`** branch whose cache you want to read.

   :::

5. After this change, the **Cache Pull** step in the **`Appcircle Team 2`** build profile downloads the CocoaPods dependencies that the **`Appcircle Team`** build profile cached, and the pipeline uses them directly.

	<Screenshot url='https://cdn.appcircle.io/docs/assets/BE2911-buildCacheSuccess_v2.png' />

:::danger

When sharing cache files between **Build Profiles**, make sure that the build profile ID in the cache label is correct and that you use the [**Cache Push**](/workflows/common-workflow-steps/build-cache/cache-push) and [**Cache Pull**](/workflows/common-workflow-steps/build-cache/cache-pull) steps correctly in each profile.

:::