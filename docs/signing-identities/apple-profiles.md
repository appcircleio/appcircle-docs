---
title: Apple Profiles
description: Learn how to manage iOS profiles in Appcircle
tags: [signing identities, ios certificates, provisioning profiles]
sidebar_position: 4
---

import Screenshot from '@site/src/components/Screenshot';
import ContentRef from '@site/src/components/ContentRef';

# Apple Profiles Overview

Provisioning profiles can be in `.mobileprovision` file format. There are 4 main types of iOS certificates:

**1. Apple App Development:** Used to install development applications on test devices. This provisioning profile type is matched with a development certificate to enable app deployment during development. This is used mainly for debugging or functional testing.

**2. Ad Hoc:** Used for installing an application on a limited number of registered devices.

Ad Hoc profiles enable the installation of the binary on a specified device pool. This allows application testing on actual devices while limiting the app distribution to external parties by requiring all devices to be registered in the Apple Developer Portal to run any app signed by the Ad Hoc certificate of the same developer account.

There is a limit on the number of devices registered for Ad Hoc distribution and for the deployments with a development profile. This limit resets yearly.

For this purpose, you need to get the UDID information of your test devices, register them in the Apple Developer Portal, and then generate an Ad Hoc provisioning profile. You can then upload this file to the Appcircle Signing Identities module to be used in builds.

Please note that every time you add a new device, you have to regenerate the provisioning profile and reupload it to Appcircle. (Regeneration of the associated certificate is not necessary as long as it is valid.)

