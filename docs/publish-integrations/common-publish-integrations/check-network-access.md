---
title: Check Network Access
description: Check that the Appcircle runner can reach the store endpoints used during publish, to diagnose proxy and firewall blocks.
tags: [network, proxy, firewall, publish, ios, android, app store, google play, huawei appgallery, curl, network access, ssl]
sidebar_position: 5
---

import Screenshot from '@site/src/components/Screenshot';
import RunnerUsage from '@site/docs/\_publish-steps-runner-usage-caution.mdx';

# Check Network Access

This step checks that the Appcircle runner can reach the store endpoints used during publish. It runs on the runner as part of the publish flow, so the result shows what the runner's network, proxy and trust store actually allow. Use it to diagnose proxy or firewall blocks.

There is one step for each platform:

- **iOS:** Checks the App Store endpoints.
- **Android:** Checks the Google Play and Huawei AppGallery endpoints.

<RunnerUsage />

This step checks store endpoints from the [Publish section of the Network Access page](/self-hosted-appcircle/install-server/linux-package/configure-server/integrations-and-access/network-access#publish) on the Appcircle runner. Only the endpoints listed in the [input tables](#input-variables) below are checked, not every host on that page.

The step checks each endpoint using `curl`, lets you add extra URLs through step inputs, and fails the step if any enabled endpoint is not reachable.

:::info

- An endpoint is **reachable** when any HTTP response is received, including `3xx`, `401`, `403`, `404` and `5xx`. Redirects are not followed.

- An endpoint is **not reachable** when there is a DNS, TCP, TLS or proxy error, a timeout, a proxy that refuses the `CONNECT` request, or an HTTP `407` response.

- An HTTP `403` response counts as reachable, but it may come from a proxy. Check the `Server` header printed for the endpoint.

For every endpoint that is not reachable, the log shows the `curl -v` trace of the same attempt, the meaning of the curl exit code and a local DNS lookup of the host. When a proxy is used for the endpoint, the DNS line notes that local DNS is not needed. Proxy credentials, credentials in extra URLs and `Authorization` / `Proxy-Authorization` values are masked.

The step does not set a proxy or disable certificate checks; it only prints the proxy and CA environment variables, and `curl` reads them itself:

- For the `https://` store endpoints, `curl` uses `https_proxy` / `HTTPS_PROXY`, or `ALL_PROXY` / `all_proxy`. For `http://` extra URLs it uses `http_proxy` (lowercase only) or `ALL_PROXY` / `all_proxy`. `curl` ignores uppercase `HTTP_PROXY`. When only `HTTP_PROXY` / `http_proxy` is set, the log notes that it is not used for `https://` endpoints.
- Hosts in `NO_PROXY` / `no_proxy` bypass the proxy.
- Certificates are checked against `curl`'s own trust store. `CURL_CA_BUNDLE` points `curl` at another CA bundle; `SSL_CERT_FILE` is honored only by some `curl` builds and TLS backends (such as OpenSSL).

:::

### Prerequisites

There are no prerequisites required before using the **Check Network Access** step.

:::tip

Place the **Check Network Access** step before the store steps in the publish flow, such as [Send to TestFlight](/publish-integrations/ios-publish-integrations/sent-to-testflight), [Add for Review on App Store](/publish-integrations/ios-publish-integrations/add-for-review-on-app-store), [Send to Google Play Console](/publish-integrations/android-publish-integrations/publish-to-google-play) and [Send to Huawei AppGallery](/publish-integrations/android-publish-integrations/publish-to-huawei-appgallery). A blocked endpoint is then reported before the store step fails.

:::

<Screenshot url='https://cdn.appcircle.io/docs/assets/CSM-684-publishFlow.png' alt='Check Network Access step in the publish flow of an iOS publish profile' />

:::caution

Some hosts on the Publish list of the Network Access page are not checked by default, for example `idmsa.apple.com`, `transporter.amp.apple.com` and the `store-0xx.blobstore.apple.com` hosts. If you need them checked, add them with `$AC_CHECK_NETWORK_EXTRA_URL_PARAMETERS`.

:::

:::tip

If you don't publish to a store, set that store's inputs to `false`.

:::

:::caution

The Huawei AppGallery upload host (for example `nsp-appgallery-agcfs-dre.obs.eu-de.otc.t-systems.com`) is not verified by this step. It depends on your account and region and is returned by an authenticated AppGallery Connect API call. If you know the host, add it with `$AC_CHECK_NETWORK_EXTRA_URL_PARAMETERS`. When the Huawei input is enabled, the step logs a warning and the summary lists the host as `NOT CHECKED`.

:::

### Input Variables

This step contains some input variable(s). It needs these variable(s) to work. The tables below give explanation for this variable(s).

#### iOS

<Screenshot url='https://cdn.appcircle.io/docs/assets/CSM-684-iosInputs.png' alt='Input variables of the iOS Check Network Access step' />

| Variable Name                                              | Description                                                                                                                              | Status   |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `$AC_CHECK_NETWORK_API_APPSTORECONNECT_APPLE_COM`          | If enabled, checks if the runner can access `https://api.appstoreconnect.apple.com/`. Default: `true`.                                   | Optional |
| `$AC_CHECK_NETWORK_APPSTORECONNECT_APPLE_COM`              | If enabled, checks if the runner can access `https://appstoreconnect.apple.com/`. Default: `true`.                                       | Optional |
| `$AC_CHECK_NETWORK_CONTENTDELIVERY_ITUNES_APPLE_COM`       | If enabled, checks if the runner can access `https://contentdelivery.itunes.apple.com/`. Default: `true`.                                | Optional |
| `$AC_CHECK_NETWORK_NORTHAMERICA_1_OBJECT_STORAGE_APPLE_COM` | If enabled, checks if the runner can access `https://northamerica-1.object-storage.apple.com/`. Default: `true`.                         | Optional |
| `$AC_CHECK_NETWORK_API_ENTERPRISE_DEVELOPER_APPLE_COM`     | If enabled, checks if the runner can access `https://api.enterprise.developer.apple.com/`. Enable it only when using an Apple Enterprise API key. Default: `false`. | Optional |

#### Android

<Screenshot url='https://cdn.appcircle.io/docs/assets/CSM-684-androidInputs.png' alt='Input variables of the Android Check Network Access step' />

| Variable Name                                        | Description                                                                                                                                              | Status   |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `$AC_CHECK_NETWORK_WWW_GOOGLEAPIS_COM`               | If enabled, checks if the runner can access `https://www.googleapis.com/`. Default: `true`.                                                             | Optional |
| `$AC_CHECK_NETWORK_ANDROIDPUBLISHER_GOOGLEAPIS_COM`  | If enabled, checks if the runner can access `https://androidpublisher.googleapis.com/`. Default: `true`.                                                | Optional |
| `$AC_CHECK_NETWORK_CONNECT_API_CLOUD_HUAWEI_COM`     | If enabled, checks if the runner can access `https://connect-api.cloud.huawei.com/`. The dynamic upload host is not checked; add it to `$AC_CHECK_NETWORK_EXTRA_URL_PARAMETERS` if you know it. Default: `true`. | Optional |

#### Shared Inputs

The following inputs are available in both the iOS and Android steps.

| Variable Name                            | Description                                                                                                                                                                                      | Status   |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| `$AC_CHECK_CONNECTION_TIMEOUT`           | Specifies the maximum time (**integer**, in seconds) allowed for establishing a connection to the server before the request is aborted. Default: `8` seconds.                                    | Optional |
| `$AC_CHECK_CONNECTION_MAX_TIMEOUT`       | Specifies the maximum total time (**integer**, in seconds) allowed for the entire request (including connection, data transfer, and response) before it is aborted. Default: `20` seconds. It must not be smaller than the connection timeout. | Optional |
| `$AC_CHECK_NETWORK_EXTRA_URL_PARAMETERS` | Additional URLs to check, defined as a comma-separated list (e.g. `https://url1.com, https://url2.com`). Default: `$AC_CHECK_NETWORK_EXTRA_URL_PARAMETERS`.                                       | Optional |

The timeout values are validated as follows:

- A value that is not an integer falls back to its default (`8` or `20`), and the log shows a warning.
- If either value is `0` or less, both go back to the defaults (`8` and `20`), and the log shows a warning.
- If the max timeout is smaller than the connection timeout, the step fails with an error before checking any endpoint.

The extra URLs are handled as follows:

- `https://` is added to a URL without a scheme.
- Duplicates are removed, including URLs that a store input already checks. A host-only URL with or without a trailing `/` (for example `https://www.googleapis.com` and `https://www.googleapis.com/`) counts as the same URL.
- Items that start with `$` (an unexpanded variable such as the default `$AC_CHECK_NETWORK_EXTRA_URL_PARAMETERS`) are ignored.
- Extra URLs are listed under the store group `Custom` in the log.

### Output

The log starts with any timeout warnings, the `curl` version and the runner's proxy and CA environment variables (credentials masked). Each endpoint is then listed with its result, HTTP status and time. All endpoints are checked before the step ends, and a summary table with the columns Endpoint, Result (`REACHABLE`, `NOT REACHABLE`, `NOT CHECKED`) and Reason is printed at the end.

The step fails with an error if any enabled endpoint is not reachable. It succeeds when all enabled endpoints are reachable, or when no endpoint is enabled.

The following example is the output of the Android step behind a proxy that blocks `androidpublisher.googleapis.com`:

```text
Endpoint                                       | Result        | Reason
-----------------------------------------------+---------------+----------------------------------------------------------
https://www.googleapis.com/                    | REACHABLE     | HTTP 404
https://androidpublisher.googleapis.com/       | NOT REACHABLE | proxy refused CONNECT (HTTP 403)
https://connect-api.cloud.huawei.com/          | REACHABLE     | HTTP 403 (may come from a proxy, check the Server header)
Huawei upload host (*.obs.*.otc.t-systems.com) | NOT CHECKED   | dynamic, add it via AC_CHECK_NETWORK_EXTRA_URL_PARAMETERS
@@[error] 1 of 3 endpoints are not reachable.
```

---

To access the source code of this component, please use the following link:

https://github.com/appcircleio/appcircle-publish-network-check

---
