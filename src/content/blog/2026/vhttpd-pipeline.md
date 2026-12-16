---
title: "都在一个进程里，为什么还要绕一趟 127.0.0.1？"
date: 2026-12-17
category: "架构演进"
tags: ["vhttpd", "Pipeline", "反向代理", "HTTP"]
productTag: "#vhttpd"
productColor: "emerald"
readTime: "5 分钟阅读"
description: "沿着一条订单请求看 vhttpd 的 Pipeline 如何在进程内转发，为什么目标应用还要再匹配一次，以及什么时候仍然需要反向代理。"
permalink: "blog/vhttpd-pipeline"
callout:
  name: "vhttpd"
  tagline: "应用服务器与网关运行时"
  description: "用 TOML 声明监听器、请求匹配条件和应用策略，在同一个网关下接入本地应用与外部 HTTP 服务。"
  url: "https://github.com/guweigang/vhttpd"
  buttonText: "查看 GitHub 源码 →"
---

假设你在一台服务器上跑了两个应用。网关负责 HTTPS，订单 API 监听在 `127.0.0.1:18081`。把网关的 `/api/*` 代理到这个端口，大概是我们最熟悉的部署方式。

现在把两个应用都装进同一个 vhttpd 进程。再看这份配置，就有点奇怪了。

网关刚刚解析完一条 HTTP 请求，已经知道客户端要访问 `/api/orders`，也知道订单应用在哪里。接下来，它把请求重新编码，写进一条本机 TCP 连接。连接的另一头，还是刚才那个进程，再把 HTTP 请求解析一遍。

即便复用了上游连接，这一来一回的编解码也还在。

**既然订单应用就在当前进程里，能不能把手上的请求直接交给它？**

## 交给谁，决定了能省掉哪一步

最直观的做法是直接调用订单处理函数。但如果这么做，原来写在 API 入口的请求头校验由谁来执行？只允许 GET 的规则还算不算数？以后订单应用增加一条路由，网关是不是也要跟着改？

在 vhttpd 里，我们把这次交接放在监听器的请求入口。网关只决定哪个应用接手，应用自己决定如何处理。

一条 Pipeline 描述请求从哪里进来，满足什么条件，经过哪些处理，最后交给谁。看下面这段 V2 TOML，最值得留意的是最后一行。

```toml
[[pipelines]]
id = "gateway.api"
group = "gateway"
ingress = "listener:gateway"
match.hosts = ["example.test", "example.test:18080"]
match.paths = ["/api", "/api/*"]
egress = "listener:api"
```

这里的 `api` 是目标监听器的 ID。vhttpd 在当前运行计划里就能找到它。Forward 沿用原来的连接和请求上下文，直接进入目标监听器的请求管线，省掉了中间那次 HTTP 通信。

还有一个容易忽略的细节。网关匹配了 `/api/*`，订单应用拿到的路径仍然是 `/api/orders`。如果你在应用里只配了 `/orders`，就会遇到一个看起来很奇怪的 404。

## 我更关心那次 403

为了看清楚交接发生在哪里，我们先把业务代码拿掉。订单应用只返回一行固定文本，再加一条很简单的策略，要求请求带上 `X-Client: demo`。这个请求头仅用来演示策略执行，任何客户端都可以自行填写。

```toml
[policies.security.client]
required_headers.x-client = "demo"

[adapters.orders]
kind = "fixed-response"
options.status = "200"
options.body = "local orders"

[[pipelines]]
id = "api.orders"
group = "api"
ingress = "listener:api"
match.methods = ["GET"]
match.paths = ["/api/orders"]
policies = ["policy:security/client"]
egress = "adapter:orders"
```

注意这两段配置衔接的地方。上一条 Pipeline 的 `egress`，恰好是下一条 Pipeline 的 `ingress`。

要在本机试一下，把下面这段放到文件开头，依次接上前面两段配置，保存为 `pipeline.toml`。为了把证书和域名解析排除在实验之外，这里两个入口都用明文 HTTP。

