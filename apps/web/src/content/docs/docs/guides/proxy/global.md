---
title: "Global proxy settings"
description: "Set the app-wide proxy and see which proxy setting a request uses."
---

Behind a corporate proxy, set it once in Settings and every request uses it. A collection or a single request can still go through a different proxy.

The app-wide proxy also carries Pirlo's own connections: AI connections and the Pirlo agent, secret managers, API specs fetched from a URL, MCP sign-in, OAuth 2.0 token calls and update checks. With **Off** and **System** they follow the `HTTP_PROXY`, `HTTPS_PROXY` and `NO_PROXY` environment variables, as they did before, and connect directly when none is set.

## Global modes

Open **Settings -> Proxy** and choose:

![Global proxy configured in Pirlo Settings](../../../../../assets/screenshots/settings-proxy.png)

| Mode | Behavior |
|------|----------|
| **Off** | Requests connect directly and ignore the environment proxy variables. Pirlo's own connections still follow them. |
| **On** | Use the custom HTTP, HTTPS, or SOCKS5 proxy configured below. |
| **System** | Use the standard `HTTP_PROXY`, `HTTPS_PROXY`, and `NO_PROXY` environment behavior. |

When **On** is selected, Pirlo requires a hostname. If it is blank, requests fail instead of silently going direct.

For a custom proxy, configure:

- **Protocol**: HTTP, HTTPS, or SOCKS5.
- **Hostname**: without a URL scheme.
- **Port**: `0` uses the protocol's normal URL behavior; SOCKS5 defaults to `1080`.
- **Auth**: optional username and password.
- **Proxy Bypass**: hosts that must connect directly.

The global proxy password is kept only in the running app. Pirlo deliberately removes it from persisted preferences and all-data backups, so you must enter it again after restarting Pirlo or restoring a backup.

## Precedence

Pirlo resolves proxy configuration in this order:

1. A non-empty proxy URL explicitly set on the request.
2. A collection proxy URL inherited by a request that has not overridden that setting.
3. The app-wide proxy under **Settings -> Proxy**.

Clearing the proxy field on a request marks that field as a request override. The request then skips the collection proxy and falls back to the app-wide setting. Click **Reset** in the request Settings tab to clear its override markers and inherit collection defaults again.

:::note
Pirlo does not have a `direct://` per-request value. To connect directly, remove request and collection proxy URLs and set the global mode to **Off**.
:::

## See also

- [Bypass rules](/docs/guides/proxy/bypass/)
- [Collection and request proxies](/docs/guides/proxy/request-proxy/)
- [Proxy](/docs/guides/settings/proxy/)
