---
title: Environment Variables Overview
description: Overview of environment variables in Appcircle
tags: [environment variables, variable groups, text-based variables, file-based variables]
sidebar_position: 2
---

import Screenshot from '@site/src/components/Screenshot';
import ContentRef from '@site/src/components/ContentRef';

# Overview of Environment Variables

### Creating environment variable groups

To create an environment variable group, select Environment Variables from the build module. Click **Add variable group**. Then, enter the name of the group into the input box, and press Enter to create the group.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-6_v2.png' />

### Adding key and text-based value pairs

To add an environment variable to the group, select the "Text" tab from the top and use the inputs below. Enter a key name, then enter the value for the key and press enter.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-5_v2.png' />

You can add as many environment variables as you need.

:::info

To keep a variable secret, select the **Secret** tab when you add the variable (variable types are **Text**, **Secret** and **File**). Such variables cannot be viewed by the users during the build process.

:::

Please note that some environment variables may need to be duplicated to be used in different groups for different purposes.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-3_v2.png' />

### Adding files as environment variables

You can also add files as environment variables and use them in build workflows in the same way. They can be used for things like API-key based authentication in Firebase or for adding dSYM files.

To add a file, select the "File" tab from the top and enter a key name from the inputs below. Then select a file from the file browser that opens when you click the file field.

Then press add to upload the file.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-2_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-1_v2.png' />

:::info

When you upload a file as an environment variable, file name is not preserved. The reason of this to prevent file name conflicts. You can upload different files with same name and can use their keys to refer them. You need to use your key to find the location of this file and then you can read the contents of this file.

:::

:::tip Editing Encrypted Variables
You can edit encrypted variables by clicking the Edit option, just like text variables. The original value will not be displayed for security reasons; however, the updated value will be saved.
:::

### Adding a description and an expiry date

Each environment variable has two optional fields: **Description** and **Expiry date**. A description tells your team what the variable is for. An expiry date helps you keep track of values that must be renewed, such as tokens, passwords, and certificates.

Both fields are available for **Text**, **Secret**, and **File** variables. They are not part of the form that adds a variable, so add the variable first and then edit it:

1. Select the three dots icon in the **Actions** column of the variable, then select **Edit**.
2. Enter a **Description** of up to 255 characters. The counter below the field shows how many characters you have used.
3. Select an **Expiry date** and an hour. The date must be in the future, and the time is in your local time zone.
4. Select **Save**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-11597-build-edit-variable.png' alt='Description and Expiry date fields in the edit panel of an environment variable' />

To remove the expiry date, select the **X** button next to it and save the variable.

The description appears under the key in the variable list. If it is too long to fit, hover over it to read the full text. A badge next to the key shows the expiry status:

| Badge             | Meaning                                                  |
|-------------------|----------------------------------------------------------|
| **Expiring soon** | The variable expires in less than 7 days.                |
| **Expired**       | The expiry date has passed.                              |
| No badge          | The variable has no expiry date, or it is not close yet. |

Hover over a badge to see the exact expiry date and time.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE-11597-build-variable-list.png' alt='Environment variables with descriptions and expiry badges in the variable list' />

:::warning Expired Variables Are Not Available in Builds
After the expiry date passes, the variable is no longer passed to the build. The build still runs, but any step that needs the variable can fail. To use the variable again, set a new expiry date or remove the current one.
:::

Appcircle can notify you when a variable is about to expire and when it has expired. To receive these notifications, configure the [organization notifications](/account/my-organization/notifications).

### Exporting environment variable groups

You can export environment variable groups in bulk as a `.zip` file.

To export variable groups, click on the three dots icon next to **Variable groups** and select **Export variable group**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-8_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-10_v2.png' />

In the export modal:

- You can select one or more environment variable groups (e.g., Prod, Dev, Staging).
- All selected groups will be included in the exported file.
- The export will be downloaded as a `.zip` file.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-11_v2.png' />

:::info
- Secret variables and file contents are not exposed directly for security reasons.
- The description and expiry date of each variable are kept when you export a group and import it again.
- Exporting multiple groups at once helps you back up or migrate configurations easily.
:::

An example of environment variable group downloaded as a JSON file:

```json
[
  {"Id":"8260f439-d074-4f10-9361-66fe96480904",
    "Name":"Prod",
    "Variables":
  [
    {"Key":"API_URL",
      "Value":"https://qa.example.com",
      "IsSecret":false,"IsFile":false},
    {"Key":"API_SECRET",
      "Value":"",
      "IsSecret":true,"IsFile":false},
    {"Key":"API_KEY",
      "Value":"",
      "IsSecret":true,"IsFile":false},
    {"Key":"TestFile",
      "Value":"ac_post_process_output-2.json",
      "IsSecret":false,"IsFile":true}]},
  {"Id":"03bc80ee-972d-4214-9963-a4bfa8fd2d1c",
    "Name":"Dev",
    "Variables":
  [{"Key":"test",
    "Value":"",
    "IsSecret":true,"IsFile":false}]},
  {"Id":"f71c685c-5844-4099-9561-a12e76f667bd",
    "Name":"Staging",
    "Variables":
    [{"Key":"test2",
      "Value":"",
      "IsSecret":true,"IsFile":false}]
  }]
```