```toml
version = 2

[listeners.gateway]
protocol = "http"
transport = "tcp"
host = "127.0.0.1"
port = 18080

[listeners.api]
protocol = "http"
transport = "tcp"
host = "127.0.0.1"
port = 18081
```

用支持 Forward 的 vhttpd 执行 `./vhttpd --config pipeline.toml`，另开一个终端，连发三次请求。

```sh
# 通过网关，200，正文为 local orders
curl -i -H 'Host: example.test' -H 'X-Client: demo' http://127.0.0.1:18080/api/orders

# 通过网关，去掉请求头，403
curl -i -H 'Host: example.test' http://127.0.0.1:18080/api/orders

# 绕过网关，直接访问 API，仍然是 403
curl -i http://127.0.0.1:18081/api/orders
```

第一次请求走通，只能说明我们拿到了订单应用的响应。第二次请求更有意思。域名没变，路径没变，网关的规则也没有要求任何额外的请求头。这个 403 恰好告诉我们，**订单应用的策略确实执行了**。

第三次请求也解释了为什么我倾向于把业务鉴权放在目标应用。Forward 不用连接 18081，API 监听器自己依然会绑定这个端口。本机其他进程可以直接访问它。

## 同一台机器上，还可能有另一个进程

假设旧的订单系统还跑在 `127.0.0.1:18082`，由一个独立进程提供 HTTP 服务。我们想先把它接到同一个域名下，保留 `/legacy/orders`，等新接口稳定了再做迁移。

这次就需要 Proxy 了。给刚才的配置追加下面几段，重启 vhttpd。

```toml
[engines.backend]
kind = "proxy"
upstream = "http://127.0.0.1:18082"
preserve_host = true

[adapters.backend]
kind = "http-handler"
engine = "engine:backend"

[[pipelines]]
id = "gateway.legacy"
group = "gateway"
ingress = "listener:gateway"
match.hosts = ["example.test", "example.test:18080"]
match.paths = ["/legacy", "/legacy/*"]
egress = "adapter:backend"
```

如果手边没有旧系统，可以在另一个终端用 Python 临时模拟一个。

```sh
root=$(mktemp -d)
mkdir "$root/legacy"
printf 'remote orders\n' > "$root/legacy/orders"
python3 -m http.server 18082 --bind 127.0.0.1 --directory "$root"
```

再从客户端访问网关，响应正文应该是 `remote orders`，运行 Python 的终端里也会多一条访问记录。

```sh
curl -i -H 'Host: example.test' http://127.0.0.1:18080/legacy/orders
```

收到 `GET /legacy/orders` 后，HTTP Handler 调用 Proxy 引擎，向 18082 发起独立的 HTTP 请求。旧系统会看到完整的路径和客户端原来的 Host。将来把旧系统搬到另一台机器，只要它仍然接受同样的路径和 Host，改一下 `upstream` 就可以了。

在 [vhttpd 首页](https://vhttpd.dev/#pipeline)可以切换查看这两条请求路径。选用哪一种，关键在于这个问题。

**接手请求的那个监听器，归当前这个 vhttpd 进程管吗？**

## 升级旧网关时，看看 listener 写在哪里

旧版网关配置里也可能有 `listener:api`，容易让人以为早就做了进程内转发。

```toml
[engines.old]
kind = "proxy"
upstream = "listener:api"
```

写在 Proxy 引擎的 `upstream` 里，监听器提供的是本机代理地址，流量依然要走 TCP。写在 Pipeline 的 `egress` 里，才是 Forward。

迁移前还要检查两件事。首先，目标必须是有请求管线的普通 HTTP 业务监听器，控制平面不能作为目标。其次，Forward 入口只支持 `security` 和 `limits` 策略。原来在网关做的路径改写、缓存和响应头处理，需要移到目标管线。目标应用先按完整路径匹配，再按需要改写交给处理器的路径。

如果运行中目标不可用，Forward 会返回 503，也不会自动退回本机代理。

回头再看开头的问题，配置文件里依然有 `127.0.0.1:18081`。这个地址回答的是“谁能从网络访问订单应用”。至于同一个进程里的网关怎么把请求交给它，一行 `egress = "listener:api"` 就够了。
