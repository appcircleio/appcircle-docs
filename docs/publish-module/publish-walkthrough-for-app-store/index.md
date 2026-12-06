---
title: Publish Walkthrough for App Store
description: Learn how to use Publish module in Appcircle
slug: /publish-to-stores-module/publish-walkthrough-for-app-store
tags: [publish module, benefits, key features, walkthrough, app store connect, app store, release, metadata]
---



import Screenshot from '@site/src/components/Screenshot';
import ContentRef from '@site/src/components/ContentRef';
import NeedHelp from '@site/docs/\_need-help.mdx';

## Why Use the Publish to Stores Module: Features and Benefits

The Publish to Stores module in Appcircle is a powerful tool designed for managing the release process of mobile applications to various app stores, including the Apple App Store, Google Play, and Huawei AppGallery. This module streamlines the complex process of app release, enabling users to:

- **Centralized Release Management**: Monitor, manage, and audit releases from a single platform, making the release process more efficient and organized.
- **Automate Releases**: Automate the submission of applications to multiple stores, reducing the manual workload and minimizing the risk of errors.
- **Flexibility in Publishing**: Appcircle provides the flexibility to publish your applications to various platforms, including app stores and internal app distribution systems. This ensures that your application reaches the right audience through the most suitable channels.
- **Isolation from Complex Interactions**: Eliminate the need for direct interaction with individual app stores like the App Store, Google Play Console, and Huawei AppGallery. Appcircle acts as a central hub, isolating you from the complexities and variances of each store’s submission processes. 

By using the Publish to Stores module, you can ensure a smooth, reliable, and scalable release process for your mobile applications, enhancing the overall efficiency and effectiveness of your app release strategy. 

https://appcircle.io/publish-to-stores

## Getting Started

The Publish to Stores module in Appcircle is a versatile tool that simplifies the app release process. To make the most of this module, it's important to ensure that you meet all prerequisites and properly configure the necessary settings. The following sections outline the initial steps to start a release process using the Publish to Stores module.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-publishStart_v2.png' />

## Prerequisites for Using the Publish to Stores Module

Before you can start using the Publish to Stores module, there are several key prerequisites to address:

### Creating an App Store Connect API Key

The most important requirement before getting started is an Apple Developer account and an API key generated for that account. For detailed instructions on generating an App Store Connect API key, please refer to this section in our documentation as follows:

https://docs.appcircle.io/account/my-organization/security/credentials/adding-an-app-store-connect-api-key

:::caution App Store Connect Integration Permissions

Ensure that your developer accounts have the necessary permissions to publish apps, manage metadata, and access analytics. If you're part of a team, verify that you have the appropriate role within your developer account (Release Manager and above role).

