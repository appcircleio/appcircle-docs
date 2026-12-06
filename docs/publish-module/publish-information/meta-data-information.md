---
title: Metadata Information
description: Manage App Store, Google Play, and Microsoft Intune metadata for your publish profiles in the Appcircle Publish to Stores module.
slug: /publish-to-stores-module/publish-information/meta-data-information
tags: [metadata, app distribution, appcircle dashboard, publish]
sidebar_position: 11
---

import Screenshot from '@site/src/components/Screenshot';

# Metadata Information

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-ios-profile-menu.png' alt='Metadata information option in the publish profile menu' />

## Overview

The Metadata Information section in the Appcircle dashboard is essential for defining the presence of your application on digital distribution platforms. This document will guide you through each field and its significance to ensure your app's metadata is complete and effective.

:::info
Please note that accessing Metadata Information requires an organization with Enterprise License.
:::

## Profile-Level Metadata

For App Store and Google Play publish profiles, metadata belongs to the **publish profile**, not to a single binary. Most metadata, such as screenshots, descriptions, and keywords, stays the same from one release to the next. Keeping it on the profile means you enter it once, and every new binary uses it automatically. This also lets **Auto Publish** flows run the Update Metadata step without manual metadata entry for each binary.

To open the metadata of a publish profile:

1. Open the publish profile in the Publish to Stores module.
2. Select the **...** menu next to the profile name.
3. Select **Metadata information**.

Metadata works as follows at profile level:

