---
title: Enterprise Portal
description: Learn how to use Enterprise Portal in Appcircle
tags: [enterprise app store, enterprise portal setup, enterprise portal]
sidebar_position: 5
---

Appcircle features a separate distribution screen designed to facilitate easy downloading of shared applications.

For iOS and Android, users can log in via the shared link and view all the versions shared with them. Downloading iOS and Android binaries is managed through the specific flows for each operating system.

## Prerequisites

In order for your users to download IPA or APK files, those files must be signed with proper certificates or Keystore files.

Android apps can be signed with any Keystore if the user's device allows installing apps from other sources.

Although iOS apps can be signed with Ad-Hoc provisioning profiles for in-house distribution, this type of distribution is limited to 100 devices per year. Once you hit that limit, you need to wait a year to reset your device limit. You also need to add the UUID of your users' device to Apple's Developer website. Therefore, Ad-Hoc distribution is intended for internal developer team members.

If you have more than 100 users and don't want to deal with device enrollment, you need to use sign your apps with Enterprise Certificate. Please check the Apple's Enterprise program for more information.

:::caution Signing Binary

Appcircle's Enterprise App Store module allows you to distribute your application without the need for any external tools. However, the way your app is signed remains your responsibility and depends on your own workflows; therefore, if you are not enrolled in the Apple Enterprise Program, Appcircle will not provide an enterprise signing service.

:::

:::caution Supported Minimum iOS Versions

Appcircle's Enterprise App Store Module works as **expected** on Apple devices running **iOS 15 and later versions**. However, **unexpected errors may occur** in the Enterprise App Store Portal on **iOS 15 and earlier versions**. For this reason, we **recommend** running the Enterprise App Store Portal on a device with **at least iOS 15** installed.

:::

https://developer.apple.com/programs/enterprise/

## Login

When a binary is shared with users through the share action for Live and Beta channels, they will receive a link for access.

Upon clicking the link, users will be redirected to the Enterprise Portal and sign in with the store's authentication method. The login page shows the logo, store title, and colors set on the [Portal Customization](/enterprise-app-store/portal-customization) page.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-4225-mobile1_v2.png" alt="Enterprise Portal login page and app details on a mobile device" />

:::info

Authentication method can be configured from the [store settings](/enterprise-app-store/portal-settings#store-authentication).

:::

:::warning

Please note that to login to the Enterprise Portal, you must enable cookies in your browser. Cookies help maintain your session and ensure secure access.

Refer to your browser's settings to enable cookies:

**Chrome**: Settings > Privacy and security > Cookies.
**Safari**: Preferences > Privacy.

:::

## Listing and Downloading App version

Once logged in, users will see the apps shared with them from the Enterprise App Store profiles. Each app is listed with its latest version and release date for the selected channel.

- Select **Beta** or **Live** to switch between channels.
- Use the search box to find an app by its name or version.
- Select **Version** or **Date** to sort the list, and use the sort direction button to switch between ascending and descending order.

Select an app to open its details. The details page shows the version, release date, description, file size, bundle ID or package name, signing certificate, release notes, and tags. Files can be downloaded with a single click: select **Install** on iOS or **Download** on Android.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-4225-newmobile_v2.png" alt="Enterprise Portal app details and Live app list on a mobile device" />

Select the back arrow to return to the app list, where the shared binaries for the Live or Beta channels can be viewed. Each channel will display different app versions based on what was uploaded to the Enterprise App Store profile in Appcircle.

:::info

With static login, Beta channel users have access to both Live and Beta applications, while Live users can only view Live versions. With SSO or LDAP login, each channel is checked on its own: users see Beta versions only if they are listed under Beta access, and Live versions if they are listed under Live access or Live access is not configured.

:::

:::info

Please note that to download and install an .IPA file, you must log in from an iOS device.

Similarly, .APK files must be downloaded and installed from an Android device. On a mobile device, the portal lists only the apps that are compatible with that device's platform.

:::

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-4225-mobile2_v2.png" alt="Enterprise Portal Beta app list on an Android device" />

### Language and Theme

Users can change the portal language and theme from the account menu. Select the account icon in the top right corner of the screen, then choose a language from **Language** and select **Light**, **Dark**, or **System** under **Theme**.

### Log Out

Users can log out by selecting the account icon in the top right corner of the screen and then selecting **Log out**. Select **Log out** again in the confirmation dialog to end the session. Opening the store again requires a new login.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-4225-newlogout_v2.png" alt="Enterprise Portal account menu with the Log out option" />