Please visit the [**Apple App Store Connect Permission**](https://developer.apple.com/help/account/manage-your-team/roles/) documentation for more information.

:::

### Adding an App Store Connect API Key

For App Store Connect integration, go to **Organization** > **Security**. Under **Store credentials**, select **App Store Connect API Keys**, then fill in and save the information in the side panel.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-orgIntegration_v2.png' />


- **Issuer ID**: Identifies the issuer who created the authentication token. Your issuer ID from the API Keys page in App Store Connect, for example, `57246542-96fe-1a63-e053-0824d011072a`
- **Key ID**: The .p8 file ID value.
- **.p8 File**: Generated API key file.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-integrationModal_v2.png' />

:::caution For .p8 File

**You can download the file only once**. If the file is lost, you need to generate a new key.

:::

For more information about the generating App Store Connect API key and App Store Connect integration in Appcircle, please refer to the [documentation](/account/my-organization/security/credentials/adding-an-app-store-connect-api-key#login-to-app-store-connect).


### App Metadata and Binary Preperation

Before starting the release process, it's essential to prepare all necessary app metadata and binary files. This preparation ensures a smooth and efficient publishing experience.

:::info Binary

The binary file can be uploaded to the Publish to Stores module either manually, through the Build module, or through the Testing Distribution module. For more detailed instructions, please refer to the [**Upload Binary**](/publish-to-stores-module/publish-walkthrough-for-app-store#uploading-a-binary) section.

:::

- Gather all required metadata for your app for the targeted store(s), such as:

    - App name
    - Description
    - Keywords
    - App icons and screenshots
    - Privacy policy URL
    - Contact information

- Having this information prepared in advance will streamline the publishing process.


## Publish Setup Process

### Creating a Publish Profile

- Your Publish profile should be correctly set up within the Appcircle platform. This includes having a configured project with the necessary app builds (binary files) available for release. To set up a profile, click **Add new profile** at the top right.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-publishStartCreate_v2.png' />

:::tip Creating a Publish Profile

If you haven't create a Publish profile in Appcircle before, follow the detailed [**Creating a Publish profile guide**](/publish-to-stores-module/creating-publish-profiles) provided in the Appcircle documentation to ensure everything is ready for publishing.

:::

- There are two different ways to create a Publish Profile. One option is to create the profile manually, and the other is to retrieve an existing profile from App Store Connect. For detailed information please visit the [**Creating Publish Profile**](/publish-to-stores-module/creating-publish-profiles) documentation.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-profileCreateModal_v2.png' />

:::info Create from App Store Connect

To use this profile creation method, you must have an API key integration in place. Please refer to the detailed documentation for [**Create from App Store Connect**](/publish-to-stores-module/creating-publish-profiles#create-from-app-store-connect) and [**API integration**](/account/my-organization/security/credentials/adding-an-app-store-connect-api-key).

:::

### Selecting an App Store API Key

Once the required integrations are set up, you can access these platforms from your profile within the Publish to Stores module. To initiate a release process, you need to select the credentials for the related store in `Settings`. To open it, select `Settings` from the `...` menu next to the Publish profile name.

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-30_v2.png' />

- All available integrations will be shown in the `Settings` screen.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-publishSettingDetail_v2.png' />

### Updating App Store Connect Information

- Within the Publish to Stores module, you can update and review your app's information directly. This includes updating app name, subtitle, categories, and other store-related information such as privacy URLs, primary languages, etc. Please visit the [**App Store Connect Information**](/publish-to-stores-module/publish-information/app-information) documentation for detailed information.

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-19_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-appInfoDetails_v2.png' />

### Updating TestFlight Beta Information

- Within the Publish to Stores module, you can update and review your **TestFlight Beta Information** directly. This includes editing the description, feedback email, beta app review details, and other store-related information such as privacy URLs, etc.

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-34_v2.png' />  

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE6293-testFlightBetaDetails_v2.png' />  

### Customizing the Publish Flow

Publish flow is used to automate multiple tasks and introduce automation checkpoints for application publishing to stores. You can create and manage flows within the Publish to Stores module as outlined below:

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-17_v2.png' />

- **Update the Publish Flow**: Select `Manage publish flow` from the `...` menu next to the profile name and update the flow based on your needs.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-manageFlowDetails_v2.png' />

:::info 

You can back up your current Publish flow by clicking the `Download YAML` button at the bottom. You can also upload your Publish flow as a YAML file using the `Replace flow` button at the top right.

:::

- You can choose from predefined flows or create a custom flow based on your specific needs.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-dragDropFlow_v2.png' />


- **Configure Flow Steps**: Define each step of the flow, such as fetching app information, submitting to TestFlight, or updating metadata. Configure the settings for each step according to your requirements.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-configureStep_v2.png' />

- **Save**: Once the flow is configured, you can save it for use in the publish process.



### Publish Flow Sample

The Publish to Stores module is designed to cater to a wide range of needs, making it suitable for both enterprise-level companies and individual developers. Here is an example of a custom flow you might create:

#### Beta Testing and Release Flow

With the Appcircle Publish to Stores module, you can manage your entire release process from scratch without needing to access the developer interfaces of the app stores. Below is an example flow that demonstrates how to manage a release process including testing from start to finish. The steps are utilized in the following order:

- [**App Information from App Store**](/publish-integrations/ios-publish-integrations/app-information-app-store): This step compares the Release Candidate version with the latest versions in both the TestFlight and Production environments, giving you an idea of how the release process will begin.
- [**Get Approval via Email**](/publish-integrations/common-publish-integrations/get-approval-via-email): After the version comparison is completed, an approval email is sent to the Release Manager to decide whether or not to proceed with the release process. This email informs the Release Manager about the release that is set to go to Beta Test. If the Release Manager sees no issues, they can click the Approve link within the email to move the process forward.
- [**Send to TestFlight**](/publish-integrations/ios-publish-integrations/sent-to-testflight): With this step, the binary is uploaded to TestFlight.
- [**Get Approval from TestFlight**](/publish-integrations/ios-publish-integrations/approval-test-flight): This step is presented with a UI that includes test information for the app you sent to TestFlight for beta testing. Here, you can either send the binary to a selected test group immediately or obtain approval from testers to confirm that the binary is issue-free. If the step succeeds under the selected conditions, it will proceed accordingly.
- [**Metadata Approval**](/publish-integrations/common-publish-integrations/metadata-approval): This step sends an approval email to the Release Manager before updating the metadata on App Store Connect. The Release Manager can click the approval link in the email to proceed. If there are no issues, they can approve the metadata. If there is a problem, they can reject it with an appropriate rejection message.
- [**Update Metadata on App Store Connect**](/publish-integrations/ios-publish-integrations/update-metadata-on-app-store-connect): This step will assist you in updating metadata. It comes with a custom UI that displays previews of the metadata to be uploaded, allowing you to update metadata in the app stores for this new release. With support for localization and screenshots, you can manage metadata updates without the need for direct access the app store listing management interfaces.
- [**Get Approval via Email**](/publish-integrations/common-publish-integrations/get-approval-via-email): After receiving approval from TestFlight and uploading the metadata, you can send an approval email to the Release Manager to review the Beta Test and the updated metadata. If everything is in order, the Release Manager can approve the process, allowing the flow to continue and submit the version for release.
- [**Submit for Review on App Store**](/publish-integrations/ios-publish-integrations/add-for-review-on-app-store): After receiving the final approval from the Release Manager, the binary file and the updated metadata are sent to the final step of the release process: app review. This step directly submits the version for review in the store.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-betaReleaseFlow_v2.png' />


### Setting Up Notifications

- Keeping your team informed about the release progress is essential for a coordinated effort. The Publish to Stores module can be integrated with collaboration tools like [**Slack**](/account/my-organization/notifications/slack-notifications) or [**Microsoft Teams**](/account/my-organization/notifications/teams-notifications) for notifications. By setting up these integrations, you can automatically send notifications about key events in the release process—such as successful publishing or issues that need attention—ensuring that everyone stays in the loop and can act swiftly when needed. Please visit the related [**Notifications**](/account/my-organization/notifications) documentation for more detailed information.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE6293-notificationInteg_v2.png' />  

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-notiIntegDetail_v2.png' />

## Managing Releases

Effective release management is crucial for ensuring the success of your app updates. The Publish to Stores module provides you with the tools to monitor, control, and optimize the release process. You can track the status of your releases in real-time, manage approvals, and address any issues that arise during the process. Also, the Publish to Stores module offers customizable flows to provide more detailed management of the release process.

Additionally, the module allows you to roll back to previous versions if needed, ensuring that you have full control over your app's distribution. By leveraging these features, you can maintain a smooth and efficient release cycle, minimizing disruptions and maximizing the impact of your updates.

### Uploading a Binary

Easily upload your binary file to the Publish to Stores module **manually**, via the **Build** or **Testing Distribution** modules, or through **Appcircle CLI and API** to begin the release process.

#### Manual Binary Upload

You can upload your binary file directly to the Publish to Stores module using the manual upload option.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-manuelUpload1_v2.png' />

#### Uploading via Build Module

You can deploy your binary file to the Publish to Stores module from the Build module automatically. This method automates the binary publish process, ensuring that your binary is transferred directly from the Build pipeline to the Publish to Stores module, ready for release. It simplifies the flows and reduces the risk of manual errors.

:::info Uploading via Build Module

To upload a binary from the Build module, please refer to the [**Distribution Configuration**](/build/build-process-management/configurations#distribution-configuration) and [**Post-Build Operations**](/build/build-process-management#binary-actions) documents for step-by-step instructions.

:::

#### Uploading via Testing Distribution Module

You can send your binary file to the Publish to Stores module from the Testing Distribution module.

<Screenshot url="https://cdn.appcircle.io/docs/assets/BE-4163-main12_v2.png" />

:::info Uploading via Testing Distribution Module

To upload a binary from the Testing Distribution module, please refer to the [**Testing Distribution**](/testing-distribution/create-or-select-a-distribution-profile#send-your-application-to-publish) document for step-by-step instructions.

:::

#### Upload via Appcircle CLI & API

If you have your own CI environment, you can use the Appcircle API & CLI to upload binaries to the related publish Profile.

- **Other CI/CD Tools**: You can integrate the Publish to Stores module with continuous integration/continuous deployment (CI/CD) tools like Jenkins and GitHub Actions to automate your build and release pipeline. With the Appcircle [**API & CLI**](/appcircle-api-and-cli), you can seamlessly connect these tools, allowing for automated triggers that initiate a release as soon as a new build is ready. This integration ensures a consistent and efficient publish process, reducing manual intervention and the risk of errors. You can check out [**Appcircle Marketplace**](/marketplace) for more integrations.

To get more information, please refer to our [**API & CLI**](/appcircle-api-and-cli) documentation.

### Marking Binary as Release Candidate

- Designate the current build as the Release Candidate, signaling that it is ready for final testing and potential release. You can refer to the [**Marking as Release Candidate**](/publish-to-stores-module/publish-information/marking-release-candidates) document for detailed information.

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-31_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-32_v2.png' />

### Updating Metadata

- Within the Publish to Stores module, you can manage your app's metadata directly. This includes updating app descriptions, keywords, and other store-related information. Open the **...** menu next to the profile name and select **Metadata information**. Metadata belongs to the publish profile, so every binary of the profile uses the same metadata. Please visit the [**Metadata Information**](/publish-to-stores-module/publish-information/meta-data-information) documentation for more information.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-ios-profile-menu.png' alt='Metadata information option in the iOS publish profile menu' />

- Regularly review and update your app's metadata to ensure it is current and relevant, as outdated information can negatively impact your app's visibility and user experience.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-ios-panel.png' alt='iOS metadata information panel of a publish profile' />

- After updating your app's metadata, use the [**Metadata Approval**](/publish-integrations/common-publish-integrations/metadata-approval)
step to get approval before submitting the metadata to App Store Connect.

### Starting the Flow

- You can start the Publish flow manually with the play icon on the release candidate (RC) version row and follow it from the version row's **...** menu > **Publish details**, or you can run it to automate the entire publishing process. The flow will handle everything from submitting the binary to obtaining approvals and completing the release actions for the selected app stores.

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-22_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-publishLog.png' />

### Managing Release Status

After initiating a release, the Publish to Stores module provides tools to monitor and manage the process:

#### Release Dashboard

View the status of your releases in real-time, including pending approvals, successful submissions, and any errors that occur.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-monitorRelease_v2.png' />

#### Rollback Options

If needed, you can rollback to a previous version of your app or pause a release to address any issues. Appcircle provides [**Cancel Submission**](/publish-to-stores-module/publish-information/cancel-submission) and [**Reject Binary**](/publish-to-stores-module/publish-information/reject-binary) features. If a version faces an issue or the wrong binary was sent for release, you can reject the binary or cancel the current submission in Appcircle.

- You can cancel the submission on App Store Connect if the binary was sent for review.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-subCancel.png' />

#### Rejecting a Binary

- The binary can be rejected to be excluded from the publish process, and the rejection reason is displayed as a tag on binary

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-26_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-rejectionMessage_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-rejectionTag_v2.png' />


### Auditing Releases

The Publish to Stores module provides comprehensive auditing and reporting features that give you full visibility into your release process.

- **Activity Log**: The Activity Log keeps a detailed record of every action taken during the release process, including who performed each action and when it occurred. This log is invaluable for tracking changes, identifying issues, and ensuring accountability within your team.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-logActivity_v2.png' />


## Publish to Stores module Troubleshooting

When using the Publish to Stores module, it's essential to know how to troubleshoot potential issues that may arise during the release process. Whether you're dealing with failed submissions, integration errors, or flow execution problems, having a clear understanding of common issues and their solutions can save you time and ensure a smooth release. 

### Common Issues and Solutions

While the Publish to Stores module is designed for reliability, you may occasionally encounter issues due to various reasons. Here are some common problems and their solutions:

- **Failed Submissions**: Submissions can fail for various reasons. One common issue is a conflicting version number—if the version you're trying to submit already exists on the store, you'll need to increment the version number. Another issue could be an invalid binary, which might occur if the app doesn’t meet store requirements, have technical issues or if there are missing assets. Always check the error logs for specific details, correct any issues, and attempt the submission again.

- **Integration Errors**: Integration errors often stem from misconfigured store connections. If the API connection fails, it could be due to incorrect credentials or an expired API token. Additionally, ensure that the account you are using has the necessary permissions to perform actions like submitting apps or updating metadata. Double-check all API keys, tokens, and permissions to resolve these issues.

- **Flow Execution Problems**: If a flow doesn't execute as expected, it might be due to incorrect configuration settings. Review each step of the flow to ensure everything is set up correctly, such as conditions, triggers, and action sequences. If the problem persists, try testing the flow in a staging environment to isolate the issue before rerunning it in production.

### Frequently Asked Questions About the Publish to Stores module

#### How do I update my app's metadata?

To update your app's metadata, navigate to the Publish to Stores module, select the relevant profile, open the **...** menu next to the profile name, and select **Metadata information**. Metadata belongs to the publish profile, so every binary of the profile uses the same metadata. You can now update the metadata fields such as the description, keywords, and screenshots. After saving your changes, submit the updated metadata for review if required.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-ios-profile-menu.png' alt='Metadata information option in the iOS publish profile menu' />
<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-10057-ios-panel.png' alt='iOS metadata information panel of a publish profile' />

#### How do I send my app's metadata for review before publishing?
If you would like to get email-based approval before publishing your app's metadata, you can add the [**Metadata
Approval**](/publish-integrations/common-publish-integrations/metadata-approval) step in your workflow. When this step runs in your workflow, Appcircle sends a unique approval email to the recipients defined in the step inputs where thet can view
the metadata details, approve or reject metadata, and provide
feedback in case of rejection.

#### Is it possible to automate notifications for team members during the release process?

Yes, it is possible. The Publish to Stores module allows you to set up automated notifications for your team members at various stages of the release process. You can configure notifications to be sent via email or integrate with collaboration tools like Slack or Microsoft Teams, ensuring that everyone involved is kept up to date on the release status.

For more information, please refer to the [**Notifications**](/account/my-organization/notifications) document.

#### Can I track the progress of the app release in real-time?

Yes, the Publish to Stores module provides real-time tracking of the app release process. You can monitor each step of the flow, view the status of your submission, and receive notifications about any changes or issues. This feature allows you to stay informed and take action immediately if necessary.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-monitorRelease_v2.png' />

#### What happens if a release is rejected by Apple?

If your binary is rejected by Apple in App Store Connect, the status on Appcircle will change to **Rejected**. You can view the binary's status directly from Appcircle without the need to visit App Store Connect. However, the rejection reasons are not shared with external parties through the App Store Connect APIs. To find out the specific reason for the rejection, you can view them on App Store Connect.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE4255-monitorRelease_v2.png' />

#### Can I use the Publish to Stores module with other CI tools?

Yes, you can use other CI tools to upload a binary to the Publish to Stores module. By utilizing Appcircle [**API & CLI**](/appcircle-api-and-cli) within your chosen CI tool, you can directly send the binary to the relevant profile and manage the Publish process. 

Additionally, you can check our existing integrations in the [**Appcircle Marketplace**](/marketplace) documentation for integration alternatives for the **Appcircle API and CLI**.

#### Can I manage the team members roles for Publish to Stores module?

Appcircle provides users with a comprehensive role management system. This system allows you to assign specific permissions to all organization members on an organization-wide basis. 

For more information, please refer to the [**Role Management**](/account/my-organization/profile-and-team/role-management) document.

#### Can I manage multiple app store accounts within the Publish to Stores module?

Yes, the Publish to Stores module allows you to manage multiple app store accounts within a single interface. You can set up and integrate different accounts, such as Apple App Store, Google Play, and Huawei AppGallery, and then select the appropriate account during the release process. This flexibility ensures that you can handle releases across multiple platforms efficiently.

#### How do I create a custom flow in the Publish to Stores module?

To create a custom flow, open your publish profile in the Publish to Stores module and select **Manage publish flow** from the **...** menu next to the profile name. From there, you can choose and arrange the steps needed for your release process, configure each step according to your requirements, and save the flow for future use. Custom flow allows you to tailor the release process to fit your specific needs.

<Screenshot url='https://cdn.appcircle.io/docs/assets/7140-17_v2.png' />

#### Why can't I edit the Publish Flow?

The Publish to Stores module is an **enterprise-level** solution, so only users with an **Appcircle Enterprise Licence** have access to all of its features. Users with other licences have limited access to the module. To get more information for Enterprise Licence please [**contact us**](https://appcircle.io/contact) directly.

#### How can I roll back to a previous version if needed?

If you need to roll back to a previous version, you can do so by selecting the desired version from your release history within the Publish to Stores module. This process involves re-uploading the previous binary and metadata, then executing a flow to re-release that version. Rolling back ensures that you can quickly address any issues with the current release without significant downtime.

### Further Support and Resources

If you need additional help with the Publish to Stores module, the following resources are available:

<NeedHelp />

- **Technical Documentation**: Refer to the Appcircle user documentation for detailed guides and troubleshooting tips for the Publish to Stores module.

- **Commercial Details**: The Publish to Stores module is an **enterprise-level** solution; therefore, for commercial details, please [**contact us**](https://appcircle.io/contact) directly.