As seen in the example above;

- if the **isSecret** value is `false`, it has visible value
- if the **isSecret** value is `true` or **isFile** value is `true` , the key and the value will not be downloaded.

### Importing environment variable groups

You can import environment variable groups in bulk using a `.zip` file.

To import variable groups, click on the three dots icon next to **Variable groups** and select **Import variable group**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-7_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-9_v2.png' />

In the import flow:

1. Upload a `.zip` file that contains environment variable groups.
2. On the next screen, select the groups you want to import.
3. Review the variables within each group before confirming.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-12_v2.png' />


If a variable group or variable already exists, it will be marked with an `Exists` tag.

You can control how conflicts are handled using the following options:

- **Overwrite if there is existing group**: Replaces the entire group and all its variables.
- **Overwrite if there is existing variables**: Updates only the existing variables with new values.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-13_v2.png' />

:::info
- Existing variables or groups will not be overwritten unless the corresponding overwrite option is enabled.
- File-based variables are included in the import process via the `.zip` file.
:::

### Sharing environment variable groups

You can share environment variable groups from the root organization to sub-organizations.

To share a variable group, click on the three dots icon next to a group and select **Share**.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-30_v2.png' />

In the share modal:

- You can select specific sub-organizations to share the variable group with.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-31_v2.png' />

- Optionally, enable **Share with all sub-organizations** to automatically share the group with all existing and future sub-organizations.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-32_v2.png' />

After sharing:

- Shared variable groups will be marked with a **Shared** tag in the root organization.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-33_v2.png' />

- In sub-organizations, these groups will appear with an **Inherited** tag.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE8488-34_v2.png' />

:::info
- Users in sub-organizations cannot edit, rename, or delete inherited variable groups.
- Descriptions and expiry dates of inherited variables are visible in sub-organizations, but they are read-only.
- Any updates made in the root organization will be reflected in all shared sub-organizations.
  :::

#### Using environment variable groups in builds

Environment variable groups can be used in builds to extend the workflow and add additional actions to workflow steps.

To add an environment variable group to a build, open the build profile from the **Build** module, select **Configurations** at the top right of the build profile, open the configuration, and go to the **Environment** tab.

Here, you can see a list of previously created environment variable groups. Select the groups you want to be included in this specific build profile. Then click Save to save your selection.

Then in workflows, you can specify the environment variable for use.

<Screenshot url='https://cdn.appcircle.io/docs/assets/build-configuration-env-variables_v2.png' />

#### Creating environment variables on the fly

If you want to create environment variables on the fly, you should write those environment variables to a special file called `AC_ENV_FILE_PATH`. For example, if we want to create a build number based on a timestamp and use it in the next steps we can use the following custom script.

```bash
 echo "BUILD_NUMBER=$(date +%s)" >> $AC_ENV_FILE_PATH
```

Any step after this custom script can access the `$BUILD_NUMBER` environment variable.

#### Using Environment Variables For SSH And PAT (Personal Access Token) Connections of the Git Provider

You can use personal access tokens or SSH private keys from the environment variables according to your needs by defining them once.

So you can add environment variables and use them in multiple projects. Also, this usage allows you to update all your projects at once when there is a change to the SSH private key, or PAT.

:::info
You can create an environment variable and enter the key value for the Personal Access Token.
:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/be-3108-var7_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/repocon-azure_v2.png' />

:::info
If you are going to use an SSH private key, you need to upload it as a file.
:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/be-3108-var8_v2.png' />

<Screenshot url='https://cdn.appcircle.io/docs/assets/sshconn-var_v2.png' />

:::caution
There are two use cases for the variable group naming here.

If the variable group nomenclature contains space, the usage will be as follows:

```txt
$"Variable Group:Key"
```

If the variable group nomenclature does not contain any space, it will be used like this:

```txt
$VariableGroup:Key
```

:::

:::caution
If your SSH public key is not defined on the Git provider, Appcircle will not be able to connect to your repository. First, you will need to add your public key to the Git provider.
:::

<ContentRef url="/build/manage-the-connections/connection-guides/connecting-to-private-repository-via-ssh">Connecting to Repository via SSH</ContentRef>

For platform specific environment variables and more detailed information, please refer to the related [documentation](/environment-variables/platform-specific-usage).