---
title: "vhttpd Workbench 0.6.2：内置 Runtime 0.9.10，更新来源路由与 HY2 出口"
date: 2026-12-30T00:59:03Z
category: "产品发布"
tags: ["vhttpd", "Workbench", "网关", "HY2", "应用部署"]
productTag: "#vhttpd"
productColor: "emerald"
readTime: "3 分钟阅读"
description: "macOS 和 Linux 工作台随包提供 Runtime 0.9.10，将来源网段、地域路由及 HY2 多流复用带入本地运行环境；Windows 运行包仍需独立安装。"
permalink: "blog/vhttpd-desktop-v0-6-2-503248476"
---

2026 年 12 月 30 日，vhttpd Workbench 0.6.2 正式发布。

继 0.6.1 将应用网络出口管理和环境路由配置带入工作台之后，这次更新的重点是桌面发行包与 Runtime 0.9.10 的同步。macOS 和 Linux 用户安装新版 Workbench 时，可直接获得随包提供的新运行时，不必为本地环境另行下载 Runtime。

## 本地网关：按来源组织流量

Runtime 0.9.10 支持在 HTTP 网关中结合域名后缀、来源 IP 网段、国家或地区设置路由。例如，可以为内部管理入口设定允许的网段，为帮助页面按地域选择不同的服务，也可以将普通请求继续交给公共入口。国家或地区匹配需要自行提供并校验本地 Country MMDB 数据库，安装包不会自动下载它。

管理端的路由试算可以用于检查匹配原因。入口经过反向代理时，需要明确哪些代理节点可信；试算填写的是直接对端地址，模拟代理链则另填 X-Forwarded-For。试算并不代替实际请求验证。

对于应用的 HY2 出口，新运行时可以通过同一个 QUIC 连接承载多个请求流，并依据网络就绪事件和超时推进收发。这样可以减少每个并发请求单独建立连接的开销，但不是对所有网络环境的性能保证。

这些是 Runtime 层的能力，不等于 Workbench 新增了对应每一种配置项的可视化表单。远端环境也需要独立确认 Runtime 版本。

## 升级前检查网关配置

如果已在使用来源相关的路由或响应缓存，建议重点核对两处：

- **拒绝规则**：无法识别来源的请求会继续匹配后续规则。为受限路径设定明确的拒绝规则，并保留应用自身的权限校验。修改可信代理配置后需要重启相应监听器。
- **缓存分区**：同一路由匹配到的相同资源默认可在不同来源之间共享。上游如果根据 IP 或地区返回不同内容，应显式设置 `vary = ["source_ip"]` 或 `vary = ["source_country"]`，或关闭该路由的缓存。显式来源维度无法确定时，运行时跳过缓存读写。

详细规则见 [Runtime 0.9.10 更新](https://guweigang.com/blog/vhttpd-v0-9-10-502488114/) 和本版本的[来源路由文档](https://github.com/guweigang/vhttpd/blob/desktop-v0.6.2/docs/gateway-source-routing.md)。

## 下载与安装

本次发布覆盖四种平台包：

- **macOS**：Apple Silicon（arm64），macOS 15 及以上。
- **Linux**：amd64、arm64，解压后使用包内启动脚本。
- **Windows**：amd64 便携 ZIP，保留随包资源、工具和 DLL；本地 vhttpd Runtime 需要单独下载。

三端无需预先安装 V、Node 或编译环境。macOS 发布包采用临时签名（ad-hoc），没有 Developer ID 签名或 Apple 公证；应先校验下载文件，再依照系统的正常安全确认流程打开。

本次发布附带 macOS 15.8.3 和 26.7.3 的自动化验收记录，覆盖干净用户环境中的运行、模板创建、发布与重启、历史恢复等操作。通过的是这些运行验收用例，浏览器下载后的 Gatekeeper 放行和 Finder 首次启动交互并未在该验收中验证。

[正式发布与下载](https://github.com/guweigang/vhttpd/releases/tag/desktop-v0.6.2) · [完整变更](https://github.com/guweigang/vhttpd/compare/desktop-v0.6.1...desktop-v0.6.2) · [独立 Runtime 0.9.10](https://github.com/guweigang/vhttpd/releases/tag/v0.9.10) · [中文安装说明](https://github.com/guweigang/vhttpd/releases/download/desktop-v0.6.2/INSTALL-zh.txt) · [SHA256SUMS](https://github.com/guweigang/vhttpd/releases/download/desktop-v0.6.2/SHA256SUMS) · [macOS 验收记录](https://github.com/guweigang/vhttpd/releases/download/desktop-v0.6.2/vhttpd-workbench-macos-arm64-0.6.2-acceptance.json)