- **One record for each profile**: A publish profile has one metadata record. Whichever binary the publish flow runs with, the Update Metadata step sends the same profile metadata to the store.
- **No binary needed**: You can open and edit the metadata on a profile with no uploaded binary. In that case, the form starts empty. You do not need to mark a binary as a release candidate to edit or retrieve metadata.
- **Not in the binary actions menu**: For App Store and Google Play profiles, the binary actions menu no longer contains a metadata option. Microsoft Intune metadata stays at binary level. For details, see [Microsoft Intune Metadata Information](#microsoft-intune-metadata-information).
- **Existing metadata**: Metadata that was saved on binaries before this change was moved to the profile. Each profile keeps its most recently updated metadata.

At the top of the metadata form, Appcircle shows this note: `These values are used as defaults for all new versions in this profile. Publish flows already in progress are not affected.`

:::info Store Credential

A store credential must be selected in [**Publish Settings**](/publish-to-stores-module/publish-settings#store-credentials) before you can edit metadata:

- **iOS**: Without a store credential, **Metadata information** shows the warning `To edit metadata details, select a store credential from settings.`
- **Android**: Without a store credential, **Metadata information** is disabled and shows the tooltip `Select a store credential first`.

:::

:::caution Locked Metadata

If your publish flow contains a [**Metadata Approval**](/publish-integrations/common-publish-integrations/metadata-approval) step, the profile metadata is locked while the approval is pending, and after approval until the Update Metadata step finishes. While the metadata is locked, the form opens in read-only mode and shows `Metadata information cannot be changed because it is locked.` This makes sure that the approved metadata is the metadata that is sent to the store.

:::

## iOS Metadata Information

### Localization Settings

The localization dropdown allows you to select the language in which you want to present your app’s metadata on the App Store. This feature supports multiple languages, ensuring that you can target specific demographics and cater to a global audience.

When you select a language, you will provide localized versions of your app's metadata, including promotional texts, descriptions, and what’s new in this version. Localization helps in reaching a wider audience by providing information in the users' native language.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-ios-localization.png' alt='Language selection in the iOS metadata information panel' />

### Metadata Auto-Population

If there is existing metadata associated with your app on the App Store, select **Retrieve from App Store Connect** from the **...** menu of the **Metadata Information** panel to populate the fields with the existing data. This feature simplifies the update process by allowing you to review and modify the pre-filled information rather than starting from scratch. It ensures consistency and accuracy in your app’s metadata across different versions and localizations.

Appcircle reads the App Store version that has the same version number as the release candidate binary. If no App Store version has that number, or the profile has no release candidate, Appcircle reads the first App Store version. The retrieved data, including **What's New** and the version number of that App Store version, is saved to the publish profile.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-ios-retrieve.png' alt='Retrieve from App Store Connect option in the iOS metadata information panel' />

:::info Retrieve From Last Updated

The **Retrieve From Last Updated** option is no longer available. Because all binaries of a profile now use the same metadata, there is no need to copy metadata from a previous version.

:::

### What's New and Version

**What's New** and **Version** are also stored on the publish profile, together with the other metadata fields. Every binary of the profile uses the same values. Update them in the **Metadata Information** panel before each release, so that the store shows the correct release notes and version.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-ios-whats-new-version.png' alt='What is new in this version and Version fields in the iOS metadata information panel' />

- **What's New**: The [**Update Metadata on App Store Connect**](/publish-integrations/ios-publish-integrations/update-metadata-on-app-store-connect) step needs this field for each language when the app already has a version on the App Store. If the field is empty for a language, the step fails with an error. The check does not apply to the first App Store version of an app, or when the **Update Metadata fields** option of the step is turned off.
- **Version**: This field is optional. If you leave it empty, the Update Metadata step uses the version of the binary. If you enter a value, use the `major[.minor][.patch]` format, such as `1.0.1`, or an environment variable, such as `$APP_VERSION`.

### Fields Explained

#### iOS Previews and Screenshots

- **Drag and Drop**: Upload up to 3 app previews and 10 screenshots.
  - **iPhone**: Supported resolutions are 1290 x 2796px or 2796 x 1290px.
  - **iPad**: Supported resolutions are 2048 x 2732px or 2732 x 2048px.

#### App Information

- **Promotional Text**: Optional text to inform App Store visitors about any current app features without requiring an updated submission.
- **Description**: Provide a detailed description of your app, highlighting its features and functionalities.
- **What’s New**: Describe what’s new in this version of your app, such as new features, improvements, and bug fixes. This field is stored on the publish profile and is used for every binary of the profile.

:::info What’s New Field
Please note, this field is constantly visible on Appcircle. However, on App Store Connect, it will **only** appear when a new version is **released**. For this reason, if you are not going to release a **new version**, you may not see the information you enter here on **App Store Connect**.
:::

- **Name**: The name of your app as it will appear on the App Store.
- **Subtitle**: A brief summary of your app, limited to 30 characters.
- **Keywords**: Include keywords that describe your app. Separate keywords with English commas, Chinese commas, or a mix of both.
- **Support URL**: A URL with support information for your app. This will be visible on the App Store.
- **Marketing URL**: A URL with marketing information about your app. This will be visible on the App Store.

#### App Version Information

- **Version**: The version number of the app following standard software versioning conventions. This field is optional. If you leave it empty, the version of the binary is used.
- **Copyright**: The name of the person or entity that owns the copyright to your app.

#### App Review Information

- **Sign-In Information**: If your app requires a sign-in, provide credentials that will be used by the review team.
- **Contact Information**: Provide the name, phone number, and email of the contact person for the App Review team.
- **Notes**: Include any additional information that you want to share with the App Review team.

## Android Metadata Information

To open the metadata of an Android publish profile, select the **...** menu next to the profile name, then select **Metadata information**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-android-profile-menu.png' alt='Metadata information option in the Android publish profile menu' />

### Localization Settings

The localization dropdown allows you to select the language in which you want to present your app’s metadata on the Google Play Console. This feature supports multiple languages, ensuring that you can target specific demographics and cater to a global audience.

When you select a language, you will provide localized versions of your app's metadata, including video, descriptions, and app name. Localization helps in reaching a wider audience by providing information in the users' native language.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-android-localization.png' alt='Language selection in the Android metadata information panel' />

### Metadata Auto-Population

If there is existing metadata associated with your app on the Google Play Console, select **Retrieve from Google Play Console** from the **...** menu of the **Metadata Information** panel to populate the fields with the existing data. This feature simplifies the update process by allowing you to review and modify the pre-filled information rather than starting from scratch. It ensures consistency and accuracy in your app’s metadata across different localizations.

Because the metadata belongs to the publish profile, every new binary that you upload to the profile uses the same metadata. You do not need to enter the metadata again for each binary.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-android-retrieve.png' alt='Retrieve from Google Play Console option in the Android metadata information panel' />

:::info

**Updating Android Metadata:** You can easily update your Google Play Console metadata for your app via Appcircle by following these steps:

- Update your app's metadata in the **Metadata information** panel of the publish profile.
- Add the **Update Metadata on Google Play Console** Publish flow step to your workflow.
- Run your Publish Flow of your app by selecting the Publish Details under actions menu.

:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/SP-235-3_v2.png' />

This step can be configured further by selecting the step options.

<Screenshot url='https://cdn.appcircle.io/docs/assets/SP-235-4_v2.png' />

:::caution Missing Metadata

If the publish profile has no metadata, the [**Update Metadata on Google Play Console**](/publish-integrations/android-publish-integrations/update-metadata-on-google-play) step fails before it starts, with the following message:

`Metadata is not configured for this profile. Fill in Metadata Details from the profile menu.`

The step fails this way when the **Update Metadata fields** or **Uploads screenshots while sending METADATA** option is turned on, and the profile has no language and no screenshot to send. To fix it, fill in the metadata from **Metadata information** in the profile menu, then run the step again.

:::

### Fields Explained

#### Android Previews and Screenshots

- **Drag and Drop**: Upload up to 8 screenshots.
  - **App Icon**: Supported resolutions are 512 to 512 px.
  - **Feature Graphic**: Supported resolutions 1024 to 500 px.
  - **Phone**: Supported resolutions are 320 to 3840 px. And it has 16:9 or 9:16 aspect ratio.
  - **Tablet**: Supported resolutions are 320 to 3840 px for 7" display and 1080 to 7680 px for 10" display. And it has 16:9 or 9:16 aspect ratio.
  - **Android TV**: Supported resolutions are 320 to 3840 px for Android TV and 1280 to 720 px for TV Banner.
  - **Wear OS**: Supported resolutions are 384 to 3840px. And it has 1:1 aspect ratio.

#### App Information

- **Video**: Add a video by entering a YouTube URL. This video must be public or unlisted, ads must be turned off, and it must not be age restricted, and it should be landscape.
- **App Name**: This is how your app will appear on Google Play.
- **Short Description**: A short description for your app. Users can expand to view your full description.
- **Full Description**: A full description for your app.

:::warning Mandatory Google Play Metadata Fields

On **Google Play Console**, certain metadata fields are **mandatory** and must be completed before you can **save** the metadata details in Appcircle.

The following fields are required by Google Play:

- **App Name**
- **Short Description**
- **Full Description**
- **App Icon**
- **Feature Graphic**
- **Phone Screenshots**

If any of these required fields are missing, Google Play Console will not allow the metadata to be saved or updated. Make sure all mandatory fields are properly filled and uploaded before running the **Update Metadata on Google Play Console** publish step.

:::

## Microsoft Intune Metadata Information

The metadata information field can be changed according to the store credentials selection in Publish Settings. If Intune credential is selected as store credentials, the metadata screen will automatically include Microsoft Intune metadata information.

Unlike App Store and Google Play metadata, Microsoft Intune metadata is kept for each binary. To open it, select **Metadata details** from the actions menu of the binary.

:::danger Microsoft Intune Metadata and Credential

If the Microsoft Intune credential is not selected, the metadata fields will not change. For this reason, make sure that you have integrated [**Microsoft Intune credential**](/account/my-organization/security/credentials/adding-microsoft-intune-api-key) and selected the correct credentials in [**Publish Settings**](/publish-to-stores-module/publish-settings#store-credentials).

:::

### Metadata Auto-Population

If there is existing metadata associated with your app on the Microsoft Intune, the **Metadata Information** page will automatically populate these fields with the existing data. This feature simplifies the update process by allowing you to review and modify the pre-filled information rather than starting from scratch. It ensures consistency and accuracy in your app’s metadata across different versions.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE3954-inTuneMetadataRetrievev2.png' alt='Retrieve button on the Microsoft Intune metadata panel' />

### Fields Explained

- **Name**: Name for the app. This name will be visible in the Intune apps list and to users in the Company Portal.​
- **Description**: Help your device users understand what the app is and/or what they can do in the app. This description will be visible to them in Company Portal.
- **Publisher**: The name of the developer or company that distributes the app. This information will be visible to users in Company Portal.
- **Applicable Device Type**: Select the device types that can install this app
- **Minimum Operating System**: Select the earliest operating system version on which the app can be installed. If you assign the app to a device with an earlier operating system, it will not be installed.​
- **Category**: Categorize the app to make it easier for users to sort and find in Company Portal. You can choose multiple categories
- **Featured App**: Featured apps are prominently placed in Company Portal so that users can quickly get to them.
- **Information URL**: Link people to a website or documentation that has more information about the app. The information URL will be visible to users in Company Portal.
- **Privacy URL**: Provide a link for people who want to learn more about the app's privacy settings and terms. The privacy URL will be visible to users in Company Portal.
- **Developer**: The name of the company or Individual that developed the app. This information will be visible to people signed into the admin center.
- **Owner**: The name of the person in your organization who manages licensing or is the point-of-contact for this app. This name will be visible to people signed in to the admin center.​
- **Notes**: Add additional notes about the app. Notes will be visible to people signed in to the admin center.


## Conclusion

Filling out the Metadata Information section accurately is crucial for the successful listing and update of your app on the App Store, Google Play, and Microsoft Intune. It ensures that potential users receive the most current information and that your app meets all necessary guidelines for each store.
