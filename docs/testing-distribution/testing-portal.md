---
title: Testing Portal
description: Learn how testers sign in to the Testing Portal, find the app versions shared with them, and install them on iOS and Android devices.
tags: [appcircle, testing, portal, distribution]
sidebar_position: 4
---

import Screenshot from '@site/src/components/Screenshot';

# Testing Portal

The Testing Portal is a separate distribution page where testers find the app versions that you share with them and install them on their devices.

Testers open the portal from the link they receive and see all the versions shared with them. On a phone or tablet, the portal detects the device and lists only the versions for its operating system: iOS versions on an iPhone or iPad, and Android versions on an Android device. iOS and Android apps are installed through the install flow of each operating system.

## Login

When a build is shared with testers, each tester receives an email with a link to the Testing Portal and details such as the version number and release notes. When a tester selects the link, the Testing Portal opens.

The [authentication method](/testing-distribution/create-or-select-a-distribution-profile#authentication) of the testing distribution profile decides how testers sign in. The portal opens directly, or it asks testers to sign in with:

- A username and password that you give them (Static).
- Their company account (SSO).
- Their directory account (LDAP).

:::info

The accounts used in the Testing Portal are completely independent from Appcircle accounts and are used only to download shared apps.

:::

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-10268-testing-portal-signin.png" alt="Testing Portal sign-in page with username and password fields" />

:::info

Please note that the log out option is available only if an active authentication method is present in your testing distribution profile.

:::

:::warning

Please note that to log in to the Testing Portal, you must enable cookies in your browser. Cookies help maintain your session and ensure secure access.

Refer to your browser's settings to enable cookies:

- **Chrome**: Settings > Privacy and security.
- **Safari on iPhone or iPad**: Settings > Apps > Safari, then turn off **Block All Cookies**.

:::

## Listing and Downloading Binary

Once logged in, testers see the list of app versions shared with them. Each row shows the version number, the build number in parentheses, and the date the version was shared. A version opened from a [distribution link](/testing-distribution/create-or-select-a-distribution-profile#distribution-link) is marked **Shared via link**.

Select a row to see the details of that version:

- **File size**: The download size of the app.
- **Bundle ID** or **Package name**: The identifier of the iOS or Android app.
- **Certificate type**: How the app is signed. For more information on certificate types, please visit the [Signing Identities](/signing-identities) section.
- **Release notes**: What changed in this version. Select **Read more** to see the full notes.
- **Tags**: Labels such as the branch that the version was built from.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-10268-testing-portal-versions.png" alt="Testing Portal version list with the details of a selected version" />

### Installing an App Version

To install a version, testers select **Install** next to it.

- **iOS**: Testers confirm the install prompt that iOS shows. The app icon on the Home Screen shows the install progress.
- **Android**: When the download finishes, testers tap the notification and select **Install**.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-10268-testing-portal-install-ios.png" alt="Installing an iOS version from the Testing Portal" />

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-10268-testing-portal-install-android.png" alt="Installing an Android version from the Testing Portal" />

:::caution

For installing Android apps, testers may need to grant the web browser the "install apps from unknown sources" permission so that the apps downloaded from the portal can be installed.

iOS versions signed with an Ad Hoc or Development provisioning profile install only on registered devices. To collect the device information of your testers, see [Invited Users](/signing-identities/apple-devices#invited-users).

:::

If your app version has an enterprise-type certificate, the Testing Portal shows an **Installation guide** before the download starts. iOS does not open an enterprise app until the tester trusts its developer, so the guide lists the steps to follow after the install. Testers select **Proceed** to start the download.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-10268-testing-portal-enterprise.png" alt="Installation guide for an enterprise iOS version" />

When the signing certificate of a version (its provisioning profile or keystore) expires, the version is marked **Expired** and has no **Install** button. A version marked **Expires soon** has two weeks or less left and can still be installed until then.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-10268-testing-portal-expired.png" alt="An expired version in the Testing Portal" />

:::tip

The Testing Portal supports English, German, French, and Turkish.

By default, the portal uses the language of the device or the browser if it is supported. If the detected language is not supported, the default language is English.

Testers can change the language from the [account sheet](#profile-information).

:::

## Search Binary

The search bar can be used to filter the app version list by **app versions** and **release notes**.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-10268-testing-portal-find.png" alt="Search, sort, and branch filter in the Testing Portal" />

### Search By Branch

The Testing Portal provides a dropdown menu, **All Branches**, that contains the source branches of the listed binaries. Testers can select a branch to list only the versions built from it.

:::tip
If the branch filter is not visible, it may be because the binary was uploaded manually to the Testing Distribution module instead of being sent via the Build module.
:::

### Sort Binaries by Version & Date

The listed binaries on the Testing Portal can be sorted by version or by the date they were shared. This can be toggled using the **Version** and **Date** buttons above the binary list.

## Navigating Between Shared App Profiles

Users can view the app versions shared from other testing distribution profiles by selecting the menu icon in the top left corner.

The **Shared profiles** panel lists the other testing distribution profiles that have a shared app version associated with the user's email address. A check mark shows the profile that the user is viewing. Selecting a profile switches to it.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-10268-testing-portal-profiles.png" alt="Shared profiles panel in the Testing Portal" />

:::info

The menu icon appears only after the user signs in. The account icon is always shown. If a profile opens the portal directly, without an authentication method, the account menu has only the language, theme and profile settings, and no **Log out**.

:::

:::caution
**Re-authentication Rules:**
- When switching between profiles that use different authentication methods (e.g., STATIC to SSO), users must log in again to access the new profile.
- If both the current and target profiles use SSO or LDAP, no re-authentication is needed when switching.
- If both profiles use STATIC authentication, re-authentication is required.
:::

For more information about authentication methods, please refer to the [Using Authentication for Distribution](/testing-distribution/create-or-select-a-distribution-profile#authentication) section.

:::info
**Profile Visibility:**
- If distribution link access is enabled for a profile, it will be visible and accessible from other profiles within the same organization in the testing portal, regardless of whether it has been shared via email.
- The visibility is based on the profile the user is currently logged into, and is not influenced by the type of authentication used.
- If a user gains access to the Testing Portal through a shared distribution link, they will not be able to navigate to profiles with distribution link access disabled unless those profiles have been shared with their email.
:::

For more information about using distribution links, please visit the [using distribution link](/testing-distribution/create-or-select-a-distribution-profile#distribution-link) documentation.

## Profile Information

When the user icon in the top right corner is selected, the **Account** sheet opens. It shows the following information and settings:

- **Login method**: The authentication method of the testing distribution profile. For example, a profile with the static authentication method shows **Static**.
- **Publisher** and **Contact**: The publisher name and the contact email of the profile. If the publisher name is empty, the organization name is shown. The contact email is shown only if it is set.
- **Language**: The portal language. **Default** follows the device or browser language.
- **Theme**: The light or dark look of the portal. **System** follows the device appearance.
- **Terms**, **Privacy policy**, and **Help**: Links for the testers.
- **Log out**: Signs the user out of the portal.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-10268-testing-portal-account.png" alt="Account sheet in the Testing Portal" />

The publisher name, the contact email, and the Terms and Privacy URLs can be updated from the **Testing Portal** tab within the [profile settings](/testing-distribution/create-or-select-a-distribution-profile#config). You can find out more about the login methods in the [using authentication for distribution](/testing-distribution/create-or-select-a-distribution-profile#authentication) section.

:::info
Please note that the Privacy and Terms URLs are optional. If they have not been configured within the **Testing Portal** tab of your profile settings, they will not be visible in the Testing Portal.
:::

## Testing Portal Guide for Testers

The Testing Portal Guide for Testers explains step by step how testers open the portal, sign in, install a version, register an iOS device, and solve common problems. It is a standalone page for testers, and you can send its link to your testers.

- [Testing Portal Guide for iOS Testers](/static/testing-portal-guide?platform=ios)
- [Testing Portal Guide for Android Testers](/static/testing-portal-guide?platform=android)