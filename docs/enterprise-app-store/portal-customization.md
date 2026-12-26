---
title: Portal Customization
description: Customize the appearance and authentication settings of your Enterprise App Store in Appcircle
tags: [enterprise app store, customize, appearance]
sidebar_position: 3
---

import Screenshot from '@site/src/components/Screenshot';
import ContentRef from '@site/src/components/ContentRef';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

You can customize the appearance of your portal by navigating to **Enterprise App Store** > **Customize**.

The Customization feature allows you to tailor the login page and the header of your Enterprise Portal to align with your organization's branding. This feature enables you to modify key elements to create a consistent and professional appearance that reflects your corporate identity.

<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5909-eas1_v3.png' alt='Enterprise App Store Customize page with the login preview' />

- **Logo**: Replace the default logo with your company’s logo to reinforce brand recognition. Drag a `.png`, `.jpg`, or `.webp` file of up to 1 MB onto the upload area, or select **Browse**. The current logo is shown next to the upload area.
- **Store header**: Choose where the logo and the store title sit at the top of the Enterprise Portal: **Default**, **Title left**, or **Title centre**.
- **Store title**: Personalize the title shown on the login page and at the top of the Enterprise Portal. You can update it to include your company name or any other relevant text that suits your brand.
- **Colors**: Customize the color scheme of your portal to reflect your brand’s unique palette:
  - **Background colour**: The background of the login page and the store header.
  - **Text colour**: The text shown on the colored background, such as the store title.
  - **Button colour**: The main actions, such as **Log in** and **Install**.

Select **Update** to save your changes and apply them to the Enterprise Portal.

The preview screen allows you to view changes in real time before saving them. The preview screen displays the Login screen, App List screen, and App Detail screen as you customize your Enterprise Portal. Use the **Light** and **Dark** options to check how your branding looks in both portal themes.

<Tabs
defaultValue="login"
values={[
{ label: 'Login', value: 'login' },
{ label: 'App List', value: 'list' },
{ label: 'App Detail', value: 'detail' },
]}
>
  <TabItem value="login">
<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5909-eas1_v3.png' alt='Customize page preview of the Enterprise Portal login screen' />
  </TabItem>
  <TabItem value="list">
<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5909-eas2_v3.png' alt='Customize page preview of the Enterprise Portal app list' />
  </TabItem>
  <TabItem value="detail">
<Screenshot url='https://cdn.appcircle.io/docs/assets/BE5909-eas3_v3.png' alt='Customize page preview of the Enterprise Portal app detail screen' />
  </TabItem>
</Tabs>

:::caution
If you are working on a sub organization, you will not have access to Customize and Settings sections on Enterprise App Store module.
Only the root organization has the privilege to Set up, Configure and Customize the Enterprise Portal.
:::
