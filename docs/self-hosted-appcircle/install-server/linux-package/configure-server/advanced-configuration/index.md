---
title: Advanced Configuration
description: Secure and optimize your self-hosted Appcircle instance with advanced configuration settings.
tags:
  [
    advanced configuration,
    security,
    system optimization,
    ldap brute force protection,
    cache size configuration,
    dmz,
    enterprise app store,
    testing distribution,
  ]
---

# Advanced Configuration

The Advanced Configuration section is designed to provide additional security measures and system optimization options for your self-hosted Appcircle instance. It ensures that your setup is not only tailored to your needs but also secure and efficient.

### [LDAP Brute Force Protection](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/ldap-brutefore)

Protect your system against unauthorized access attempts with LDAP Brute Force Protection. This feature secures your LDAP authentication process against attackers trying multiple password combinations to gain access to your system.

### [Cache Size Configuration](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/cache-size-configuration)

Optimize your server's performance by configuring the cache size. This setting allows you to determine the amount of data your server caches, which can speed up processing times and improve overall efficiency.

### [Command-Line Interface (CLI) Configuration](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/appcircle-cli)

Customize the CLI to suit your workflow needs. This includes setting up environment variables, enabling specific commands, and configuring access permissions for a streamlined command-line experience.

### [Service Memory Limits](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/memory-limits)

See the memory limit and reservation of each Appcircle server service, how many services the server runs, and how to change the memory of a service.

### [Container Engine Network Subnet](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/container-engine-network-subnet)

Learn how to configure the network subnets of the container engine for the Appcircle server and Appcircle DMZ server.

### [Dedicated Redis Port](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/redis-dedicated-port)

Give Redis its own port on an HTTPS Appcircle server. This removes an internal proxy hop on port `443` so the server handles more traffic under high load, and requires updating the Redis endpoint of your Appcircle runners.

### [Data Store TLS](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/data-store-tls)

Encrypt the connections from the Appcircle server services to MongoDB, PostgreSQL and MinIO with TLS, using an internal CA that the Appcircle server creates. Covers the requirements, turning it on and off, and reissuing the certificates before they expire.

### [Enterprise App Store and Testing Distribution in DMZ](/self-hosted-appcircle/install-server/linux-package/configure-server/advanced-configuration/store-dist-dmz)

Securely distribute and test enterprise applications by placing your app store and testing environment in a DMZ (Demilitarized Zone). This configuration isolates testing from production, enhances security by acting as a buffer against external threats, and streamlines deployment processes.