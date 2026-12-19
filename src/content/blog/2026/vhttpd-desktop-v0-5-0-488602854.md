---
title: "vhttpd Workbench 0.5.0：在工作台配置网关，看清配置何时生效"
date: 2026-12-19
category: "产品发布"
tags: ["vhttpd", "Workbench", "网关", "配置发布"]
productTag: "#vhttpd"
productColor: "emerald"
readTime: "3 分钟阅读"
description: "Workbench 加入域名路由和凭据配置界面，提供 macOS、Linux、Windows 正式下载包。"
permalink: "blog/vhttpd-desktop-v0-5-0-488602854"
---

给一个应用加域名，真正要确认的不只是表单保存了没有，而是这个域名指向哪个应用、运行中的实例用的又是哪份配置。vhttpd Workbench 0.5.0 把域名路由和凭据配置带进了工作台：可以在界面里给域名选目标，也可以查看哪些应用引用了某份凭据。

## 保存、发布和生效是三回事

新建一个 vjsx HTTP 或 JSON API 示例，可以走完一条完整的本地流程：启动项目，在浏览器 Admin UI 修改配置，先保存并校验，再发布。校验会检查主配置和引用的配置文件；如果这次改动需要重启，桌面端会显示“待重启生效”。点“重启并生效”后，工作台会检查新配置是否生效。需要退回时，可以从版本历史检查差异、恢复之前生效的版本。

这适合先在本地试一条路由、确认改动和回退办法，再把同样的工作流程用到自己的项目。想了解请求经过网关后怎么处理，可以接着读[这篇 Pipeline 说明](https://guweigang.com/blog/vhttpd-pipeline/)。

## 下载前，先看平台和运行包

- **macOS：** Apple Silicon，macOS 15 或更高版本。这次的包没有 Developer ID 签名，也未经过 Apple 公证；首次打开可能被 Gatekeeper 拦截。请按该版本的安装说明操作，不要关闭系统安全检查。
- **Linux：** 提供 amd64 和 arm64 归档，按机器架构选择。
- **Windows：** 提供 x64 ZIP。解压后保留配套目录和 DLL；Windows 上给本地项目使用的 vhttpd 运行包需要单独下载。

桌面包本身不要求安装 V、Node 或编译工具。发布 CI 验收覆盖解包启动和配置发布、重启生效等流程；macOS 还公开了 15 和 26 的运行记录，但没有覆盖从浏览器下载后经 Finder 首次打开的放行步骤。这里发布的是 **Workbench 0.5.0 桌面端**，不是 vhttpd Runtime 的同号版本。

[查看正式发布与各平台下载](https://github.com/guweigang/vhttpd/releases/tag/desktop-v0.5.0) · [安装说明](https://github.com/guweigang/vhttpd/releases/download/desktop-v0.5.0/INSTALL-zh.txt) · [SHA256SUMS](https://github.com/guweigang/vhttpd/releases/download/desktop-v0.5.0/SHA256SUMS) · [发布 CI](https://github.com/guweigang/vhttpd/actions/runs/50408224682)
