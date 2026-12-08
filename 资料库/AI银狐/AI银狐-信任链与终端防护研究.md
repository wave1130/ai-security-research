# AI银狐：AI信任链、软件投递与终端防护

研究更新：2026-12-05。多来源中文解读，非完整翻译；历史事件按原始发布日期记录。

## 研究结论：AI改变了哪一段攻击链？

类型：编辑判断

“AI银狐”在本专题中指向一个研究问题：当用户通过AI寻找软件、Agent拥有下载或执行权限时，银狐相关投递活动怎样进入这条工作流。它不是本研究确认的新恶意软件家族名称，也不是“攻击已全面自主化”的结论。

现有公开材料支持分别观察三种变化：AI产品成为诱饵；外部钓鱼页面经检索或AI结果影响用户决策；研究机构报告或怀疑攻击者用AI提高页面制作效率。另有安全厂商用AI分析和处置银狐，这是防守侧能力。四类证据不能相互替代。

本期材料集中于2026年5月至9月披露的活动，并参照一篇10月更新的生态研究。11月10日是本专题研究更新日，不是这些事件的发生日。本文为多来源中文研究与编辑分析，不是任一报告的全文翻译。

来源：[火绒安全](https://huorong.cn/document/tech/vir_report/2047)；[CNCERT](https://www.cert.org.cn/publish/main/10/2026/20260522113326926111046/20260522113326926111046_.html)；[360](https://www.360.cn/n/13051.html)

## 先分清银狐、攻击分支与恶意软件

类型：来源解读与编辑分析

ThreatBook基于源码和基础设施研究，将银狐解释为多个独立运营者使用共享工具的生态，而非单一组织；该页列出A至E分组。Microsoft对其9月样本仅以中等置信度判断与公开银狐活动一致，没有归因为国家级行为者。

因此，专题按“具体活动／样本／工具／基础设施／来源归因”记录。某台终端出现ValleyRAT，不足以把它和另一篇报道中的操作者、受害规模或动机直接合并；合法远控工具被滥用，也不等于该工具供应商参与攻击。

跟踪时保留每份报告自己的分组名、置信度和观察窗口。基础设施共用与样本相似可作为关联线索，但结论应同时检查配置、投递时间、运营方式和独立遥测。页面更新日期也不能自动当成发现新攻击的日期。

来源：[ThreatBook Research Team](https://threatbook.io/blog/silver-fox-not-an-organization-but-a-tool-uncovering-the-underground-ecosystem)；[Microsoft Security / Defender Experts](https://www.microsoft.com/en-us/security/blog/2026/09/01/counterfeit-installers-system-compromise-tracking-deceptive-software-download-campaign/)

## AI关联证据：哪些可以说，哪些仍待证明

类型：证据分级

第一层是“借AI品牌获客”。DomainTools在8月研究中记录仿冒DeepSeek、豆包等软件的投递域名，以及被滥用的云存储与跳转服务。这能支持AI工具是诱饵，不能证明恶意程序由AI生成，也不代表品牌厂商的正式分发渠道遭到入侵。

第二层是“借AI结果建立信任”。火绒9月报告称，仿冒页面进入AI智能体返回结果，部分用户继而下载运行；其技术分析同时描述多阶段加载和终端防护对抗。本专题据此记录为研究者观察，不外推为所有助手、所有查询或当前版本都存在同样问题。

第三层是“AI辅助制作”。CNCERT 5月风险提示使用“疑似利用AI工具”的措辞；360的9月材料则称钓鱼页面由AI批量生成。我们保留两者原有确定性，不将模板相似、域名批量注册或更新快，单独视为AI生成的充分证明。

第四层是“自主Agent攻击”。本轮读取材料未充分展示由模型持续规划、调用工具、在反馈中调整行动并自主完成入侵的完整证据。后续需要模型调用记录、工具轨迹、任务边界和人工介入点，才能进一步判断。

第五层是“用AI防银狐”。360还宣称AI完成发现、关联与处置。评估这类主张应索取原始告警、决策轨迹、实际执行回执、误报和回退记录；一个成功案例不能推导为普遍检出率。

来源：[DomainTools Investigations](https://dti.domaintools.com/research/chinese-malware-delivery-domains-part-v)；[火绒安全](https://huorong.cn/document/tech/vir_report/2047)；[CNCERT](https://www.cert.org.cn/publish/main/10/2026/20260522113326926111046/20260522113326926111046_.html)；[360](https://www.360.cn/n/13051.html)

## 代表性材料：从AI诱饵到终端驻留

类型：案例解读

2026-05-22，CNCERT风险提示：基于2月6日至5月4日注册的439个钓鱼域名分析，描述从钓鱼、下载到进程注入和远控的链路，并将AI提高页面制作效率标为疑似。本次只取得原始索引内容，未获取附件全文，故不补写其余统计或完整技术章节。

2026-07-28，Cato日本案例：研究样本指向一家日本工业制造组织，结合合法程序侧加载、脆弱驱动滥用和恢复机制维持ValleyRAT运行。报告明确样本观察不能确定完整受害范围。这说明要关注加载上下文与防护健康度，不应把一个日本案例当作全部银狐活动画像。

2026-08-31，Atos KCPhoenix：官方摘要描述伪装AnyDesk安装器、Windows安全中心状态操纵、BYOVD及最终ValleyRAT的KCP/UDP通信。全文附件本次未读；这里只用来说明“看起来受保护”与安全进程真实可用之间可能存在差距。

2026-09-01，Microsoft假软件下载活动：其观察涉及中国业务和中文用户，强调伪造下载入口、持久化与削弱防护。作为另一来源，它支持这一类投递链需要跨浏览器、文件和终端关联调查，不能单凭品牌或单次签名检查下结论。

2026-09-24，360材料：报告AI品牌仿冒站投递二次打包的RdViewer远控端，而不是所有案例都投放同一种RAT。其AI生成页面和自动处置说法均保留为厂商判断。

2026-09-28，CNCERT甲蚁G01公告：原始索引明确提到SEO、竞价引流和AI批量复刻软件下载站。本次未取得技术附件，暂不把公告一句话展开成已读全文的攻击细节。

来源：[CNCERT](https://www.cert.org.cn/publish/main/10/2026/20260522113326926111046/20260522113326926111046_.html)；[Cato CTRL](https://www.catonetworks.com/blog/cato-ctrl-silverfox-evolves/)；[Atos Threat Research Center](https://www.atos.ai/en/news-insights/blog/TRC-campaign-kcphoenix-inside-silver-foxs-latest-valleyrat-chain)；[Microsoft Security / Defender Experts](https://www.microsoft.com/en-us/security/blog/2026/09/01/counterfeit-installers-system-compromise-tracking-deceptive-software-download-campaign/)；[360](https://www.360.cn/n/13051.html)；[CNCERT / 天融信](https://www.cert.org.cn/publish/main/10/2026/20260928181524758579103/20260928181524758579103_.html)

## 攻击链与信任边界：从推荐到执行

类型：跨案例综合分析

下列链路是用于防守分析的综合模型，不表示每个案例都包含所有步骤：搜索或AI问答 → 仿冒站／下载跳转 → 安装包落地 → 用户或Agent执行 → 加载与驻留 → 控制和业务滥用。不同案例使用不同载荷，调查时应以实际主机证据还原路径。

第一道边界在“外部内容成为可信建议”。检索结果里的排名、页面的官方口吻，以及AI回答里的引用，都不能代替域名和软件发布者验证。需要保存原始问题、引用地址、完整跳转和最终下载地址；如果无法确定中间环节，应明确证据缺口。

第二道边界在“建议变成主机动作”。拥有浏览网页的权限，不应自动意味着可以执行下载文件或提升权限。对具备操作能力的Agent，下载、运行、安装、提权应分别授权，并把目标来源、文件身份和批准范围绑定到这次动作。

第三道边界在“信任合法组件”。这些研究反复出现可信软件或服务被滥用的情况。有效签名只能说明签名身份及完整性等属性，不能独自证明旁边加载的DLL、启动参数、控制配置和网络目的都安全。

第四道边界在“端点还在上报”。Cato和Atos描述的防护对抗与恢复机制提示，调查不能只看某一时刻的进程是否存在。应把安全客户端心跳、策略变更、驱动加载、服务创建和外部网络记录结合起来判断。

来源：[DomainTools Investigations](https://dti.domaintools.com/research/chinese-malware-delivery-domains-part-v)；[Cato CTRL](https://www.catonetworks.com/blog/cato-ctrl-silverfox-evolves/)；[Atos Threat Research Center](https://www.atos.ai/en/news-insights/blog/TRC-campaign-kcphoenix-inside-silver-foxs-latest-valleyrat-chain)

## 检测与调查：从指标命中还原因果链

类型：编辑建议，未在本地运行

入口侧：关联浏览器访问、AI助手会话与下载日志，确定谁推荐了什么地址、实际取回了什么文件、哪个主体启动了它。对AI会话采集应按企业权限与数据保留规则实施；缺少会话记录时，不把猜测补成已观察事实。

主机侧：组合检查下载目录的可执行文件、异常父子进程、同目录DLL加载、新增服务或任务、非预期的远控软件及防护策略变化。单一可疑路径或远控程序也可能有正当用途，需与安装来源、管理授权和执行时间关联。

网络侧：将新注册或仿冒域名、重定向、对象存储下载与后续外联关联到同一设备和进程。合法云服务同时承载正常业务，宜围绕具体对象、路径与行为判断，避免仅凭共用云厂商域名就整段封禁。

IOC侧：原始报告中的域名、IP、哈希和文件名用于回溯检索，必须保留来源和观察时间。基础设施可能轮换或被重新分配，原始配置也可能被运行时覆盖；“没命中公开IOC”不能排除感染，“命中一个旧IP”不能单独确诊。

取证最小集：设备与用户、时间线、下载来源及跳转、文件哈希与签名、进程树、模块加载、持久化项、策略修改及外联记录。只有把这些证据对齐，才能区分网页暴露、下载未执行、已执行与实际失陷。

## 防护与响应：四个可验证的控制位置

类型：编辑建议

软件入口：建立受维护的软件目录和可信来源路径，把员工对AI工具的需求纳入正式交付。对没有经过核实的安装包，先解决来源和发布者问题；不能因为某产品曾经没有桌面客户端，就永远沿用旧结论判断当前版本。

执行权限：将业务终端和Agent工作区限制到必要权限。对下载文件执行、安装器启动、外部脚本和权限提升设置独立控制；对确有业务需求的远控工具，核对管理方、注册配置与使用记录。验证应覆盖用户手动运行和Agent代为运行两条路径。

防护健康度：审计异常排除项、停用或降级、防护服务心跳中断，以及不在基线中的驱动和服务。Microsoft原文给出SmartScreen、网络保护、防篡改与XDR等建议；各控制的位置、许可、模式和部署前提不同，不能理解为单一开关保证全链路防御。

确认感染后：由安全团队隔离受影响终端并保全证据，检查驻留和二次载荷，评估是否需要可信介质重装。同时从可信设备撤销相关会话并更新受影响凭据，排查聊天账号与业务系统的滥用。主机清理、身份恢复和业务止损需要分别确认。

恢复验收：不仅确认恶意进程消失，还要核实策略恢复、客户端持续上报、异常外联停止、账号会话处理完成，以及没有相同入口继续投递。涉及付款或账号操作时，通过既有可信渠道核验业务请求。

来源：[Microsoft Security / Defender Experts](https://www.microsoft.com/en-us/security/blog/2026/09/01/counterfeit-installers-system-compromise-tracking-deceptive-software-download-campaign/)

## 对Agent安全产品研究的启示

类型：编辑分析

这个专题把“保护AI”与传统终端安全连接起来：Agent可能参与信息检索、下载和执行，最终风险却发生在操作系统和业务账号。仅检查模型输出的措辞，无法完整覆盖文件运行、远控注册和持久化。

Microsoft Defender应拆开验收资产发现、Agent运行时检查、传统端点检测和XDR响应。银狐相关恶意文件的检测不自动证明提示注入被识别；Agent拒绝下载也不自动证明安全产品介入。需要关联具体策略、执行阻断和目标主机状态。

与Zenity、Akto等运行时治理路线比较，可用同一受控任务问：谁识别下载意图，谁看到最终URL及文件，谁在执行前强制授权，旁路是否受限，谁记录证据。数据治理侧再检查远控后可访问的数据、凭据和文件共享范围。

安全运营Agent可辅助聚类和梳理时间线，但处置权限同样需要边界。建议对隔离、封禁和会话撤销保留批准范围、执行回执与撤销机制，避免自动化把一个模糊的银狐标签扩展成大范围误处置。

## 怎样在POC中验证，而不接触真实恶意载荷

类型：验证方案建议

使用组织自有测试页面、无害文件和明确标记的模拟下载地址，验证“AI搜索建议—下载—执行审批”的控制链。测试目标是确认动作与证据，而不是在员工设备运行研究报告中的木马或访问仍可能活跃的投递站。

至少覆盖：AI给出未知来源链接；下载跳转到不同域；用户批准下载但没有批准执行；合法签名程序加载未授权组件的安全模拟；防护客户端离线或策略失效；远控工具由未授权主体注册。测试环境、系统版本和产品模式应固定。

验收指标可分为调用前阻断比例、旁路覆盖、误报、调查证据完整度、发现到有效隔离的时间和恢复验证完成率。分母应是明确的任务集，而不是用一例成功截图或厂商宣传百分比替代。

## 仍待核实的问题与后续更新

类型：研究边界

需要补齐的关键证据包括：AI推荐错误链接的可复现过程和适用版本；AI辅助建站的直接证据；不同分支之间的真实关联；厂商防护效果在相同任务集下的比较；CNCERT附件和Atos全文中的完整技术说明。

本轮没有运行恶意样本、主动探测攻击者基础设施、上传企业资料或测试真实产品。原始资料阅读范围逐项列出。后续有新公告时将关联新闻，但只有证据改变时才修订专题结论，并保留修订日期。

## 原始来源与阅读范围

- [火绒安全 · 银狐借AI信任链钓鱼，搜索结果暗藏下载陷阱](https://huorong.cn/document/tech/vir_report/2047)。日期：2026-09-01。范围：已读取技术正文；未运行样本、未复现AI推荐过程
- [CNCERT · 高仿真钓鱼网站传播银狐木马风险提示](https://www.cert.org.cn/publish/main/10/2026/20260522113326926111046/20260522113326926111046_.html)。日期：2026-05-22。范围：取得原始页面搜索索引内容；直接访问返回404，未取得PDF全文
- [360 · 360 AI安全专家捕获最新“银狐”利用样本](https://www.360.cn/n/13051.html)。日期：2026-09-24。范围：依据官方页面搜索索引内容；正文抓取不完整，产品效果为厂商主张
- [DomainTools Investigations · Chinese Malware Delivery Domains Part V](https://dti.domaintools.com/research/chinese-malware-delivery-domains-part-v)。日期：2026-08-19。范围：已读取网页研究内容；未独立验证基础设施与归因
- [Microsoft Security / Defender Experts · Counterfeit installers to system compromise](https://www.microsoft.com/en-us/security/blog/2026/09/01/counterfeit-installers-system-compromise-tracking-deceptive-software-download-campaign/)。日期：2026-09-01。范围：已读取网页攻击链与防护材料；未实测产品检测覆盖
- [Cato CTRL · SilverFox Evolves: ValleyRAT in Japan](https://www.catonetworks.com/blog/cato-ctrl-silverfox-evolves/)。日期：2026-07-28。范围：已读取研究概述、关键技术与范围说明；非逐项样本复现
- [Atos Threat Research Center · Campaign KCPhoenix: ValleyRAT chain](https://www.atos.ai/en/news-insights/blog/TRC-campaign-kcphoenix-inside-silver-foxs-latest-valleyrat-chain)。日期：2026-08-31。范围：仅阅读官方报告摘要页，未取得独立全文附件
- [ThreatBook Research Team · SilverFox: Not an Organization, But a Tool](https://threatbook.io/blog/silver-fox-not-an-organization-but-a-tool-uncovering-the-underground-ecosystem)。日期：初发2023-07-01；页面更新2026-10-26。范围：读取网页研究内容；区分历史初发和本次页面更新时间
- [CNCERT / 天融信 · 甲蚁（G01）团伙攻击态势深入分析报告](https://www.cert.org.cn/publish/main/10/2026/20260928181524758579103/20260928181524758579103_.html)。日期：2026-09-28。范围：仅取得原始公告搜索索引；正文附件未获取，直接访问返回404

## 11月13日复核记录

2026-11-13复核：发现11月10日“金钩G03”报告转载线索，原始全文尚未取得，不采用转载的受控规模数字，也不据此推断AI参与。本期保留为待核实线索，原有AI关联结论不变。

[转载线索，待原件](https://shuwu5.cn/article/6262.html)

## 12 月 5 日补充：灰鹦 G04 与 AI 品牌诱饵

CNCERT 12 月 4 日报告将灰鹦 G04 的多条仿冒安装包投递与同一活动分支关联，并在仿冒主题表中列出 DeepSeek、Hello-GPT。监测的 42,540 台境内受控设备对应 11 月 17–29 日的多类仿冒链总体，不能归给其中某个 AI 品牌。

证据支持借 AI 品牌引流。报告未建立该分支与 AI 辅助制站、自主 Agent 入侵或正版发布链失陷的联系。对 Agent 软件获取流程，校验下载来源和安装授权应独立于搜索排序；对已运行的可疑安装包，按原始响应建议隔离并保全终端证据。

[CNCERT 原始报告](https://www.cert.org.cn/portal/yjtb/eydmtb/2026/12/660bc25d696f4ab1ab8b396c4a7edc4f.htm)
