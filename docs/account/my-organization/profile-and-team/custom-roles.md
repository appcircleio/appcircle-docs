---
title: Custom Roles and Permissions
sidebar_label: Custom Roles
description: Create granular, scope-based custom roles and assign them to organization members.
tags: [team, management, roles, permissions, organization, custom role]
sidebar_position: 4
---

import Screenshot from '@site/src/components/Screenshot';

# Custom Roles

**Custom Roles** let you build your own organization roles by hand-picking exactly which permissions (called **granular scopes**) they grant, instead of relying only on Appcircle's predefined roles (e.g. *Manager*, *Operator*, *Viewer*).

Each scope maps to a specific action in a specific module. For example, listing build profiles, starting a build, or deleting a signing identity, so you can grant members precisely the access they need and nothing more.

:::warning Cross-module dependencies
Some actions depend on scopes from more than one module. For example, re-signing a binary in **Testing Distribution** also requires the relevant **Signing Identity** scopes — granting only the Testing Distribution scope will not be enough.

When building a custom role, check whether the actions you want to enable rely on scopes from other modules, and include those scopes as well. Otherwise, members with that role may see the action in the UI but be unable to complete it.
:::

Custom Roles work alongside predefined roles: you can assign a member a mix of predefined roles for some modules and custom roles for others.

:::caution Beta
Custom Roles is currently in **Beta**. Behavior, available permissions, and the UI described below may change.
:::

## Accessing Custom Roles

1. Go to **Organization** > **Profile and team**.
2. Click the **⋮** menu in the top-right corner.
3. Select **Custom Roles**.

This opens the Custom Roles management screen, where all roles for the organization are listed on the left.

<Screenshot url='https://cdn.appcircle.io/docs/assets/QA-81_v2.png' />

## Creating a custom role

1. From the Custom Roles screen, click **+ New**.
2. Give the role a **name** and, optionally, a description and a color to help distinguish it in lists.
3. In the permissions panel, browse or search for the scopes you want to grant. Scopes are grouped by module, for example:
    - Build
    - CodePush
    - Signing Identity
    - Testing Distribution
    - Publish to Stores
    - Enterprise App Store
    - Organization
    - Identity & Access Management
    - Store Credentials
    - Connection & Notifications
    - Reporting
4. Expand a module to see its individual scopes. Each scope shows a short name, a description, and an action-type badge (**View**, **Write**, **Modify**, or **Delete**) indicating the kind of access it grants.
5. Check the scopes you want to include. Selected scopes appear in the **Selected Scopes** panel on the right, grouped by module, and can be removed individually from there.
6. Use **Select all** to grant every scope within a single module, or **Select everything** to grant all available scopes across all modules.
7. Click **Save changes** to create the role.

<Screenshot url='https://cdn.appcircle.io/docs/assets/QA-91-2_v2.png' />

The footer of the screen keeps a running summary, such as *"grants 5 scopes across 1 module,"* so you can confirm the scope of the role before saving.

## Assigning a custom role to a member

1. Go to **Organization** > **Profile and team**.
2. Find the member in the members list, open the member's **...** menu, and select **Manage roles**.
3. Under **Custom Roles**, check the role(s) you want to assign to that member. This can be combined with predefined, per-module roles (e.g. Manager, Operator, Viewer) lower down in the same dialog.
4. Click **Save**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/QA-81-3_v2.png' />

A member can hold multiple custom roles at once; their effective permissions are the union of all scopes granted by every role assigned to them.

## Updating or deleting a custom role

- Open the role from the Custom Roles list to edit its name, color, or scopes, then **Save changes**.
- Use the copy and delete icons at the top of a role's detail panel to duplicate or remove it.

<Screenshot url='https://cdn.appcircle.io/docs/assets/QA-91_v2.png' />

Because a role can be assigned to multiple members, updating or deleting it affects everyone currently holding that role. Review who is assigned before making changes that remove access.

## Who can manage Custom Roles

| Organization role | Access |
| --- | --- |
| Owner | Create, update, delete, view, and assign custom roles |
| Manager | Create, update, delete, view, and assign custom roles |
| Viewer | View only |

Permissions granted through a custom role also apply to any sub-organizations, the same way predefined role permissions do.

:::note
Even if a custom role includes owner-like scopes, changes to Owner membership or Owner role assignments are always restricted to users who already have the Owner role.

A Manager cannot create, update, delete, or assign a custom role that contains Owner-only scopes.
:::

:::info 
Custom Roles feature is only available on an Enterprise plan.
:::

:::warning
If Appcircle introduces new scopes for a module after a custom role is created, existing custom roles are **not** updated automatically. Review your custom roles periodically and add newly available scopes as needed.
:::

## AI feature scopes

The following scopes control access to AI features. Custom roles created before these scopes were introduced do not include them, so add them manually if members with a custom role need to use AI features:

- **Build** module
  - `build#get_build_analysis`: view the AI analysis of a build.
  - `build#start_build_analysis`: start an AI analysis for a build. This consumes credits from the organization's shared monthly AI credit pool.
- **Organization** module
  - `organization#accept_ai_consent`: accept the AI consent for the organization.

A member whose roles do not grant the required scope receives a **403 Forbidden** response. For the predefined role mapping of these scopes, see [Role Management](/account/my-organization/profile-and-team/role-management#build-permissions).