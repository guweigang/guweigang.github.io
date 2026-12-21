---
title: "数据库原生 AI 周报 02：业务知识走向开放，分析成果走向复用"
date: 2026-12-21
category: "架构演进"
tags: ["数据库原生 AI", "DB Agent", "Notebook", "语义层", "研究周报"]
productTag: "AI Data Studio"
productColor: "blue"
description: "Unity Ontology 开放 MCP，Hex 推进应用模板和 dbt 语义导入，Snowflake 与 BigQuery 强化数据 Agent 的治理和持续改进。"
permalink: "blog/2026/12/21/database-native-ai-weekly"
---

**第 02 期｜观察窗口：2026 年 12 月 14 日—20 日（北京时间）**。日期沿用厂商发布记录，未进行实际产品测试；GA 指厂商正式发布，分批推出不代表所有账户即时可用。

## 一、本周核心结论

上周的核心命题是“从生成 SQL 到管理可执行的业务知识”。本周进一步出现三个可以验证的方向：业务语义层开始独立于特定 Agent；AI 生成的应用从一次性产物变为团队可复用、可刷新、可分发的资产；执行控制从粗粒度授权走向按工具、身份、语句和风险分级。最值得关注的不是又多了一个数据聊天入口，而是**业务知识与执行成果能否跨模型、跨人员、跨会话复用**。这是基于产品更新的推断，而不是市场份额或用户付费数据已证实的结论。

## 二、重要动态及一手证据

### 1. Databricks：Unity Ontology 对外开放，业务上下文成为独立服务

**12 月 16—17 日｜正式发布及已公布的功能。** Ontology Manager 于 16 日 GA；17 日 Genie Ontology 更名为 Unity Ontology，并开放 MCP 工具，外部 Agent 可以获取业务上下文，也能提交新的知识草稿。调用以调用者权限运行。更名本身不是新本体产品，真正增量是跨 Agent 的访问与知识回写。16 日发布日志同时描述受治理的业务概念 Pages。

启示：语义知识不应绑定某个模型或聊天产品。知识提炼与知识生效必须分离，草稿、人工审核、版本和适用域是重要边界。开放 MCP 也会带来对语义层可移植性和差异化的竞争。

