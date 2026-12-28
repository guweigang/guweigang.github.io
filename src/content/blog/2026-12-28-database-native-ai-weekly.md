---
title: "数据库原生 AI 周报 03：从生成答案到可验证的数据执行"
date: 2026-12-28
category: "架构演进"
tags: ["数据库原生 AI", "DB Agent", "Notebook", "Agent Runtime", "研究周报"]
productTag: "AI Data Studio"
productColor: "blue"
description: "Tabularis、MLflow、Datasette、Fabric Skills 和 Databricks 的新进展，揭示数据操作、权限和运行验证的重要性。"
permalink: "blog/2026/12/28/database-native-ai-weekly"
---

**第 03 期｜观察窗口：2026 年 12 月 21—27 日（北京时间）**。日期沿用发布方标注；未进行产品实测。

## 一、本周核心观察

本周值得关注的变化来自开源桌面数据库工具：Tabularis 将 Notebook 的结果验证与数据库写入控制进一步结合。MLflow 也在将真实运行追踪转化为回归样本，而 Datasette 和 Microsoft 的更新则强调后台任务及工具开放的边界。

这些变化提供了一个待验证的行业判断：数据 AI 的竞争不仅在于能否生成正确答案，还在于能否证明一次业务操作正确、获准且产生了预期影响。

## 二、重要动态及一手证据

### Tabularis v0.38.0：让 Notebook 和数据库操作更可验证

**12 月 23 日｜开源版本发布。**

SQL Notebook 支持结果行数检查，证据不足时给出不确定状态；可导出 SQL 和 Markdown 的 Jupyter 文件，不包含数据连接、参数值和执行结果。MCP 按连接控制访问范围，符合条件的 PostgreSQL 更新或删除请求可预览影响行数及样本，并支持对同次查询的结果分页。MySQL 手动提交模式和基于主键的 JOIN 结果编辑进一步强化数据库工作台的操作性。事务控制台中的结果网格不能直接编辑，预览也不能消除并发风险。

产品启示：可执行 Notebook 与本地 MCP 正在成为开源数据库客户端的常见建设方向；应关注业务任务完成效果，而不是简单比较功能数。

来源：[官方版本文章](https://tabularis.dev/blog/v0380-join-edits-manual-commit-offline-maps)、[Changelog](https://tabularis.dev/changelog)、[官网](https://tabularis.dev/)。

### MLflow 3.19.0：真实 Trace 成为回归样本

**12 月 21 日｜开源版本发布，部分能力实验性。**

支持将实验追踪加入单轮评测数据集、从 Prompt Playground 保存样本，增强会话与追踪查询；Python 问题检测仍是实验功能，自托管需要 SQL 后端、后台任务和模型。工作区资源可见性转为显式读授权，Python 最低版本为 3.11。

产品启示：将真实错误转化为脱敏回归用例，可使数据 Agent 的改进更具证据，而不只是依赖用户印象。Trace 并不等于业务事务回滚。

来源：[GitHub v3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0)。

### Datasette Agent 0.8a0：持久对话与后台权限

**12 月 23 日｜Alpha 预发布。**

CLI 支持将对话持久化至内部 SQLite 数据库；使用同一数据库的 Web 服务可以向发起者展示相应对话。后台 Agent 的工具列表现在遵循其身份对应的权限。PyPI 同日发布 Apache-2.0 软件包，要求 Python 3.11 或以上。

启示：Web、CLI 和后台任务需要共享一致的身份与运行协议。工具暴露权限和实际执行权限必须分别校验。这里是权限修复，而不是已证实的越权执行事件，也不代表完整执行回放。

来源：[GitHub 0.8a0](https://github.com/datasette/datasette-agent/releases/tag/0.8a0)、[PyPI](https://pypi.org/project/datasette-agent/)。

### Microsoft Fabric Skills v0.3.27：显式建模工具白名单

**12 月 24 日 GitHub 发布，版本日志标注 12 月 20 日｜开源版本发布。**

托管 Power BI 建模 MCP 的插件由通配配置改为固定 19 项工具；服务新增工具不再自动暴露给 Agent。本地建模插件及用户自行注册的服务不受影响。允许的工具仍可修改模型及安全角色，不能等同于只读控制。

启示：工具能力扩展不应隐式扩大 Agent 授权，Skills 的版本和可用工具应当明确。

来源：[GitHub Releases](https://github.com/microsoft/skills-for-fabric/releases)。

### Databricks：异步 AI Functions API

**12 月 22 日｜正式发布（GA）。**

异步 API 支持 ai_decide，供外部应用和编排器运行批量工作；Lakeflow 中处理文档、抽取和分类的 AI Function Tasks 仍是 Beta。12 月 21 日 TikTok Ads 托管连接器 GA；22 日 Oracle CDC 连接器 GA。Databricks 分批部署，不能认为所有账户在同日已获得能力。

启示：AI 推理正在成为数据流水线中的处理节点。接口稳定与输出确定是两个不同问题。

来源：[Databricks 12 月发布日志](https://docs.databricks.com/aws/en/release-notes/product/2026/december)。

### LangGraph 1.3.6 / checkpoint 4.4.2

**12 月 22 日｜开源版本发布。**

TranscriptChannel 增加条目检索文本支持，修复通道切换时保留线程消息的问题。这是持久化运行的小幅改进，而非首次实现状态恢复。

启示：历史运行事件与派生检索索引应区分，存储升级需要验证旧记录兼容性。

来源：[GitHub Releases](https://github.com/langchain-ai/langgraph/releases)。

## 三、从结果正确到操作正确

| 层面 | 需要验证什么 |
|---|---|
| 业务知识 | 指标定义、数据粒度、适用范围 |
| 可执行逻辑 | 断言、参数、依赖、结果一致性 |
| 权限 | 用户身份、工具权限、数据库权限 |
| 状态变化 | 事务、并发冲突、幂等和副作用 |
| 运行证据 | 版本、执行记录、回归样本 |

未来的数据工作方式可能不再只是分析和交付报告，而是形成从探索、逻辑固化、验证、审批、执行到回归的闭环。人机协作的关键是让用户能够检查真实操作影响，而不仅仅阅读 Agent 的解释。

审批预览可能过期，Trace 只能记录执行证据，Checkpoint 只能恢复部分运行状态。三者都不能替代数据库事务和业务验证。

## 四、商业化观察与研究局限

本周未核验到重大定价调整、许可证变更或新的部署模式。Tabularis 免费开源和 Datasette Apache-2.0 是现有属性，不是本周变更。在检查的 Hex、Snowflake、BigQuery、marimo、dbt 公开日志中未核验到本周足以单独报道的新增语义层或 Notebook 功能，不重复前期报道。SqlDBM 于 12 月 21 日刊出的[发布记录](https://developers.sqldbm.com/changelog/release-notes-december-1420-2026)覆盖 14—20 日，故不计作本周发生的新发布。

本期主要依据公开官方文档与开源发布记录，尚未实际部署、测试各系统准确率及安全性，市场采用率和中国市场覆盖有限。以上产品趋势属于分析推断，而非已经证实的商业竞争优势。
