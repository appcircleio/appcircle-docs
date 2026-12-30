---
title: Enterprise App Store Download Link IP Binding
sidebar_label: Download Link IP Binding
description: Bind each Enterprise App Store download link to the IP address that requested it, so a leaked link does not work from another network.
tags: [self-hosted, advanced configuration, security, enterprise app store]
sidebar_position: 70
---

import SpacetechExampleInfo from '@site/docs/self-hosted-appcircle/install-server/linux-package/configure-server/\_spacetech-example-info.mdx';
import RestartAppcircleServer from '@site/docs/self-hosted-appcircle/install-server/linux-package/configure-server/\_restart-appcircle-server.mdx';
import NeedHelp from '@site/docs/\_need-help.mdx';

## Overview

When a user downloads an app from the Enterprise App Store, the Appcircle server creates a download link for the app binary. The link works for a limited time, 60 minutes by default. During that time, anyone who has the link can download the app.

A link can leak. For example, a user shares it in a chat, or a proxy writes it to a log. A person on a different network can then download the app with that link.

Download link IP binding closes this gap. The Appcircle server records the IP address of the request that created the link. It then serves the file only to requests from the same IP address or from the same subnet.

:::info
This feature is included in the Appcircle server package version **`4.2.0`** or later.
:::

:::info
Download link IP binding is **off** by default. When it is off, download links work from any IP address, as before.
:::

### What IP Binding Covers

IP binding applies to the app binary links of the Enterprise App Store:

- Android and iOS app downloads from the Enterprise App Store.
- iOS over-the-air installation, where the device downloads the app after it reads the installation manifest.
- In-app update downloads.

App icons and other links of the Enterprise App Store are not bound.

The iOS installation manifest link is not bound either. It works for 5 minutes and for 3 requests. A person who gets this link in that time can get a new app binary link from another network.

### What IP Binding Does Not Cover

IP binding stops a leaked link that someone uses from another network. It does not do these things:

- It does not stop the user who created the link. That user can still download the app and share the file.
- It does not stop a person who uses the same IP address, or the same subnet in `subnet` mode. For example, users behind the same office NAT share one IP address.
- It does not replace authentication. Users still sign in to the Enterprise App Store as before.

## Choose a Binding Mode

The `mode` setting decides how closely the download request must match the IP address that created the link.

| Mode | The Appcircle server serves a download from | Use it when |
| --- | --- | --- |
| `subnet` (default) | The same IPv4 `/24` network or the same IPv6 `/64` network | Most installations. It allows small address changes inside one network. |
| `exact` | The same IP address only | All users download on networks where the IP address does not change during a download. |

Use `subnet` unless your security policy asks for `exact`. In `exact` mode, the Appcircle server refuses more legitimate downloads:

- Mobile networks can change the IP address of a device between two requests.
- iOS devices use temporary IPv6 addresses that change over time. In `subnet` mode, these addresses stay inside the same `/64` network.

In both modes, the Appcircle server refuses a download in these cases:

- The device changes networks between the link request and the download. For example, it moves from Wi-Fi to the mobile network.
- The link request and the download use different IP versions. For example, the page opens over IPv6 and the download starts over IPv4.

When the Appcircle server refuses a download, the user opens the app page again and starts a new download. The new link is bound to the current IP address.

Binding by network provider (ASN) is not available. It needs an external IP database, which an air-gapped Appcircle server cannot use.

## Prerequisites

IP binding works only when the Appcircle server sees the real IP address of each user. Check your network setup before you turn it on.

- **No load balancer in front of the Appcircle server:** No change is necessary.
- **A load balancer, WAF, or reverse proxy in front of the Appcircle server:** Make sure it adds the client IP address to the `X-Forwarded-For` header. Then add its IP address or CIDR range to `nginx.trustedProxies` in the `global.yaml` file. If you do not add it, every user has the IP address of the load balancer. All downloads then match, and IP binding does not protect the links.
- **A load balancer that does not set `X-Forwarded-For`:** For example, a TCP or TLS passthrough load balancer. Do not add it to `nginx.trustedProxies`, because a client could then write any IP address in the header. IP binding cannot protect the links in this setup.
- **Appcircle DMZ server:** Add the address of the DMZ server, as the Appcircle server sees it, to `nginx.trustedProxies`. If a load balancer is in front of the DMZ server, also add it to `nginx.dmzTrustedProxies`.
- **Podman:** With the `pasta` network of rootless Podman 5, the Appcircle server sees the real IP address of each user. With port redirection through `socat`, it sees every user with the same address. IP binding then does not protect the links. Podman 4 and Podman that runs as root use `socat`.

  A rootless Podman 5 server installed with an earlier Appcircle server version can still use `socat`. To check, run the command below. If it prints a line, the server uses `socat`.

  ```bash
  sudo netstat -tulpn | grep LISTEN | grep socat
  ```

