---
title: App Release Information
description: Configure how an iOS update is released on the App Store, and follow, stop, resume or complete its phased release from Appcircle.
slug: /publish-to-stores-module/publish-information/app-release-information
tags: [metadata, app distribution, appcircle dashboard, publish, app store]
sidebar_position: 12
---

import Screenshot from '@site/src/components/Screenshot';
import ContentRef from '@site/src/components/ContentRef';


# App Release Information

The App Release Information section allows you to configure how your application update will be released on the App Store after approval. You can define the release strategy, schedule automatic or manual publishing, and optionally enable phased rollout to gradually distribute updates to users over a 7-day period. These settings help teams manage release timing, reduce deployment risks, and control update availability for App Store users.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8751-1_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8751-2_v2.png' />

- **App Store Version Release**: Choose how you want to release your app on the App Store. To make your app available on the App Store, you can automatically release it after it’s been approved by App Review. You can also manually release it on the App Store at a later date.
    - Manually release this version
    - Automatically release this version
    - Automatically release this version after App Review, no earlier than a specified date and time

- **Phased Release for App Store Automatic Updates**: Opt in to gradually release updates over a 7-day period to users. Phased release for automatic updates lets you gradually release this update over a 7-day period to users who have turned on automatic updates from the App Store. Keep in mind that this version will still be available to all users as a manual update from the App Store. You can pause the phased release for up to 30 days or release this update to all users at any time. After the phased release starts, you can follow and manage it from the [phased release timeline](#phased-release-timeline).

## Phased Release Timeline

When a phased release has started for a binary in App Store Connect, the **App Release Information** sheet of that binary shows the rollout instead of the release settings. From this sheet, you can follow the 7-day rollout and stop, resume, or release it to all users without opening App Store Connect.

To open the timeline, open the actions menu (**⋯**) of the binary in your iOS publish profile and select **App Release Information**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/FE-2869-timeline.png' alt='Phased release timeline in the App Release Information sheet of an iOS binary' />

The sheet shows the binary with its version, build number, bundle ID, and App Store status, and the **Phased release timeline** below it. The timeline lists the seven days of the rollout with the share of automatic-update users that receive the update on each day:

| Day | Users |
| --- | ----- |
| 1   | 1%    |
| 2   | 2%    |
| 3   | 5%    |
| 4   | 10%   |
| 5   | 20%   |
| 6   | 50%   |
| 7   | 100%  |

Each day shows one of these states:

- **Completed**: The day has passed. The row shows when the day was released.
- **Live**: The current day of an active rollout. The row shows when the day started.
- **Stopped**: The current day of a stopped rollout. The row shows the date of the current day.
- **Upcoming**: A day that has not started yet. The row shows when the day is scheduled. While the rollout is stopped, these dates move forward by the time the rollout stays stopped.

Dates are shown in the time zone of your browser.

:::info Current State From App Store Connect

Appcircle does not store the phased release state. It reads the current state from App Store Connect each time you open the sheet and after each action. If the rollout was changed in App Store Connect while the sheet was open, close and open the sheet again to see the latest state.

The timeline is shown only after the phased release has started. Before that, or when phased release is not selected for the version, the sheet shows the release settings described above.

:::

### Stop the Rollout

Stop the rollout when you find an issue in the update and do not want more users to receive it automatically.

1. Select **Stop rollout** under the timeline.
2. Review the dialog and select **Stop rollout** to confirm.

<Screenshot url='https://cdn.appcircle.io/docs/assets/FE-2869-stopDialog.png' alt='Stop phased release confirmation dialog' />

The current day changes to **Stopped**, and the button under the timeline changes to **Resume rollout**.

:::caution Stopping Does Not Roll Back the Update

Stopping the rollout only freezes the share of users that receive the update automatically. Users who already updated keep the new version, and all users can still update manually from the App Store.

A rollout can stay stopped for up to 30 days in total. After that, App Store Connect resumes it automatically.

:::

### Resume the Rollout

To continue a stopped rollout, select **Resume rollout**. The rollout continues from the current day right away, without a confirmation dialog.

### Release to All Users

To end the rollout early and make the update available to all automatic-update users at once:

1. Select **Release to all** under the timeline.
2. Review the dialog and select **Release to all** to confirm.

<Screenshot url='https://cdn.appcircle.io/docs/assets/FE-2869-releaseToAllDialog.png' alt='Release to all users confirmation dialog' />

All days of the timeline change to **Completed**, and the **Stop rollout** and **Release to all** buttons are disabled.

:::danger Release to All Cannot Be Undone

After you release the update to all users, you cannot stop the rollout or go back to the phased release.

:::

### Requirements

- **Appcircle permission**: To see the timeline, your role needs the **View App Release Information** permission. To stop, resume, or release the rollout, it also needs the **Update App Release Information** permission. Without it, the timeline is shown, but the buttons are hidden. For details, see [Role Management](/account/my-organization/profile-and-team/role-management).
- **App Store Connect role**: The App Store Connect API key of the publish profile must have the **Account Holder**, **Admin**, or **App Manager** role. If the key does not have one of these roles, App Store Connect refuses the change. Appcircle shows the error message and disables the buttons until you open the sheet again.

<ContentRef url="/account/my-organization/security/credentials/adding-an-app-store-connect-api-key">Adding an App Store Connect API Key</ContentRef>

If the rollout state changed in App Store Connect after you opened the sheet, the action is refused. Appcircle shows the error message and reads the current state again.
