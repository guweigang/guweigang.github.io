---
title: "vhttpd Workbench 0.6.1：在工作台管理应用出口与环境路由"
date: 2026-12-29T02:40:59Z
category: "产品发布"
tags: ["vhttpd", "Workbench", "网络出口", "网关", "应用部署"]
productTag: "#vhttpd"
productColor: "emerald"
readTime: "4 分钟阅读"
description: "Workbench 增加应用出口配置、健康监控、网关路由预览迁移和通用 Relay 远端目标，进一步打通环境配置与应用发布。"
permalink: "blog/vhttpd-desktop-v0-6-1-501774667"
---

2026 年 12 月 29 日，vhttpd Workbench 0.6.1 正式发布。

0.5.0 将域名路由和凭据配置带进工作台；这次在此基础上进一步完善应用的网络出口、网关配置和远端环境管理。对需要同时管理本地开发、远端运行实例和多个应用的开发者来说，工作台的价值不仅是启动服务，更是让目标环境的配置、变更和实际运行状态有统一入口。

## 应用网络出口：能配置，也能看到运行状态

在应用变量管理的「网络出口」中，可以新建或编辑 HY2、HTTP、SOCKS5 出口档案，管理加密凭据，再为具体应用配置有序路由。这些规则可以调整优先级，并用目标 URL 预览匹配结果。

新版还增加主备出口的健康状态：查看最近探测时间、HTTP 状态、耗时、连续失败次数和切换记录。管理员不必仅凭应用报错猜测网络问题来自哪里。

这里有两类反馈需要区分：

- 规则预览回答「这条请求将选择哪个出口」，它不测试实际网络是否可达。
- 健康探测回答「指定地址经该出口能否到达」，它不等同于应用登录、数据同步或其他业务操作成功。

出口档案与规则保存在目标环境的加密存储中；按应用安装身份隔离规则。轮换共享出口凭据会影响引用它的各个应用，操作前应看清引用范围。网络出口监控需要目标 Runtime **0.9.9** 且启用 HY2 与凭据保险库。旧版进程级 HY2 配置须先迁移，再升级目标运行包。

## 网关：把环境配置与应用源码分开

同一个应用在测试与生产环境的域名、端口、证书及上游地址往往不同。如果每次应用源码更新都覆盖这些配置，部署一次新版本就可能改变现有流量路径。

Workbench 0.6.1 支持按已安装网关编辑环境路由，并在部署计划中预览、迁移相关配置。目标环境保留自己的监听和证书设置，受管路由可独立变更。旧版单文件网关在明确的路由发布或应用更新事务中迁移；查看列表和预览本身不会修改活动配置。

对于外部 HTTP/HTTPS 代理，还可以按路由设置读取超时。例如长耗时的 API 与普通短请求不必共享同一个值。旧客户端遇到已经设置读取超时的路由，仍可读取，但不兼容的整表写入会被拒绝。对于不能完整表达的路由，支持这一机制的 Runtime 返回只读快照，避免一次表单保存抹掉已有设置。

发布之前应检查预览差异、重启范围及目标环境；遇到手工配置冲突或版本变化，先重新读取和核对，而不是强行覆盖。

## 远端目标与日常操作

Workbench 新增通用 Relay（Token 鉴权）远端目标协议及托管环境界面，并完善环境与运行时操作分组。网关增加欢迎页兜底及 DNS 解析器选项，桌面弹窗的本地化操作和告警样式也得到改进。

这些能力使开发与管理入口更加集中。远端接入仍需正确配置目标和鉴权，不能将能看到远端环境等同于已部署或已获得全部访问权限。

## 下载与升级

本次提供以下桌面包：

- macOS：Apple Silicon（arm64）；发行说明提示没有 Apple 签名或公证。
- Linux：amd64、arm64。
- Windows：amd64 ZIP。

Workbench 与 Runtime 是不同的发行线。下载桌面包不会自动让已有远端实例获得新版能力，使用网络出口和网关新功能前需要核对对应运行包及配置。旧 HY2 部署应先完成迁移和备份；仍在使用旧静态文件运行包的实例也应优先纳入 v0.9.8 以来的安全更新。

[正式发布与下载](https://github.com/guweigang/vhttpd/releases/tag/desktop-v0.6.1) · [完整变更](https://github.com/guweigang/vhttpd/compare/desktop-v0.5.0...desktop-v0.6.1) · [网络出口配置文档](https://github.com/guweigang/vhttpd/blob/desktop-v0.6.1/docs/workbench-egress.md) · [网关路由与迁移说明](https://github.com/guweigang/vhttpd/blob/desktop-v0.6.1/design-docs/GATEWAY_ENVIRONMENT_ROUTES.md) · [安装说明](https://github.com/guweigang/vhttpd/releases/download/desktop-v0.6.1/INSTALL-zh.txt) · [SHA256SUMS](https://github.com/guweigang/vhttpd/releases/download/desktop-v0.6.1/SHA256SUMS)
