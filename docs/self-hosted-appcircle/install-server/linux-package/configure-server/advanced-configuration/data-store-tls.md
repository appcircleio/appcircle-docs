---
title: Encrypt Data Store Connections with TLS
sidebar_label: Data Store TLS
description: Encrypt the connections from the Appcircle server services to MongoDB, PostgreSQL and MinIO with TLS, using an internal CA that the Appcircle server creates.
tags: [self-hosted, advanced configuration, security, ssl, minio, docker, podman]
sidebar_position: 70
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SpacetechExampleInfo from '@site/docs/self-hosted-appcircle/install-server/linux-package/configure-server/\_spacetech-example-info.mdx';
import RestartAppcircleServer from '@site/docs/self-hosted-appcircle/install-server/linux-package/configure-server/\_restart-appcircle-server.mdx';
import DowntimeCaution from '@site/docs/self-hosted-appcircle/install-server/linux-package/configure-server/\_appcircle-server-downtime-caution.mdx';
import NeedHelp from '@site/docs/\_need-help.mdx';

## Overview

The Appcircle server keeps its data in three data stores that run next to the services: MongoDB, PostgreSQL and MinIO. By default, the services connect to them over the internal container network without encryption.

With data store TLS, these connections are encrypted with TLS. The Appcircle server creates its own certificate authority (CA) and a certificate for each data store. The services check the certificate of the data store against this CA, so they connect only to the real data store.

Data store TLS is off by default. Turn it on when your security policy requires encryption of the internal traffic to the data stores.

:::info
Data store TLS is available in Appcircle server `<VERSION>` and later.
:::

### What It Covers

- MongoDB, PostgreSQL and MinIO accept only TLS connections. A connection without TLS is refused.
- The 3 MongoDB members also use TLS between each other.
- MongoDB and PostgreSQL accept TLS 1.3 only. MinIO accepts TLS 1.2 and TLS 1.3.
- The data stores do not ask the services for a client certificate.
- The CodePush service encrypts its connection to PostgreSQL but does not check the certificate of PostgreSQL.

This setting does not encrypt the internal connections to Kafka, Redis and the `vault` service, or the HTTP requests between the services. It does not change the SSL certificate of your Appcircle server domains.

## Requirements

The `export` command checks the requirements below and stops with an error that says what to change.

- MinIO must run as a single node (`snsd`), which is the default since Appcircle server `3.14.0`. The deprecated multi-node MinIO (`mnsd`) is not supported. To move to `snsd`, see [MinIO Migration](/self-hosted-appcircle/install-server/linux-package/configure-server/minio-migration).
- If your `global.yaml` file sets `mongo.connection` or `mongo.connectionCli`, both values must contain `tls=true`. Remove both keys to use the default values, which get TLS automatically. If you need your own values, add `tls=true` to `mongo.connection` and `tls=true&tlsCAFile=/tls/ca.crt` to `mongo.connectionCli`.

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

## Verify the Configuration

Run the commands below on the Appcircle server.

- MongoDB refuses a connection without TLS. The command below connects to the first MongoDB member without TLS and should fail with `MongoServerSelectionError`.

<Tabs groupId="container-engine">
  <TabItem value="docker" label="Docker" default>

```bash
docker exec spacetech-mongo_1-1 mongosh --quiet --norc 'mongodb://127.0.0.1:36300/?directConnection=true&serverSelectionTimeoutMS=3000' --eval 'db.adminCommand({ping: 1}).ok'
```

  </TabItem>

  <TabItem value="podman" label="Podman">

```bash
podman exec spacetech_mongo_1_1 mongosh --quiet --norc 'mongodb://127.0.0.1:36300/?directConnection=true&serverSelectionTimeoutMS=3000' --eval 'db.adminCommand({ping: 1}).ok'
```

  </TabItem>
</Tabs>

- PostgreSQL shows which connections use TLS. Every row should show `t` and `TLSv1.3`. The `codepush` user appears after CodePush has handled a request.

<Tabs groupId="container-engine">
  <TabItem value="docker" label="Docker" default>

```bash
docker exec spacetech-postgres-1 psql -U keycloak -c "SELECT usename, ssl, version FROM pg_stat_ssl JOIN pg_stat_activity USING (pid) WHERE client_addr IS NOT NULL;"
```

  </TabItem>

  <TabItem value="podman" label="Podman">

```bash
podman exec spacetech_postgres_1 psql -U keycloak -c "SELECT usename, ssl, version FROM pg_stat_ssl JOIN pg_stat_activity USING (pid) WHERE client_addr IS NOT NULL;"
```

  </TabItem>
</Tabs>

```text
 usename  | ssl | version
----------+-----+---------
 keycloak | t   | TLSv1.3
 keycloak | t   | TLSv1.3
 codepush | t   | TLSv1.3
```

- MinIO answers a request without TLS with an error.

```bash
curl http://127.0.0.1:9040
```

```text
Client sent an HTTP request to an HTTPS server.
```

## Certificate Expiry

The CA and the data store certificates are valid for 10 years from the first `export` with the setting on. The private key of the CA is deleted after it signs the certificates, so no other certificate can be signed with it. The certificates and the private keys of the data stores are kept in the `dataStoreTls` section of the `generated-secret.yaml` file of your project.

The `check` command reads these certificates.

- If a certificate expires within 60 days, `check` prints a warning:

```text
WARNING: The data store TLS certificate dataStoreTls.postgres.certificate expires on Mar 18 09:00:00 2036 GMT. Reissue the data store certificates before then: delete the dataStoreTls block from ./projects/spacetech/generated-secret.yaml, then run down, export and up.
```

- If a certificate has expired, `check` stops with an error:

```text
✖  The data store TLS certificate dataStoreTls.postgres.certificate expired on Mar 18 09:00:00 2036 GMT.

✖  Expired data store TLS certificates stop MongoDB, the MinIO bucket setup and Keycloak.
   Reissue them: delete the dataStoreTls block from ./projects/spacetech/generated-secret.yaml, then run down, export and up.
```

With an expired certificate, the Appcircle server does not start: the `up` command fails because MongoDB does not start, the MinIO bucket setup fails, or Keycloak does not become healthy. Reissue the certificates to fix it.

## Reissue the Certificates

Reissue the certificates before they expire, or after `check` reports an expired certificate. The Appcircle server creates a new CA and new certificates for all three data stores.

<DowntimeCaution />

- Go to the `appcircle-server` directory.

```bash
cd appcircle-server
```

- Add the bundled tools, such as `yq`, to your `PATH`.

```bash
export PATH=$PATH:$(pwd)/deps/bin
```

- Back up the `generated-secret.yaml` file of your project. It holds the other secrets of the Appcircle server too.

```bash
cp -p ./projects/spacetech/generated-secret.yaml ./projects/spacetech/generated-secret.yaml.bak
```

- Delete the `dataStoreTls` section from the file.

```bash
yq -i 'del(.dataStoreTls)' ./projects/spacetech/generated-secret.yaml
```

- Restart the Appcircle server with all three commands below. The `export` command creates the new certificates, and the data stores load them only when they restart.

<RestartAppcircleServer />

- When the Appcircle server is healthy again, delete the backup. It still holds the old keys and the other secrets of the server.

```bash
rm ./projects/spacetech/generated-secret.yaml.bak
```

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

The certificates and the private keys stay in the `generated-secret.yaml` file. If you turn data store TLS on again, the Appcircle server uses the same certificates. To get new ones, delete the `dataStoreTls` section as shown in [Reissue the Certificates](#reissue-the-certificates) before you turn it on.

<NeedHelp />