来源：[Databricks 12 月平台发布日志](https://docs.databricks.com/aws/en/release-notes/product/2026/december)。

### 2. Hex 4.0：应用模板、定时工作和模型路由

**12 月 15 日｜已开放的 Beta 平台能力。** 管理员可为用户组默认启用 4.0；团队可以把应用发布成模板，4.0 补充共享密钥、定时刷新、任务、导出及 MCP/CLI 集成。自动模型路由另处于 Beta；厂商内部早期试验报告单次 Agent 运行成本中位数降低超过 80%，不能外推为一般客户的实际节省。4.0 整体仍是 Beta，发布前评审、写回数仓等仍在路线图上。

启示：模板将已验证的逻辑变成后续用户的起点，减少重复生成；成本优化应优先考虑能否跳过推理，而非只换便宜模型。模板也不是单纯复制聊天历史，应包含参数、依赖、权限与版本。

来源：[Hex 12 月 15 日 Changelog](https://learn.hex.tech/changelog/2026-12-15)、[4.0 Beta 路线图（12 月 15 日更新）](https://learn.hex.tech/docs/hex-4-0/beta-roadmap)。

### 3. Hex：dbt v2 语义模型导入与同步

**12 月 17 日｜已发布。** Hex 通过 Apache Ossie 开放语义标准转换 dbt v2 模型，生成自己的语义项目；数据浏览器可查看维度、指标及模型。后续同步通过 Context Sync、CLI 或 GitHub Action 完成。

启示：语义层的竞争可能从“谁有编辑器”转向“谁能复用已有语义资产”。导入不等于完整双向互操作，需要实测复杂指标、Join 粒度、时间维度及权限是否保真。

来源：[Hex 12 月 17 日 Changelog](https://learn.hex.tech/changelog/2026-12-17)。

### 4. Databricks：可交互 Artifact 与 Agent 发布治理

**12 月 18 日｜混合成熟度。** Genie One 增加交互式 MCP Apps；其 Artifact 仪表盘和实时数据能力为 Beta，实时指标视图在打开时按查看者权限查询。Genie Agents API 已 GA，可用 Terraform 管理；Agent 新增共享 MCP 工具审批偏好，Agent Overview 提示分享前尚需完成的检查。平台同日开放账户级 MCP 管理 API，17 日起网关使用记录延迟由约一小时缩短至通常数分钟。

启示：结果交互、工具执行、用户身份、运行观测正在形成同一条链路。动态查询不能直接等同于可复现；需要保存执行参数、数据时点及代码版本。MCP Apps 是交互协议而不是完整 Notebook 运行时。

来源：[AI/BI 与 Genie One 12 月 18 日发布日志](https://docs.databricks.com/aws/en/ai-bi/release-notes/2026)、[平台发布日志](https://docs.databricks.com/aws/en/release-notes/product/2026/december)。

### 5. Snowflake：Adaptive RSS 默认只读、超出范围询问

**12 月 14 日｜预览。** CoCo 在 Snowsight 中引入 Adaptive Restricted Session Scope，当前聊天默认限制在数据读取；超出范围的 SQL 需要确认，且不能突破用户角色或管理员设定的范围。CoCo Desktop、CLI 等支持尚未发布。

启示：授权不应以“每条 SQL 都问”或“全部放行”为二选一。对普通只读查询、敏感读取、写操作、DDL、外部调用分别制定策略；确认只代表用户意图，不能扩张数据库权限。

来源：[Snowflake Adaptive RSS 发布说明](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-14-coco-adaptive-preview)。

### 6. Snowflake：Streamlit 应用通过私有连接嵌入外部页面

**12 月 14 日｜GA。** 外部页面能够经账户私有端点加载 Streamlit in Snowflake 应用。应用容器自身的出站连接不会因此自动私有化，仍需独立配置。

启示：数据应用的交付价值包括能否进入企业现有业务入口，以及部署与数据访问是否满足安全约束。私有连接不是完全离线或本地部署，也不是新的开源许可。

来源：[Snowflake 官方发布说明](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-14-sis-embedding-private-connectivity-ga)。

### 7. BigQuery：数据 Agent 推荐中心

**12 月 16 日｜GA。** Conversational Analytics Agent 编辑器新增 recommendation hub，允许人员审阅并应用系统生成的建议，覆盖 Agent 指令、知识源、已验证查询和术语表，目标是改善准确率及覆盖度。

启示：知识库不仅要被检索，还要有维护反馈回路：真实问题→发现知识缺口→形成候选变更→审阅→回归评测。官方未提供足以证明跨行业准确率提升的量化数据。

来源：[BigQuery 官方发布日志](https://docs.cloud.google.com/bigquery/docs/release-notes)（12 月 16 日条目）。

### 8. LangGraph：Checkpoint 一致性与反序列化限制

**12 月 14—18 日｜开源版本发布。** 14 日发布 checkpoint 4.4.0 及 checkpoint-conformance 0.0.3；16 日 checkpoint 4.4.1 修复旧式构造器的允许模块限制，核心 1.3.4 同日发布；18 日核心 1.3.5 与 prebuilt 1.2.0 发布。这里最具设计价值的是持久化组件的一致性测试与反序列化约束，而非版本号本身。没有证据显示这些版本提供了跨数据库事务回滚或完整业务审计。

来源：[LangGraph GitHub Releases](https://github.com/langchain-ai/langgraph/releases)。

## 三、技术路线对比与未来数据工作方式

| 体系 | 控制的核心资产 | 本周实质变化 | 边界 |
| --- | --- | --- | --- |
| Databricks | 治理的本体、指标及 Agent | 外部 MCP、Artifact、审批和 API | 云平台耦合；部分 Beta |
| Hex | 分析过程、应用与语义项目 | 模板、定时、dbt 导入 | 4.0 Beta；复杂语义保真未实测 |
| Snowflake | 数据权限与应用交付 | 自适应只读控制、私有嵌入 | 私有网络不等于本地运行 |
| BigQuery | Agent 知识维护 | 人审的知识改进建议 | 不等于自动正确学习 |
| LangGraph | 状态持久化与执行框架 | 一致性与反序列化约束 | 不负责数据库业务事务 |

传统的数据生产主要依靠人工维护定义、分析和报表。新的工作方式可能是：在已有语义知识下探索，验证后把 SQL 与代码封装成可复用的应用或 Notebook，按授权身份运行、定时刷新、记录执行，再用真实问题和失败结果反馈知识变更。数据知识、确定性程序和概率性模型应该各司其职。特别需要区分三种复现：原始记录重放、同版本逻辑重新执行、重新调用模型推理；它们的结果与安全含义不同。

## 四、商业化观察与研究边界

本周商业化信号是应用模板降低重复推理成本、模型路由试图提高单位算力产出，以及私有网络嵌入拓展受限企业部署场景。这些不是明确价格下调；未核验到足以单列的重大定价、开源许可证或本地部署模式变更。已查看 marimo 官方 Releases、DBeaver 与 TablePlus 的发布日志，未发现本观察窗口内足以独立报道的更新（截至所见页面）。未能核验独立 Jupyter/JS Notebook 领域新的重大版本；中国市场和小型项目覆盖有限。本期没有实测各厂商权限、性能和成本，也不将功能相似性当作已形成的竞争优势。

补充来源：[marimo Releases](https://github.com/marimo-team/marimo/releases)、[DBeaver Ultimate Release Notes](https://dbeaver.com/dbeaver-ultimate-release-notes/)、[TablePlus Changelog](https://tableplus.com/blog/2017/02/changelogs.html)。

## 五、对数据库原生 AI 应用的设计启示

可以用一个统一的设计问题检验这些趋势：同一份业务语义与可执行分析成果，能否由不同 Agent、不同用户在各自权限下复用？开放的语义接口、可参数化的 Notebook、带版本的模板及执行证据是值得验证的方向。比较纯 Agent、模板复用与无模型的确定性运行路径时，分别记录首次交付时间、重复运行成本、业务正确率及权限越界率；只有真实任务中出现优势，才能认为设计有效。
