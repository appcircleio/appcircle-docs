---
title: Marking Release Candidates
description: Learn how to mark a version as a release candidate in Appcircle and how pre-submission checks validate it against App Store Connect and Google Play Console.
slug: /publish-to-stores-module/publish-information/marking-release-candidates
tags: [publish information, release candidate, mark as rc, app store connect, google play console]
sidebar_position: 9
---

import Screenshot from '@site/src/components/Screenshot';
import ContentRef from '@site/src/components/ContentRef';

## Mark Version as Release Candidate

Appcircle allows you to mark your app version as RC and designate any version as a **Release Candidate**. Open the **...** menu on the desired version row and select **Mark as RC**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-31_v2.png' alt="Mark as RC option in the version actions menu" />

When you select **Mark as RC**, Appcircle first runs the [pre-submission checks](#pre-submission-checks) on the version. Review the results and select **Mark as RC** in the **Pre-submission Checks** panel to complete the action.

:::caution
In order to execute a flow, it must be marked as a Release Candidate (RC). If it is not marked as RC, it cannot be executed.
:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/be-3103-norc_v2.png' alt="Publish flow notice that the version must be marked as RC" />

The chosen version will be visibly distinguished, allowing users to easily identify it as a `Release Candidate`.

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-32_v2.png' alt="Release Candidate label on the version row" />

:::tip

If you configure an app version with `Auto Publish=On` in its build configurations within the build module before distribution to the Publish profile, Appcircle will automatically mark the app version as a `Release Candidate` and execute the Publish Flow operation directly.

Please note that this is valid for auto-published app versions. Any app version that was uploaded manually via UI or API can not be marked as `Release Candidate` automatically.

:::

## Pre-submission Checks

App Store Connect and Google Play Console reject binaries that do not meet their rules, for example a build number that was already used or a binary signed for the wrong distribution type. Without a check, these problems show up only when the publish flow reaches the store upload step.

Pre-submission checks find these problems earlier. Each time you select **Mark as RC**, Appcircle checks the binary and the app's current state in the connected store, and lists the results in the **Pre-submission Checks** panel. This way, you can fix a problem before you run the flow, instead of losing time on a flow that the store rejects.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10084-ios-checks.png' alt="Pre-submission Checks panel with passed and failed checks for an iOS version" />

The checks run on the connected store of the publish profile:

- **iOS publish profiles** are checked against App Store Connect rules. See [iOS checks](#ios-checks).
- **Android publish profiles** are checked against Google Play Console rules. See [Android checks](#android-checks).

:::info
Pre-submission checks are in beta. The checks use the store credentials of the publish profile. For details, see [Store Credentials](/publish-to-stores-module/publish-settings#store-credentials).
:::

### Check Results

The panel groups the results into **Binary checks**, which Appcircle reads from the binary itself, and store checks (**App Store Connect checks** or **Google Play Console checks**), which compare the version with the app's current state in the store. The summary next to the version name shows how many checks passed, failed, or returned a warning.

Each check returns one of the following results:

| Result  | Meaning                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------- |
| Passed  | The version meets the rule.                                                                                |
| Failed  | The store will reject the version. Fix the issue before you start the publish flow.                        |
| Warning | The store may reject the version, or the check could not be completed. Review the issue before you go on.  |
| Info    | The result is for information only and does not affect the publish.                                        |

Every failed check and warning shows a **How to fix** section that explains what to change. Most fixes require a new build, so fix the issue in your project, build the app again, and upload the new binary to the publish profile.

Binaries uploaded before pre-submission checks were available may not include all the information some checks need, so those checks may not run and do not appear in the results.

### Marking a Version With Failed Checks

The checks do not stop you from marking a version as RC. If a check fails, you can still mark the version, for example when you plan to replace the binary later.

When at least one check fails and you select **Mark as RC** in the panel, Appcircle asks you to confirm and lists the failed checks:

- If the publish profile has no release candidate yet, the **Pre-submission Checks Failed** window opens.
- If another version is already the release candidate, the **Change release candidate?** window opens. It also shows which version will replace the current release candidate and warns that any ongoing publish process will be stopped.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10084-ios-rc-change-dialog.png' alt="Change release candidate window that lists the failed checks" />

In the window, select one of the following:

- **Mark as RC** to mark the version as RC with the failed checks.
- **View details** to go back to the check results.
- **Cancel** to close the window without marking the version.

Checks that return only a warning do not open this window.

A release candidate with a failed check or a warning shows a **Checks failed** or **Checks warning** label next to the **Release Candidate** label in the version list.

The [Publish Activity Log](/publish-to-stores-module/publish-activity-log) records these actions as **Marked as RC (Checks Failed)** or **Marked as RC (Checks Warning)**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10084-ios-rc-badge.png' alt="Checks failed label next to the Release Candidate label" />

Select the label to open the latest check results. Select **Re-run checks** to run the checks again, for example after you change the store credentials or update the app in the store.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10084-ios-rerun.png' alt="Re-run checks button in the Pre-submission Checks panel" />

:::info
If the store does not respond, the store checks cannot be completed and the panel shows a message instead. On iOS, the message is "Apple checks could not be performed". On Android, it asks you to check the Google Play service account connection. A store that does not respond does not stop you from marking the version as RC.
:::

## iOS Checks

iOS publish profiles are checked against App Store Connect rules. The binary checks read the IPA file, its `Info.plist`, and its provisioning profile. The App Store Connect checks use the App Store Connect API key of the publish profile and do not upload the binary.

### iOS Binary Checks

| Check                    | What it verifies                                                                                                                                                                | Result when not met                         | How to fix                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Version format           | The version (`CFBundleShortVersionString`) and the build number (`CFBundleVersion`) use up to three period-separated numbers, such as `1.2.3`, with no letters or suffixes.     | Failed                                      | Change the version or the build number to the numeric format and build again.                                 |
| Signed for App Store     | The app and its extensions are signed with an App Store distribution provisioning profile and a distribution certificate. Ad Hoc, Development, and Enterprise profiles fail.    | Failed                                      | Sign the app and every extension with an App Store distribution profile, or [re-sign the binary](/publish-to-stores-module/publish-information/resign-binary). |
| Signing expiry           | The provisioning profile and the signing certificate have not expired.                                                                                                          | Failed                                      | Renew the expired profile or certificate and sign the binary again.                                           |
| Current SDK              | The app is built with the iOS SDK and Xcode version that App Store Connect currently requires.                                                                                  | Failed (Warning if the version cannot be read) | Build the app with the required Xcode version.                                                                |
| Build number             | The build number is higher than the highest build already uploaded for this version in App Store Connect, including expired and processing builds.                             | Failed                                      | Raise the build number (`CFBundleVersion`) above the number in the message and build again.                   |
| Bundle ID mismatch       | The bundle ID of each app extension starts with the bundle ID of the main app.                                                                                                  | Failed                                      | Change the extension bundle IDs so they start with the main app's bundle ID.                                  |
| Extension version        | The version and build number of each app extension match the main app.                                                                                                          | Warning                                     | Set the same version and build number on the main app and all extensions.                                     |

### App Store Connect Checks

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10084-ios-store-checks.png' alt="App Store Connect checks in the Pre-submission Checks panel" />

| Check                    | What it verifies                                                                                                                                         | Result when not met | How to fix                                                                                                         |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| App Store Connect access | The App Store Connect API key is valid and has the required access.                                                                                      | Failed              | Check that the API key is not revoked, has the required role, and that the agreements in App Store Connect are accepted. |
| App record               | An app record exists in App Store Connect for the bundle ID of the binary.                                                                               | Failed              | Create the app in App Store Connect, or check that the bundle ID matches the existing app.                         |
| Version train            | The version is higher than the latest approved version, or matches a version that can still be edited in App Store Connect.                              | Failed              | Raise the version number above the latest approved version and build again.                                        |
| Release notes            | The release notes (What's New) are within the App Store Connect limit of 4,000 characters.                                                               | Failed              | Shorten the release notes in the [metadata of the publish profile](/publish-to-stores-module/publish-information/meta-data-information). |

If the version is already waiting for review or in review, the version train check fails when the publish flow contains a submit for review step, and returns a warning when the flow only sends the binary to TestFlight.

When the publish profile increases the version or the build number automatically during the publish, the version train and build number checks use the values that the publish will set, not the values in the binary.

## Android Checks

Android publish profiles are checked against Google Play Console rules. The binary checks read the APK or AAB file. The Google Play Console checks use the Google Play service account of the publish profile.

:::info
Appcircle does not upload the binary to Google Play Console for the checks. Some rules can only be checked by Google Play during an upload, so Google Play Console still runs its own checks when the publish flow sends the binary.
:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10084-android-checks.png' alt="Pre-submission Checks panel with warnings and a failed check for an Android version" />

### Android Binary Checks

| Check               | What it verifies                                                                                                                                       | Result when not met                                  | How to fix                                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Target SDK          | The `targetSdkVersion` meets the current Google Play requirement for the app's form factor, such as phone, Wear OS, or Android TV.                       | Warning                                              | Set `targetSdkVersion` to the required API level and build again. If Google granted your app an extension in Play Console, you can continue.                                     |
| versionCode limit   | The `versionCode` is a positive number that does not exceed 2,100,000,000, the highest value Google Play accepts.                                       | Failed                                               | Set a `versionCode` within the limit and build again.                                                                                                                            |
| Debuggable          | The binary is not marked as debuggable (`android:debuggable` is not `true`).                                                                            | Failed                                               | Build the app with a release build type.                                                                                                                                         |
| Signature scheme    | An APK is signed with APK Signature Scheme v2 or later, which Google Play requires for apps that target Android 11 (API level 30) or higher.             | Failed                                               | Enable **V2 Sign** in the **Android Sign** step, or enable v2 signing in your project. See [Android 11+ Signing for Google Play](/build/platform-build-guides/building-android-applications/android-signing-for-google-play). |
| 64-bit native code  | Every 32-bit native library has a matching 64-bit version, for example `arm64-v8a` next to `armeabi-v7a`. Apps without native code pass.                | Failed                                               | Add the 64-bit native libraries to the build.                                                                                                                                    |
| 16 KB page size     | Native libraries support 16 KB memory page sizes, which Google Play requires for apps that target Android 15 (API level 35) or higher.                  | Warning                                              | Build the native libraries with a recent Android NDK (r28 or later) so that they are aligned to 16 KB.                                                                           |
| Size                | The binary is within the Google Play size limits: 100 MB for an APK, and 200 MB for the base module of an AAB.                                         | Failed for an APK, Warning for an AAB                | Reduce the app size, for example by removing unused resources or by moving large content to feature modules.                                                                     |
| Package name        | The package name of the binary matches the app selected in the publish profile.                                                                         | Failed                                               | Upload a binary built for the app of the publish profile, or select the correct app in the profile.                                                                              |
| Policy declarations | The binary does not request permissions that need a policy declaration in Play Console.                                                                 | Warning                                              | Complete the required declarations in Play Console before you publish.                                                                                                           |

### Google Play Console Checks

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10084-android-store-checks.png' alt="Google Play Console checks in the Pre-submission Checks panel" />

| Check                    | What it verifies                                                                                                                                                                     | Result when not met | How to fix                                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Play Console access      | The Google Play service account can access the app in Play Console.                                                                                                                  | Failed              | Check the service account permissions for the app in Play Console.                                                 |
| versionCode availability | The `versionCode` is higher than the highest `versionCode` used on Google Play, across all tracks and uploaded binaries. Google Play never accepts a `versionCode` twice.             | Failed              | Raise the `versionCode` above the number in the message and build again. A `versionCode` cannot be reused, even after a release is removed. |
| Upgrade path             | The `versionCode` is higher than every completed or in-progress release on the target track, so existing users can update to the new version.                                       | Failed              | Raise the `versionCode` above the releases on the target track and build again.                                    |
| Bundle format            | The binary format is accepted for the app. New apps on Google Play must be published as an Android App Bundle (AAB), so an APK fails when the app has no release on any track yet.   | Failed              | Build and upload an AAB.                                                                                           |
| Signing key              | The binary is signed with the same certificate as the last successful upload of the app. This check runs after the first successful publish.                                          | Failed              | Sign the binary with the upload key registered in Play Console.                                                    |
