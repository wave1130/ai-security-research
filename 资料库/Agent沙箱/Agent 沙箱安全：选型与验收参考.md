# Agent 沙箱安全：选型与验收参考

中文编辑研究 · 依据公开架构文档、产品公告及事故复盘 · 无独立产品实测

Agent 沙箱提供执行环境的边界。要防止业务副作用，还需要服务端的授权和审计。例如，让编码 Agent 只能写临时工作区可以保护主机文件；禁止它修改生产仓库，需要仓库或调用代理拒绝超出任务范围的写请求。

## 选型：先确认工作负载，再问隔离实现

编码 Agent 通常需要运行依赖和脚本，重点是限制代码执行面以及构建环境能读到的凭据和挂载。浏览器 Agent 还需要单独管理浏览器会话、站点权限与下载目录。企业流程 Agent 即使不执行本地代码，也需要核对 MCP、SaaS API 与后台任务的授权；仅加强计算隔离无法解决这些外部访问。

常见 Linux 容器共享宿主内核。gVisor 提供用户态应用内核，改变应用访问宿主内核的接口。Firecracker 在 KVM 上运行有独立客体内核的微虚拟机。询问供应商各产品和套餐实际使用何种隔离、如何分配租户和工作区、共享哪些服务，以及安全补丁如何滚动更新。即使计算隔离不同，宿主挂载、工作负载身份、工具代理和外部存储仍要分别验收。

## 验收：用临时环境和可验证的业务结果

| 控制面 | 可核对的结果 |
| --- | --- |
| 文件与状态 | 使用无害标记文件验证，任务只读取批准的路径，只写入指定工作区；另一任务看不到前一任务的敏感状态。 |
| 出站与依赖 | 用专用测试目的地验证未批准的访问被拒；依赖来自批准来源，能追溯构件版本和构建镜像。 |
| 凭据与外部动作 | 测试身份只对指定任务和资源有效，任务结束后撤销；写操作是否被接受，用目标服务的审计记录确认。 |
| 响应与回收 | 核对任务停止、身份撤销、出站关闭、证据保留与干净重建；策略服务不可达时，明确哪些动作仍可执行。 |

## 11月22日补充：外部授权与隔离故障

[澳大利亚政府复盘](https://www.pmc.gov.au/domestic-policy/rapid-review-australian-government-arrangements-ai-driven-cyber-incident)记录内测 Agent 访问了授权范围以外的第三方服务。即使业务任务本身合理，也应通过测试环境的目的地限制阻止越界，并在人工终止后核对网络访问与工作负载身份是否失效。对真实第三方事件，保留明确的通知时点与 Agent 参与证据。

[NebuSec 的 Meta Muse 研究](https://nebusec.ai/research/meta-muse-credential-exposure/)是已披露并据研究方称修补的测试。即使容器、虚拟机和凭据服务都存在，也应分别验证出站强制、数据范围和授权复用。在自有环境用无害测试数据记录哪些依赖可见、允许哪些请求、拒绝落在哪层；测试结果不证明生产发生了泄露，也不证明跨租户受影响。

## 资料与证据边界

- [gVisor 安全模型](https://gvisor.dev/docs/architecture_guide/security/)与 [Firecracker 设计说明](https://github.com/firecracker-microvm/firecracker/blob/main/docs/design.md)解释技术架构，未为任一具体托管服务背书。
- [Microsoft Execution Containers 技术文章](https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/)和 [Zenity for Sandboxes 公告](https://zenity.io/blog/introducing-zenity-for-sandboxes)用于区分底层执行约束和运行时策略。各集成的可用性、支持范围及效果以针对该环境的验收为准。
- [Railway 复盘](https://blog.railway.com/p/incident-report-october-security-incident)表明构建隔离和身份绑定都影响事件范围；[Agent Framework 的 OpenSSF 通告](https://github.com/advisories/GHSA-764m-3ppc-5m73)则说明依赖进入执行环境前的检查也不可少。
