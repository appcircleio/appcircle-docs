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

## Certificate Expiry

The CA and the data store certificates are valid for 10 years from the first `export` with the setting on. The private key of the CA is deleted after it signs the certificates, so no other certificate can be signed with it. The certificates and the private keys of the data stores are kept in the `dataStoreTls` section of the `generated-secret.yaml` file of your project.

The `check` command reads these certificates.

- If a certificate expires within 60 days, `check` prints a warning:

```text
WARNING: The data store TLS certificate dataStoreTls.postgres.certificate expires on Mar 18 09:00:00 2036 GMT. Reissue the data store certificates before then: run the renew-datastore-tls command, then down, export and up.
```

- If a certificate has expired, `check` stops with an error:

```text
✖  The data store TLS certificate dataStoreTls.postgres.certificate expired on Mar 18 09:00:00 2036 GMT.

✖  Expired data store TLS certificates stop MongoDB, the MinIO bucket setup and Keycloak.
   Reissue them: run the renew-datastore-tls command, then down, export and up.
```

With an expired certificate, the Appcircle server does not start: the `up` command fails because MongoDB does not start, the MinIO bucket setup fails, or Keycloak does not become healthy. Reissue the certificates to fix it.

## Reissue the Certificates

Reissue the certificates before they expire, or after `check` reports an expired certificate. The Appcircle server creates a new CA and new certificates for all three data stores.

<DowntimeCaution />

- Go to the `appcircle-server` directory.

```bash
cd appcircle-server
```

- Remove the current certificates. The command only edits the `generated-secret.yaml` file of your project: it does not stop or restart anything.

```bash
./ac-self-hosted.sh -n "spacetech" renew-datastore-tls
```

- Restart the Appcircle server with all three commands below. The `export` command creates the new certificates, and the data stores load them only when they restart.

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

The certificates and the private keys stay in the `generated-secret.yaml` file. If you turn data store TLS on again, the Appcircle server uses the same certificates. To get new ones, run the `renew-datastore-tls` command as shown in [Reissue the Certificates](#reissue-the-certificates) before you turn it on.

<NeedHelp />
