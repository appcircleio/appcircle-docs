---
title: Encrypt Data Store Connections with TLS
sidebar_label: Data Store TLS
description: Encrypt the connections from the Appcircle server services to MongoDB, PostgreSQL and MinIO with TLS, using an internal CA that the Appcircle server creates.
tags: [self-hosted, advanced configuration, security, ssl, minio, docker, podman]
sidebar_position: 70
---

import SpacetechExampleInfo from '@site/docs/self-hosted-appcircle/install-server/linux-package/configure-server/\_spacetech-example-info.mdx';
import RestartAppcircleServer from '@site/docs/self-hosted-appcircle/install-server/linux-package/configure-server/\_restart-appcircle-server.mdx';
import DowntimeCaution from '@site/docs/self-hosted-appcircle/install-server/linux-package/configure-server/\_appcircle-server-downtime-caution.mdx';
import NeedHelp from '@site/docs/\_need-help.mdx';

## Overview

The Appcircle server keeps its data in MongoDB, PostgreSQL and MinIO, which run next to the services. By default, the services connect to them without encryption.

With data store TLS, these connections are encrypted, and the data stores refuse connections without TLS. The Appcircle server creates the certificates itself, so you do not need to provide any.

Data store TLS is off by default. Turn it on when your security policy requires encryption of the internal traffic to the data stores.

:::info
Data store TLS is available in Appcircle server `4.1.5` and later.
:::

The setting covers only the connections to MongoDB, PostgreSQL and MinIO. Other internal connections, such as Kafka and Redis, are not encrypted. The SSL certificate of your Appcircle server domains does not change.

## Turn On Data Store TLS

<DowntimeCaution />

- Log in to the Appcircle server with SSH or a remote connection.

- Go to the `appcircle-server` directory.

```bash
cd appcircle-server
```

- Edit the `global.yaml` file of your project.

<SpacetechExampleInfo />

```bash
vi ./projects/spacetech/global.yaml
```

- Add the setting below.

```yaml
dataStoreTls:
  enabled: true
```

- Restart the Appcircle server. The first `export` with the setting on creates the CA and the certificates and prints `Data store TLS certificates initial`. Later `export` runs reuse them. Your data is not changed.

<RestartAppcircleServer />

## Renew the Certificates

The certificates are valid for 10 years. The `check` command warns you 60 days before they expire. If they expire, the Appcircle server does not start until you renew them.

<DowntimeCaution />

- Go to the `appcircle-server` directory.

```bash
cd appcircle-server
```

- Run the renew command.

```bash
./ac-self-hosted.sh -n "spacetech" renew-datastore-tls
```

- Restart the Appcircle server with all three commands below. The new certificates are created and loaded during the restart.

<RestartAppcircleServer />

## Turn Off Data Store TLS

<DowntimeCaution />

- Go to the `appcircle-server` directory.

```bash
cd appcircle-server
```

- Set `enabled` to `false` in the `global.yaml` file of your project.

```yaml
dataStoreTls:
  enabled: false
```

- Restart the Appcircle server.

<RestartAppcircleServer />

The services connect to the data stores without TLS again. Your data is not changed.

The certificates and the private keys stay in the `generated-secret.yaml` file. If you turn data store TLS on again, the Appcircle server uses the same certificates. To get new ones, see [Renew the Certificates](#renew-the-certificates).

<NeedHelp />
