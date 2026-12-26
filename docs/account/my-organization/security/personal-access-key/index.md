---
title: Personal Access Key
description: Learn how to create personal API token in Appcircle
tags: [api, token, personal access key, personal api token, personal access token, pat]
---

import Screenshot from '@site/src/components/Screenshot';

# Personal Access Key

A Personal Access Key is a secure credential used for obtaining a Personal Access Token (PAT) which is used for authentication when using Appcircle’s APIs. It inherits the permissions of your user account within the organization and is organization-specific—meaning you must generate a separate Personal Access Key for each organization you access.

:::warning Personal API Token Renamed

The **Personal Access Key** was previously referred to as the **Personal API Token**.
Only the name has changed, and all functionality remains the same.

:::

## Generating/Managing the Personal Access Keys

To generate a Personal Access Key, go to [Organization](/account/my-organization/profile-and-team/organization-management) > **Security** in the left sidebar of the Appcircle dashboard and find the **Personal access key** section.

Select **Generate key** to generate your first key.

<Screenshot url='https://cdn.appcircle.io/docs/assets/CSM91-1_v2.png' alt="Generate Personal Access Key"/>

The key will then be generated and displayed above the button. Please make sure that you save the key before navigating away from the page as it will be displayed only once for security reasons.

<Screenshot url='https://cdn.appcircle.io/docs/assets/CSM91-2_v2.png' alt="Display Personal API Token" />

A Personal Access Key expires 1 year after it is generated. Appcircle sends a reminder during the last week before it expires, and requests made with an expired key are refused with a `403` error. Generate a new key to continue.

If you want to delete a previously generated key, press "Delete Key" and confirm. You can then generate a new access key if you would like.

<Screenshot url='https://cdn.appcircle.io/docs/assets/CSM91-3_v2.png' alt="Revoke Personal API Token"/>

<Screenshot url='https://cdn.appcircle.io/docs/assets/CSM91-4_v2.png'/>

:::caution Personal Access Key for Sub-Organizations
To generate a Personal Access Key for a sub-organization, you must be added as a **member** of that sub-organization. Users **inherited** from a parent organization cannot generate a Personal Access Key. For additional details on [Organization](/account/my-organization/profile-and-team/organization-management#working-with-multiple-organizations) and [Team management](/account/my-organization/profile-and-team/team-management#managing-team-members), refer to the relevant documentation.
:::

:::info
Personal Access Keys are only accessible within the organization where they were generated. However, a Personal Access Key created in the Root organization can also be used for sub-organizations.

To get a Personal Access Token (PAT) for a sub-organization with a Root Personal Access Key, send the sub-organization ID in the `Sub-Organization-Id` header.
:::

```bash
curl -X 'POST' \
  'https://auth.appcircle.io/auth/v3/token' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -H 'Sub-Organization-Id: {orgId}' \
  -d 'personalAccessKey=your_access_key'
```

Leave out the `Sub-Organization-Id` header to get a token for the organization where the key was created. On a self-hosted Appcircle server, use `https://auth.<your-appcircle-domain>/auth/v3/token`.

Please ensure that the endpoint you are using is v3.

:::warning Personal API Token Renamed
The Personal Access Key was previously referred to as the Personal API Token. The old endpoint is still available, but it is recommended to migrate to the new version.
For reference, the old endpoint was:
```bash
curl -X 'POST' \
  'https://auth.appcircle.io/auth/v2/token' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d "pat=$pat"
```
:::