The Appcircle server does not use an IP address that a client writes in a request header. It uses the address of the connection, or the address that a trusted proxy adds to the `X-Forwarded-For` header.

```yaml
nginx:
  trustedProxies:
    - 10.0.0.10
```

## Turn On IP Binding

- Log in to the Appcircle server with SSH or a remote connection.

- Go to the `appcircle-server` directory.

```bash
cd appcircle-server
```

<SpacetechExampleInfo />

- Edit the `global.yaml` file of your project.

```bash
vi ./projects/spacetech/global.yaml
```

- Add the `ipBinding` key under `storeApi.downloadLink`. If the `storeApi` or `downloadLink` keys are not in the file, add them too.

```yaml
storeApi:
  downloadLink:
    ipBinding:
      enabled: true
      mode: subnet
```

:::caution
Write `enabled` as `true` or `false`. The values `yes` and `on` keep IP binding off. The `export` command refuses other values, and it refuses a `mode` value other than `subnet` or `exact`.
:::

<RestartAppcircleServer />

If you use an Appcircle DMZ server, restart it after the Appcircle server is up again. The Enterprise App Store on the DMZ server reads this setting from the Appcircle server only when it starts. Until you restart it, downloads through the DMZ server fail.

```bash
cd appcircle-server-dmz
./ac-self-hosted-dmz.sh down
./ac-self-hosted-dmz.sh up
```

If you changed `nginx.dmzTrustedProxies`, create the DMZ configuration files again as described in [Creating the Appcircle DMZ Server Configuration](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/store-dist-dmz#creating-the-appcircle-dmz-server-configuration). Then copy them to the DMZ server as described in [Creating the Appcircle DMZ Server](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/store-dist-dmz#creating-the-appcircle-dmz-server).

Download links that the Appcircle server created before you turned on IP binding do not work. Users start a new download.

## Check the Configuration

The Enterprise App Store API service writes one line to its log when it starts with IP binding on:

```text
Download link IP binding is on, mode Subnet
```

In `exact` mode, the line ends with `mode Exact`. If the line is not in the log, check the `enabled` value in the `global.yaml` file.

To see the log, open the Grafana **Explore** page as described in [Monitoring the Appcircle server](/self-hosted-appcircle/install-server/linux-package/configure-server/monitoring#filtering-logs). Select the `container` label and the `spacetech-store_api-1` value. With Podman, the value is `spacetech_store_api_1`.

To test IP binding, start a download from the Enterprise App Store on one network. Then open the same download link from a device on another network. The Appcircle server refuses the second request.

## Turn Off IP Binding

Set `enabled` to `false` and restart the Appcircle server with the same steps. If you use an Appcircle DMZ server, restart it too. Download links then work from any IP address again.

```yaml
storeApi:
  downloadLink:
    ipBinding:
      enabled: false
```

## FAQ

### Users get an error when they download an app after I turned on IP binding. What can I do?

Ask the users to open the app page again and start a new download. If the error continues, look for these causes:

- The network changes the IP address of the device between requests. Use `subnet` mode instead of `exact`.
- The network uses both IPv4 and IPv6. The page and the download can use different IP versions, and no mode can match them.
- The requests of the user leave through different public IP addresses. For example, a VPN, a corporate proxy with several addresses, or a mobile network can do this. No mode can match addresses in different networks.

To turn off IP binding, see [Turn Off IP Binding](#turn-off-ip-binding).

### A download link works from any network even though IP binding is on. Why?

The Appcircle server probably sees the same IP address for every user. Check the [Prerequisites](#prerequisites): add your load balancer or DMZ server to `nginx.trustedProxies`. On Podman installations that use `socat` port redirection, IP binding cannot protect the links.

### Does IP binding work with in-app updates?

Yes. For Android in-app updates, the Appcircle server sends the file in the same response, so the link does not leave the server. For iOS in-app updates, the app must request the update link and download the file from the same IP address or subnet. If your own backend server requests the link and the device downloads the file, the Appcircle server refuses the download.

<NeedHelp />