For more information on getting the UDID and registering it, please refer to the following Apple Developer guide. This guide walks you through all the steps necessary to get a device assigned to your Apple Developer account: [https://developer.apple.com/documentation/xcode/distributing-your-app-to-registered-devices](https://developer.apple.com/documentation/xcode/distributing-your-app-to-registered-devices)

You can use the Appcircle Testing Distribution to deploy apps built with an ad hoc profile. (If the receiving device is registered, of course.)

**3. App Store:** Used for submitting applications to the Apple App Store.

App Store profiles allow you to build store-ready versions of your app to be submitted to the App Store or to TestFlight. You can use the Appcircle Store Submit module to upload apps signed with an App Store profile to App Store Connect.

You cannot use the Appcircle Testing Distribution to deploy apps built with an App Store profile. (You can still share the binary but it cannot be installed on the target device.) The only valid target is for the apps signed with this profile is App Store Connect.

**4. Enterprise (In-House):** Used for in-house application distribution for the enterprises enrolled in the Apple Developer Enterprise Program.

This profile type is only available with the Apple Developer Enterprise program with strict requirements for registration. The apps signed with an enterprise profile can be installed freely on any device without going through the App Store or the Ad Hoc device registration.

The user will only be displayed a trust warning for the first time they are running an app signed with a specific enterprise certificate and then the app can be run just like an app downloaded from the App Store.

There are certain limitations that are mandated by the Apple Developer Enterprise program agreement such as the apps can only be used for work purposes by the actual employees of the enterprise, so it's not a free-for-all certificate to bypass the App Store processes. Apple reserves the right to revoke your certificate at any time in case of a violation.

You can use the Appcircle Testing Distribution or the Enterprise App Store module to deploy apps built with an enterprise profile to any device.

There is no need for device registration, but Apple requires the binary to be protected and not open for public download, so you can use the enrollment feature of the Appcircle Testing Distribution to protect the app distribution.

:::caution Apple Enterprise Signing

If you are **not** enrolled in the **Apple Enterprise Program**, you **cannot** create an **Enterprise** certificate. This limitation is **not** caused by **Appcircle**. Appcircle only provides signing and distribution features and **cannot** be used as an **enterprise signing service**.

:::

:::info

For app builds, signing identities are not mandatory. For example, you can use unsigned apps to run on the simulator or on third-party platforms that resign your app, such as AWS Device Farm.

However, unsigned binaries cannot be installed on actual devices; therefore they cannot be used in the Appcircle Testing Distribution.

:::

You can obtain your developer certificates and provisioning profiles from the Apple Developer Portal:

[https://developer.apple.com/support/code-signing/](https://developer.apple.com/support/code-signing/)


## Using Appcircle Signing Identity module for Apple Profiles

To register, upload or fetch your Apple Profiles, select **Apple Profiles** from the signing module.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE3953-appleProfiles.png' />

### Register a New Provisioning Profile

**Prerequisite**: To register a new provision profile in your Apple Developer Account, you need to add an App Store Connect API Key. Visit the link below for instructions.

<ContentRef url="/account/my-organization/security/credentials/adding-an-app-store-connect-api-key">Adding an App Store Connect API Key</ContentRef>

With Appcircle's register provisionn feature, you can easily create a new provision profile on the Apple Developer portal using the App ID of your choice. 

:::info Registering Provision Profile

The provision profile you register via Appcircle is simultaneously registered on the Apple Developer portal.

:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE3953-registerProfile_v2.png' />

In order to register a profile, some parameters are needed. 

After selecting the distribution method, the relevant App ID is selected for which Bundle ID will be created. Then you need to select which certificate you want to create with.

:::info

The certificates that need to be selected when registering a profile are listed by retrieving certificates from your **Apple Developer** account. The certificates listed here are **not** related to the ones uploaded to **Appcircle**.

:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE3953-registerProfileDetails_v2.png' />

#### Device Registration

If you have selected Ad-hoc or Development as distribution method, you need to select a device to be added to the provision profile in the next screen.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE3953-deviceSelection_v2.png' />

### Get Provisioning Profiles from Apple Developer

**Prerequisite**: To list all the signing identities saved in your Apple Developer Account, you need to add an App Store Connect API Key. Visit the link below for instructions.

<ContentRef url="/account/my-organization/security/credentials/adding-an-app-store-connect-api-key">Adding an App Store Connect API Key</ContentRef>

When you go to add a new Provisioning Profile, you'll see the option **Get Provisioning Profiles from App Store Connect**. Select it to see the list of identities fetched from Apple.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE3953-getProfiles_v2.png' />

You can select to download the provisioning profile from the list. **If you don't want Appcircle to keep the provisioning profile**, you can make our build agents to keep a reference. This way, our agents will fetch the profiles **before every build and dismiss them** when the build is finalized.

<Screenshot url="https://cdn.appcircle.io/docs/assets/signing-ios-provision-profile-allow-download_v2.png" />

You can select the profiles you want to download from the list and fetch them to your Appcircle environment with the download button.

### Upload a Provisioning Profiles

Upload the provisioning profiles you got from the Apple Developer portal. Each profile can be at most 2 MB. You can upload up to 50 profiles at once, at most 20 MB in total.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE3953-uploadProfiles_v2.png' />

:::info

Provisioning profile and certificate matching will be done automatically. You can also have multiple provisioning profiles to use in different applications with different Apple developer accounts.

:::

You can list and manage your provisioning profiles here. Newly uploaded files will display with a 'new' tag. If there is a matching certificate, the profile will show a green check mark. If not, you will see a red cross mark indicating there is no certificate matching the provisioning profile.

You can also see the matching application ID and expiration date of the profiles here.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-4060-upload2v2.png' />

:::info Apple Profile Expiration Notifications

You will be notified when a provisioning profile is about to expire. You can see the expiration notification in the [in-app notification window](/account/my-account/in-app-notifications) and optionally enable expiration [notifications](/account/my-organization/notifications) for Email, Slack, Microsoft Teams, etc.

**Standard Schedule**: Profiles already in the system 30+ days before expiration receive notifications at 30, 15, 7, 3, 1 days before expiration, plus expiring today.

**Late Upload**: Profiles uploaded with less than 30 days remaining before expiration get notifications starting from upload day, then continuing with the next applicable intervals from the standard schedule.

:::

### Sharing Apple Profiles

Root Organization users have the ability to share their Apple Provisioning Profiles with Sub-Organizations. 

Shared provisioning profiles can be used in Sub-Organizations just like locally uploaded or fetched profiles.

#### How to Share Apple Profiles

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8525-25_v2.png' />

1. Navigate to the Apple Profiles Section  
   Go to the Signing Identity module and open the **Apple Profiles** section.

2. Open Profile List  
   Locate the provisioning profile you want to share.

3. Select the Profile  
   Open the **...** menu under the Actions column and select **Share**.

4. Configure Sharing Settings  
   In the Share panel:

- Enable **Share with all sub-organizations** to automatically share the profile with all existing and newly created sub-organizations.
- Alternatively, manually select specific sub-organizations.

5. Save Sharing Configuration  
   Click **Share** to complete the process.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8525-26_v2.png' />

#### Behavior in Sub-Organizations

- Shared provisioning profiles will be visible and selectable in Sub-Organizations.
- These profiles will be marked with a **Shared** tag on Root Organization and **Inherited** tag on Sub Organizations.
- Sub-Organization users **cannot edit, rename, or delete** shared provisioning profiles.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8525-27_v2.png' />

:::tip
- If **Share with all sub-organizations** is enabled, the profile will also be automatically available in newly created sub-organizations.
:::

:::caution
- Any changes or deletions made in the Root Organization will affect all Sub-Organizations using the shared provisioning profile.
:::

### Deleting Provisioning Profiles

You can delete a single Provisioning Profile or multiple ones by selecting the checkboxes next to the provisioning profiles. You can also select the checkbox at the top of the list to select all available ones. Once you select the checkboxes for the files you need, a delete button will appear at the top right corner.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-4060-delete1_v2.png' />

If you attempt to delete a Provisioning Profile that is saved in a build configuration of an active Build Profile, a warning message will appear. This message will allow you to view the affected build profiles and navigate to their configuration screens to make necessary changes.

You also have the option to force delete it without changing the configurations.

:::info

Profiles deleted on **Appcircle** will only be removed from **Appcircle** and will not affect those on **Apple Developer** account.

:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-4060-delete2v2.png' />

:::caution

Affected build profiles will not be displayed within the warning message if you delete multiple Provisioning Profiles.

:::

### Profile Actions

You can access different actions for existing provisions from the **...** menu under the Actions column of the Apple profiles list.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE3953-renewOptionv2.png' alt='Apple profile actions menu' />

- **Renew**: Renews provisioning that has expired or become out of date. For details, see [Renew a Provisioning Profile](#renew-a-provisioning-profile).
- **Share**: Shares the selected provisioning with sub-organizations
- **Profile information**: Shows the provisioning details and the device UDIDs registered in the provision
- **Download**: Downloads the selected provisioning
- **Delete**: Deletes the selected provisioning from Appcircle

### Renew a Provisioning Profile

A provisioning profile has an expiry date. When it expires or its contents are out of date, renew it to create a new version of the profile on the Apple Developer portal. Appcircle replaces the profile in the list with the renewed version.

**Prerequisite**: To renew a provisioning profile, you need an App Store Connect API key. Visit the link below for instructions.

<ContentRef url="/account/my-organization/security/credentials/adding-an-app-store-connect-api-key">Adding an App Store Connect API Key</ContentRef>

To renew a provisioning profile:

1. In the Apple profiles list, select **...** under the **Actions** column of the profile, then select **Renew**.
2. Select the App Store Connect API key to renew the profile with, then select **Next**.
3. Select the certificate or certificates that the renewed profile will use, then select **Renew**.

#### Select the App Store Connect API Key

The first step lists the App Store Connect API keys of your organization. The key that created the provisioning profile is selected and marked with a **Current** badge, so you can continue with it. If the key you need is not in the list, add a new one from the same step.

<Screenshot url='https://cdn.appcircle.io/docs/assets/FE-2879-renewApiKey.png' alt='Select an App Store Connect API key step of the Renew a provisioning profile sheet' />

#### Select the Certificates

The second step shows the details of the provisioning profile: its name, profile type, Bundle ID, expire date and current certificate. Appcircle then reads the profile and the certificates of the selected API key from App Store Connect, and lists the certificates you can renew the profile with.

<Screenshot url='https://cdn.appcircle.io/docs/assets/FE-2879-renewCertificate.png' alt='Certificate selection step of the Renew a provisioning profile sheet' />

The list only shows certificates that match all of the following:

- The certificate type matches the profile type. A development profile lists development certificates. Ad Hoc, App Store and In House profiles list distribution certificates.
- The certificate has not expired.
- The certificate and its private key are uploaded to Appcircle. To add one, see [Apple Certificates](/signing-identities/apple-certificates).

The selection rules depend on the profile type:

- **Development** profiles can be renewed with one or more certificates.
- **Ad Hoc**, **App Store** and **In House** profiles are renewed with exactly one certificate.
- The certificates of the current profile are selected when the step opens and are marked with a **Current** badge.
- Other profile types, such as macOS and tvOS profiles, show no certificate list. Appcircle renews them with their current certificates.

<Screenshot url='https://cdn.appcircle.io/docs/assets/FE-2879-renewCertificateDevelopment.png' alt='Multiple certificate selection for a development provisioning profile' />

If no certificate matches, the step shows **No matching certificates**. Upload a valid certificate with its private key to Appcircle, then renew the profile again.

:::info Certificate Change

When you select a certificate other than the current one, the step shows a note about the settings that use the profile:

- [Auto re-sign](/testing-distribution/resigning-binaries#auto-re-sign) settings that use only this provisioning profile switch to the new certificate.
- Sub-organizations that the profile is shared with also switch to the new certificate, unless they have their own copy of it.
- Update any other settings that use the old certificate after the renewal.

Build profiles need no change: the build reads the certificate from the renewed provisioning profile.

:::

:::caution Expiry Date of the Renewed Profile

Apple limits the expiry date of a provisioning profile to the expiry date of its certificate. If you renew a profile with a certificate that expires soon, the renewed profile expires on the same date as that certificate.

To extend the expiry date, first add a new certificate to Appcircle, then renew the provisioning profile with that certificate.

:::

:::info Permissions

Listing certificates in the renew step requires the **List Apple Certificates and CSRs** scope, as in [registering a new provisioning profile](#register-a-new-provisioning-profile). Without this scope, the step shows a no-access message and the profile cannot be renewed. For details, see [Role Management](/account/my-organization/profile-and-team/role-management).

:::

If the renewal fails, the sheet shows the error message from the server and the **Renew** button becomes available again. If App Store Connect does not answer within 5 minutes, the renewal may still complete. Check the Apple profiles list before you try again.

:::danger Renew

The Renew function only applies to provisions that have been **registered** with Appcircle or **fetched** via the Apple Developer portal.

You **cannot** renew **manually uploaded provisioning**.

:::

:::info Renewed Profiles

If a provision profile is used in a Build Profile, it will continue to be used with the renewed version after the profile is renewed.

:::

### Adding Device to Provision Profile

With Appcircle’s Apple Profiles feature, you can easily add the UDIDs of your test devices to the corresponding provisioning profile.

To manage devices and view the current device list, open the **...** menu under the Actions column of the provisioning profile and select **Profile information**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5008-deviceActionv2.png' alt='Profile information action in the Apple profile actions menu' />

When you click the **Profile information** action, you will see the details of the **selected** provisioning profile and, under **Provisioned devices**, a list of devices currently included in it. In the panel that opens, you can update this list by clicking the **Manage device** button.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5008-manageDeviceModalv2.png' alt='Provisioned devices and the Manage device button on the profile information panel' />

After clicking the **Manage device** button, you will see two different lists.

The **Existing devices** list displays the device **UDIDs** currently included in the **selected** provisioning profile. You can remove a device from the provisioning profile by unchecking its checkbox in this list.

Below this, there is the **Non-existing devices** list. This list shows the devices that are **registered** in your **Apple Developer Portal** account but are not **included** in the provisioning profile. To add a new device **UDID** to the provisioning profile, select the desired device from this list and proceed.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5008-deviceAddRemovev2.png' alt='Existing and non-existing device lists of a provisioning profile' />

:::caution Minimum Device Count

According to **Apple’s Developer Portal** rules, a provisioning profile must include at least **one** device. Therefore, you cannot **remove** all devices from a provisioning profile.

:::

After selecting the devices, click **Next** and select the **App Store Connect API key** that Appcircle will use to update the provisioning profile on the Apple Developer Portal.

Then you will see a final **Preview** screen. This screen displays the updated device list that will be included in the provisioning profile. You can update the devices in the provisioning profile by clicking the **Update profile** button.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5008-addDevicePreviewv2.png' alt='Preview of the updated device list for a provisioning profile' />

When the profile update is successfully completed, the updated version of the selected provisioning profile will be displayed in the Apple Profiles list.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5008-updatedList.png' />

:::info Updated Provision Profile

When a provisioning profile is updated, Appcircle replaces the old profile with a new one under a different name. The new name includes the update date and time.

:::

### Assign signing identities in the Build module for distribution

For both iOS or Android build projects, you need to assign your signing identities to your build profile for distribution. The distribution-ready binaries will be signed with the selected signing identities both in manual and automatic distribution cases.

You can sign your application either with automatic signing or with manual signing.

## Automatic Signing

Automatic signing allows you to sign your application without uploading any provisioning profiles. Profile creation is done automatically by Xcode. Following prequisites must be met for automatic signing to work:

- Project must be built with Xcode 13 or higher.
- Both Developer and Distribution certificates must be added to Appcircle.
- App Store Connect Key must be added to Appcircle.

<Screenshot url="https://cdn.appcircle.io/docs/assets/signing-ios-configuration-auto-code-sign_v2.png" />

You must also select distribution type from the dropdown menu. If you're uploading your app to App Store or TestFlight, you should select **App Store**. If you're uploading your app to Adhoc or Appcircle's distribution module, you should select **Adhoc**. Please check [Apple's documentation](https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles) for more details.

:::danger

If you don't upload developer and distribution certificates, Xcode will create new certificates each time you start a build. Since you don't have the private keys, you will not be able to use those certificates later on. If you don't want to clutter your account with unused certificates, you must upload both developer and distribution certificates.

:::

## Manual Signing

You can also select bundle identifier and provisioning profile to sign your application.

<Screenshot url='https://cdn.appcircle.io/docs/assets/03-02-iOS-Build-Signing_v2.png' />

:::danger

If your app has multiple targets such as watchOS, Widgets etc, you need to add all the provisioning profiles for every bundle id. Click **+** button and add related bundle id and provisioning profile.

:::

:::info

[Have questions? Contact us here.](https://appcircle.io/support/)

:::
