---
title: Get Approval via Email
description: Learn how to Get Approval via Email in Publish
tags: [publish, email publish, approve]
sidebar_position: 1
---

import Screenshot from '@site/src/components/Screenshot';
import NoRunnerUsage from '@site/docs/\_publish-steps-runner-no-usage-info.mdx';

# Get Approval via Email

<Screenshot url='https://cdn.appcircle.io/docs/assets/common-publish-worflow-email-approval-overview_v2.png'/>

The **Get Approval via Email** step allows you to get approval from the email addresses entered as input in the step before moving on to the next steps in Publish.

Based on your business requirements, you can designate certain email addresses to require approval, specify others as optional approvers, or set a minimum number of approvals needed from the provided email addresses.

If some optional users reject the request but there is still a chance to achieve the minimum approval count, the step will remain in `Waiting` status, awaiting responses from other users. For instance, if you set the minimum approval count to 3, and out of 10 users, only one is required, the step can still succeed. Even if 7 optional users reject, approval can still be obtained from the remaining 3 users. However, if 8 optional users reject, the step will fail, as it will no longer be possible to meet the minimum requirement of 3 approvals.

<NoRunnerUsage />

<Screenshot url='https://cdn.appcircle.io/docs/assets/common-publishflow-components-approval-email-1_v2.png'/>

:::info

Once a user makes a decision, it cannot be changed unless the step is restarted, even if the user sees the "Thank you" page. The step must be restarted to allow the user to make a new decision.

Upon restarting or initiating the step, it resets all answers to `Waiting`. Users must then provide their answers again and will receive new approval emails.

:::

:::info Default Timeout Period

Once the **Get Approval via Email** step begins, it waits for 10 days for the required condition to be met—whether positive or negative. At the end of the 10 days, the flow status is updated from `Waiting` to `Timeout`.

:::

:::tip Get Approval via Email

The Get Approval via Email step can be used for different purposes. Since this step takes two different parameters, one Required and one Optional, the usage varies. 

For example, imagine you need approval from at least two people to keep the flow going in your company or team. Additionally, let's assume that two more people can act as backups for the necessary approvers. We have four people in total: two necessary and two optional. If you set the minimum approval count to three, one of the optional approvers must approve alongside the two necessary approvers. Once the necessary approvers have given their approval, it will be sufficient for one of the optional approvers to approve. The publish flow will continue as the majority is provided.

:::

### Email Template

With the Email Approval step provided by the Appcircle Publish module, release processes are managed in a structured and controlled way. The email includes all key information, such as binary details, release notes, and other relevant data, so users can review the release context without needing to search within the Appcircle interface.

To proceed with the approval, users can click the link in the email, which opens the binary details window in Appcircle. From this view, they can examine version information, build details, and commit history before making a decision by selecting **Approve** or **Reject**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE6891-ss2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE6891-ss1_v2.png' />

:::info Rejection
Users who decide to reject the binary, must provide an explanation. This explanation message will be displayed on the Publish Flow window under the desicion of that user.
:::

### Approver Requirements

The approve and reject links in the approval email open a page in the Appcircle dashboard. Appcircle checks the identity of the person who opens the link, so only the intended approver can give an answer. The approver must meet all of the requirements below:

- **An Appcircle account:** An email address with no Appcircle account cannot approve or reject. Add the person to your organization before you add their email address to the step.
- **Login:** If the approver is not logged in, Appcircle opens the login screen first and then returns to the approval panel.
- **The same email address:** The email address of the logged-in account must be the same as the email address that received the approval email. Letter case is ignored. If another account is logged in, the approval panel shows an error and does not accept an answer.
- **Organization membership:** The approver must be a member of the organization that owns the Publish profile. If the Publish profile is in a sub-organization, a role inherited from the parent organization is also valid.
- **Role:** The approver must have at least the **Viewer** role in the Publish module of the profile's platform (**Publish iOS** or **Publish Android**). The **Owner**, **Manager**, **Operator**, **Ext. Operator** and **Viewer** roles can all approve and reject. A custom role can approve and reject if it has the **Get iOS publish app version** or **Get Android publish app version** permission.

:::info Approval Permission

There is no separate approval permission. Approve and reject through the email link use the same permission as viewing the app version details. The **Reject Binary** permission in the [Publish module role permissions](/account/my-organization/profile-and-team/role-management#publish-to-stores-module-ios-permissions) is a different action and does not control the email approval.

:::

### Prerequisites

There are no required steps that must precede the **Get Approval via Email** step. However, please note that any steps executed before the **Get Approval via Email** step in the [Publish flow](/publish-to-stores-module/publish-flow) will not be impacted by the approval process. The approval logic will only affect the steps that follow the **Get Approval via Email** step.

### Input Variables

The parameters required for this step to work as expected are listed below:

<Screenshot url='https://cdn.appcircle.io/docs/assets/common-publishflow-components-approval-email_v2.png'/>

| Variable Name                  | Description                                                                                                                                                                                                                                                                                                                                                                              | Status   |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `$AC_APPROVAL_EMAILS`          | The **All Required Approval Emails** specify the required email addresses, separated by commas, to which special approve and reject links will be sent. All email addresses in this field must be approved for this step to be successful. If one of the required users rejects it, the step will fail. The count of emails cannot be less than the **Minimum Required Approval Count**. | Optional |
| `$AC_OPTIONAL_APPROVAL_EMAILS` | The **Optional Required Approval Emails** specify optional email addresses, separated by commas, to which special approve and reject links will be sent. Optional approval emails may need to be approved if the **Minimum Required Approval Count** is lower than the count of **All Required Approval Emails**.                                                                        | Optional |
| `$AC_MINIMUM_APPROVAL_COUNT`   | The **Minimum Required Approval Count** specify the minimum number of required email approvals. The total of required and optional email approvals must be equal to or greater than this number. The step will not succeed unless the minimum number of approvals is fulfilled.                                                                                                          | Required |

:::warning

If the **Minimum Required Approval Count** cannot be achieved, the step will fail. For example, if the **Minimum Required Approval Count** is set to 3 and there are a total of 3 users, if one of them rejects, the minimum count cannot be met because only 2 users with approval rights remain.

:::

### Output Variables

**Get Approval via Email** step does not produce any output, but the success or failure of the step depends on the approvals or rejections received from the sent emails. This outcome affects the subsequent steps in the [Publish flow](/publish-to-stores-module/publish-flow).

---

To access the source code of this component, please use the following link:

https://github.com/appcircleio/appcircle-publish-email-send.git
