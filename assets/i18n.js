(function () {
  const STORAGE_KEY = "agendash.lang";
  const supported = new Set(["en", "zh"]);

  const common = {
    zh: {
      ".nav-links [data-nav='home']": "首页",
      ".nav-links [data-nav='docs']": "文档",
      ".nav-links [data-nav='downloads']": "下载",
      ".nav-links [data-nav='github']": "GitHub",
      ".nav-links [data-nav='credits']": "致谢",
      ".docs-menu .nav-menu-panel a span": "文档",
      ".repo-menu .nav-menu-panel a span": "GitHub 仓库",
      ".repo-menu .nav-menu-panel a:nth-child(4) strong": "硬件固件",
      ".footer a": "返回首页"
    },
    en: {}
  };

  const pages = {
    home: {
      zh: {
        title: "AgenDash",
        description: "AgenDash 是面向 AI coding、语音交互与硬件协同的跨平台 Agent 工作台。",
        ".hero .eyebrow": "把代码会话、语音入口和设备状态收进同一个工作台",
        ".hero-copy": "AgenDash 让你在一个界面里管理 AI coding 会话、审批、状态和可选语音输入。默认用键盘进入 AgenLeash 会话；需要免提交互或小屏设备时，再接入 AgenSense。",
        ".hero-actions .button.primary": "获取 AgenDash",
        ".hero-actions .button:not(.primary)": "查看文档",
        ".hero-points span:nth-child(1)": "AgenLeash 承载会话",
        ".hero-points span:nth-child(2)": "AgenSense 增强语音",
        ".hero-points span:nth-child(3)": "AgenDash 覆盖多端界面",
        ".visual-toolbar span:first-child": "AgenDash 操作台",
        ".visual-toolbar span:last-child": "AgenLeash :8081 核心 / AgenSense :8080 语音",
        ".visual-panel:nth-child(1) .panel-title": "Agent 轨道",
        ".visual-panel:nth-child(1) .lane:nth-child(2) div span": "键盘消息进入 AgenLeash 会话",
        ".visual-panel:nth-child(1) .lane:nth-child(2) .pill": "运行中",
        ".visual-panel:nth-child(1) .lane:nth-child(3) div span": "Claude Code 等待确认",
        ".visual-panel:nth-child(1) .lane:nth-child(3) .pill": "待确认",
        ".visual-panel:nth-child(1) .lane:nth-child(4) div span": "AgenSense 为会话补充 ASR/TTS",
        ".visual-panel:nth-child(1) .lane:nth-child(4) .pill": "可选",
        ".visual-panel:nth-child(2) .panel-title": "输入路径",
        ".signal-node:nth-child(1) span": "默认入口",
        ".signal-node:nth-child(2) span": "会话运行时",
        ".signal-node:nth-child(3) span": "语音增强",
        ".signal-node:nth-child(4) span": "工具事件",
        ".visual-panel:nth-child(3) .panel-title": "运行状态",
        ".visual-panel:nth-child(3) .status-row:nth-child(2) div span": "发现 3 个会话",
        ".visual-panel:nth-child(3) .status-row:nth-child(2) .pill": "核心",
        ".visual-panel:nth-child(3) .status-row:nth-child(3) div span": "语音 profile 可用",
        ".visual-panel:nth-child(3) .status-row:nth-child(3) .pill": "语音",
        ".visual-panel:nth-child(3) .status-row:nth-child(4) div span": "语音卡片在线",
        ".visual-panel:nth-child(3) .status-row:nth-child(5) div span": "TNT Chat 已聚焦",
        "#screenshots .eyebrow": "界面形态",
        "#screenshots h2": "同一套控制模型，落到不同屏幕。",
        "#screenshots .section-head > p": "默认在 Chat 里推进任务；需要总览时打开 Dashboard；小屏设备只保留状态和待处理动作。语音始终是增强项，不是前置条件。",
        ".surface-copy-card:nth-child(1) h3": "TNT Chat",
        ".surface-copy-card:nth-child(1) p": "默认工作区。键盘输入、代码审阅、审批确认和追问都围绕当前 agent 会话展开。",
        ".surface-copy-card:nth-child(2) h3": "Dashboard",
        ".surface-copy-card:nth-child(2) p": "面向多 agent 的全局视图，用来查看待处理决策、运行状态和 workspace 活动。",
        ".surface-copy-card:nth-child(3) h3": "HMI 伴随屏",
        ".surface-copy-card:nth-child(3) p": "小屏只显示必要信息：当前会话、等待动作、语音是否可用，以及最重要的状态提醒。",
        ".surface-copy-card:nth-child(4) h3": "AgenLeash 核心",
        ".surface-copy-card:nth-child(4) p": "必需的运行时通道，把 Codex、Claude Code、OpenCode 和后续 adapter 收束为可控会话。",
        ".surface-copy-card:nth-child(5) h3": "AgenSense 语音",
        ".surface-copy-card:nth-child(5) p": "可选语音层，负责 ASR/TTS、LocalAI-compatible provider 路由和设备语音工作流。",
        ".surface-copy-card:nth-child(6) h3": "本地优先部署",
        ".surface-copy-card:nth-child(6) p": "先在可信本地网络里跑通客户端和运行时，再决定哪些服务需要暴露或发布。",
        "#positioning .eyebrow": "产品定位",
        "#positioning h2": "AgenDash 是面向分布式 AI coding agent 的人机工作台。",
        "#positioning .section-head > p": "AgenDash 不托管模型，也不直接执行 agent。它把界面、会话焦点、审批、代码输出、设备状态和可选语音入口组织到同一处；AgenLeash 负责运行时，AgenSense 负责语音增强。",
        "#positioning .arch-column:nth-child(1) li:nth-child(1)": "跨平台 Flutter 客户端",
        "#positioning .arch-column:nth-child(1) li:nth-child(2)": "TNT Chat、HMI 与 Dashboard 场景",
        "#positioning .arch-column:nth-child(1) li:nth-child(3)": "审批、代码块、工具事件",
        "#positioning .arch-column:nth-child(1) li:nth-child(4)": "桌面、移动端、电视和伴随屏",
        "#positioning .arch-column:nth-child(2) li:nth-child(1)": "可选 ASR / LLM / TTS 网关",
        "#positioning .arch-column:nth-child(2) li:nth-child(2)": "LocalAI 或 OpenAI-compatible provider",
        "#positioning .arch-column:nth-child(2) li:nth-child(3)": "设备语音协议与调试 trace",
        "#positioning .arch-column:nth-child(2) li:nth-child(4)": "客户端与硬件复用同一条语音链路",
        "#positioning .arch-column:nth-child(3) li:nth-child(1)": "AI coding runtime gateway",
        "#positioning .arch-column:nth-child(3) li:nth-child(2)": "Codex、Claude Code 和 OpenCode adapter",
        "#positioning .arch-column:nth-child(3) li:nth-child(3)": "HTTP 生命周期 API 与 WebSocket event",
        "#positioning .arch-column:nth-child(3) li:nth-child(4)": "Workspace 与本地历史发现",
        "#features .eyebrow": "核心能力",
        "#features h2": "面向工作流设计，而不是把终端搬上来。",
        "#features .section-head > p": "聊天是主入口，但状态并不被隐藏：agent 进度、代码输出、review 动作和可选语音输入都保持可见，终端噪声则退到后台。",
        "#features .feature:nth-child(1) h3": "TNT 式交互",
        "#features .feature:nth-child(1) p": "HMI 承载精简状态，Chat 聚焦当前任务，Dashboard 展开多 agent 全局视图。",
        "#features .feature:nth-child(2) h3": "语音路由",
        "#features .feature:nth-child(2) p": "启用语音后，AgenSense 统一路由 ASR、LLM 和 TTS，桌面端与硬件端共享同一套 provider 配置。",
        "#features .feature:nth-child(3) h3": "Agent 运行时桥接",
        "#features .feature:nth-child(3) p": "AgenLeash 将 Codex、Claude Code 与 OpenCode 统一成稳定的会话和事件流。",
        "#features .feature:nth-child(4) h3": "审批卡片",
        "#features .feature:nth-child(4) p": "高风险或阻塞动作会呈现为明确的界面决策，不再藏在终端 prompt 里。",
        "#features .feature:nth-child(5) h3": "硬件伴随设备",
        "#features .feature:nth-child(5) p": "M5Stack 与 ESP32-class 界面可展示 agent lane，并承接按住说话的语音指令。",
        "#features .feature:nth-child(6) h3": "本地优先",
        "#features .feature:nth-child(6) p": "先在本地跑通客户端和 agent runtime；需要语音时再接入 AgenSense，然后按场景部署。",
        "#usage .eyebrow": "发布路径",
        "#usage h2": "公开文档已上线；安装包和源码访问会分阶段开放。",
        "#usage .section-head > p": "AgenDash 需要 AgenLeash 作为运行时网关。AgenSense 提供 ASR/TTS 与硬件语音链路，属于体验增强。",
        "#usage .step:nth-child(1) h3": "1. 准备 AgenLeash",
        "#usage .step:nth-child(1) p": "AI coding 会话、聊天、审批和事件流所需的核心运行时网关。",
        "#usage .step:nth-child(2) h3": "2. 打开 AgenDash",
        "#usage .step:nth-child(2) p": "在跨平台客户端里处理聊天、审批、代码输出、语音焦点和 agent 状态。",
        "#usage .step:nth-child(3) h3": "3. 接入 AgenSense",
        "#usage .step:nth-child(3) p": "可选的语音与模型 provider 网关，用于 ASR/TTS 工作流。",
        ".docs-band .eyebrow": "文档中心",
        ".docs-band h2": "产品、语音层和运行时，各有清晰入口。",
        ".docs-band .section-head > p": "顶层文档说明 AgenDash 的产品模型；AgenSense 与 AgenLeash 分别保留独立目录，方便后续接入 GitBook 或 i18n 文档框架。",
        ".docs-band .doc-link:nth-child(1) h3": "AgenDash 文档",
        ".docs-band .doc-link:nth-child(1) p": "定位、架构、安装路径与运行模型。",
        ".docs-band .doc-link:nth-child(2) h3": "AgenSense 文档",
        ".docs-band .doc-link:nth-child(2) p": "ASR、LLM、TTS、设备语音协议、LocalAI 与 provider 配置。",
        ".docs-band .doc-link:nth-child(3) h3": "AgenLeash 文档",
        ".docs-band .doc-link:nth-child(3) p": "AI coding runtime、adapter、session API 与 workspace discovery。",
        "#download-center .eyebrow": "下载中心",
        "#download-center h2": "客户端下载、服务组件和硬件伴随程序会在这里汇总。",
        "#download-center .section-head > p": "下载中心会优先呈现 release channel。源码访问会和公开文档站点分开处理，等准备好后再开放。",
        "#download-center .download-block:nth-child(1) h3": "AgenDash 客户端",
        "#download-center .download-block:nth-child(1) p": "发布后提供桌面、移动端与 TV 客户端包。",
        "#download-center .download-block:nth-child(2) h3": "服务端组件",
        "#download-center .download-block:nth-child(2) p": "AgenLeash 是基础运行时；AgenSense 是语音增强服务。两者都会提供 release、Compose 与部署说明。",
        "#download-center .download-block:nth-child(3) h3": "硬件伴随程序",
        "#download-center .download-block:nth-child(3) p": "M5Stack 与 ESP32-class companion firmware 的构建说明和设备配置入口。",
        "#github .eyebrow": "GitHub",
        "#github h2": "相关仓库",
        "#github .section-head > p": "AgenDash 是客户端层；AgenSense 与 AgenLeash 是可独立开发、发布和部署的服务边界。",
        "#github .repo-link:nth-child(1) p": "公开文档与项目主页。",
        "#github .repo-link:nth-child(2) p": "语音与模型网关。",
        "#github .repo-link:nth-child(3) p": "AI coding runtime gateway。",
        "#github .repo-link:nth-child(4) p": "硬件伴随界面。",
        "#credits .eyebrow": "致谢",
        "#credits h2": "致谢与灵感来源",
        "#credits .section-head > p": "AgenDash 是独立项目。以下人物、项目和产品仅作为灵感来源列出，不代表合作、背书或从属关系。",
        "#credits .feature:nth-child(1) p": "感谢 TNT（Touch and Talk）带来的启发：触摸、语音、设备界面和生产力工作流，可以被组织成更直接的人机交互方式。",
        "#credits .feature:nth-child(2) p": "感谢 xiaozhiAI 展示了常驻语音交互在小设备、本地服务和日常工作流之间的自然连接。",
        "#credits .feature:nth-child(2) .credit-links a:nth-child(1)": "xiaozhiAI 官网",
        "#credits .feature:nth-child(2) .credit-links a:nth-child(2)": "GitHub：xiaozhi-esp32",
        "#credits .feature:nth-child(3) h3": "AI coding 生态",
        "#credits .feature:nth-child(3) p": "也感谢 Codex、Claude Code、OpenCode、LocalAI、ASR/TTS 等生态。它们共同拓展了 agent 控制、语音路由和本地优先开发基础设施的想象空间。",
        ".footer span:last-child": "AI coding、ASR/TTS 与硬件感知的 Agent 控制台。"
      }
    },
    docs: {
      zh: {
        title: "AgenDash 文档",
        ".page-hero .eyebrow": "文档中心",
        ".page-hero h1": "用本地优先的方式运行 AgenDash。",
        ".page-hero p": "先让 AgenLeash 承接 AI coding 会话，再启动 AgenDash 客户端；需要语音输入、ASR/TTS 或设备语音时，再接入 AgenSense。",
        ".doc-link:nth-child(1) h3": "AgenDash 概览",
        ".doc-link:nth-child(1) p": "产品定位、场景模型和面向人的工作流。",
        ".doc-link:nth-child(2) p": "语音网关、LocalAI 默认配置、设备协议和 provider registry。",
        ".doc-link:nth-child(3) p": "Agent runtime gateway、adapter、session 与 WebSocket event。",
        "#local-topology .eyebrow": "本地拓扑",
        "#local-topology h2": "默认端口与角色分工。",
        "#local-topology .section-head > p": "AgenLeash 是键盘会话的必需运行时；AgenSense 是可独立部署、测试和替换的语音层。",
        ".topology-group.clients .topology-title": "客户端形态",
        ".topology-group.clients .topology-node:nth-child(1) strong": "桌面客户端",
        ".topology-group.clients .topology-node:nth-child(1) span": "macOS、Windows、Linux",
        ".topology-group.clients .topology-node:nth-child(2) strong": "移动端与电视",
        ".topology-group.clients .topology-node:nth-child(2) span": "Android、Android TV、iOS、iPadOS",
        ".topology-group.clients .topology-node:nth-child(3) strong": "伴随硬件",
        ".topology-group.clients .topology-node:nth-child(3) span": "ESP32-S3、M5Stack、HMI 小屏",
        ".topology-gateway .topology-gateway-icon": "语音",
        ".topology-gateway strong": "AgenSense",
        ".topology-gateway span": "可选 AI Voice Gateway，负责 ASR / TTS / provider 路由",
        ".topology-group.servers .topology-title": "AgenLeash 服务端",
        ".topology-group.servers .topology-node:nth-child(1) strong": "工作站节点",
        ".topology-group.servers .topology-node:nth-child(1) span": "Codex / Claude Code / OpenCode",
        ".topology-group.servers .topology-node:nth-child(2) strong": "构建机或实验室机器",
        ".topology-group.servers .topology-node:nth-child(2) span": "独立 workspace、独立 token",
        ".topology-group.servers .topology-node:nth-child(3) strong": "远程开发服务器",
        ".topology-group.servers .topology-node:nth-child(3) span": "多个 AgenLeash 节点汇入 AgenDash",
        ".metric:nth-child(1) p": "客户端：HMI、Chat、Dashboard、审批与设置。",
        ".metric:nth-child(2) p": "必需运行时：Codex、Claude Code、OpenCode 与 session event。",
        ".metric:nth-child(3) p": "可选语音层：ASR、LLM、TTS、语音会话与设备兼容。",
        ".footer span": "AgenDash 文档"
      }
    },
    agensense: {
      zh: {
        title: "AgenSense 文档",
        ".page-hero .eyebrow": "语音与模型网关",
        ".page-hero h1": "AgenSense 为 AgenDash 接入语音输入与 ASR/TTS 路由。",
        ".page-hero p": "只用键盘时，AgenDash 通过 AgenLeash 即可工作。需要语音指令、LocalAI provider 路由或硬件语音链路时，再加入 AgenSense。",
        ".feature:nth-child(1) h3": "推理接口",
        ".feature:nth-child(1) p": "通过 provider profile 复用 ASR、LLM 与 TTS 端点。",
        ".feature:nth-child(2) h3": "LocalAI 默认配置",
        ".feature:nth-child(2) p": "本地 profile 默认指向 OpenAI-compatible LocalAI endpoint。",
        ".feature:nth-child(3) h3": "设备兼容",
        ".feature:nth-child(3) p": "覆盖 bootstrap、device token、telemetry 与实时语音 WebSocket。",
        ".section:nth-of-type(2) .eyebrow": "本地运行",
        ".section:nth-of-type(2) h2": "核心栈跑通后，再接入语音网关。",
        ".section:nth-of-type(2) .section-head > p": "本地开发时，AgenDash 会在 127.0.0.1:8080 查找可选的 AgenSense 服务。",
        ".note": "如果 AgenLeash 也占用了宿主机 8081 端口，请把 LocalAI 映射到其它端口；或者让 LocalAI 先留在 Compose 网络内部，再注册 provider profile。",
        ".doc-link:nth-child(1) h3": "LocalAI 设置",
        ".doc-link:nth-child(1) p": "模型名称、provider URL 和 Docker Compose 路径。",
        ".doc-link:nth-child(2) h3": "实时协议",
        ".doc-link:nth-child(2) p": "设备与语音 WebSocket 的消息契约。",
        ".footer span": "AgenSense 文档",
        ".footer a": "文档中心"
      }
    },
    agenleash: {
      zh: {
        title: "AgenLeash 文档",
        ".page-hero .eyebrow": "AI coding runtime gateway",
        ".page-hero h1": "AgenLeash 是 AgenDash 的必需运行时。",
        ".page-hero p": "它通过 HTTP 和 WebSocket API 启动、托管并规范化 Codex、Claude Code、OpenCode 以及后续 adapter。即使不接入语音层，AgenDash 也能通过它完成键盘会话。",
        ".feature:nth-child(1) h3": "Session 生命周期",
        ".feature:nth-child(1) p": "启动 agent、发送消息、重连客户端，并读取会话当前状态。",
        ".feature:nth-child(2) h3": "Adapter schema",
        ".feature:nth-child(2) p": "描述 runtime mode、feature、capability、version 与 event parsing。",
        ".feature:nth-child(3) h3": "历史发现",
        ".feature:nth-child(3) p": "索引本地 agent conversation metadata，但不复制 transcript 正文。",
        ".section:nth-of-type(2) .eyebrow": "本地运行",
        ".section:nth-of-type(2) h2": "先启动 AgenLeash，再打开 AgenDash。",
        ".section:nth-of-type(2) .section-head > p": "本地开发时，AgenDash 默认连接 127.0.0.1:8081 上的 AgenLeash。",
        ".doc-link:nth-child(1) h3": "Adapter schema",
        ".doc-link:nth-child(1) p": "Family-level adapter spec 和 version profile。",
        ".doc-link:nth-child(2) h3": "安装",
        ".doc-link:nth-child(2) p": "Source、Docker Compose、systemd、launchd 与 Homebrew 安装路径。",
        ".footer span": "AgenLeash 文档",
        ".footer a": "文档中心"
      }
    },
    downloads: {
      zh: {
        title: "AgenDash 下载",
        ".page-hero .eyebrow": "下载中心",
        ".page-hero h1": "下载即将开放。",
        ".page-hero p": "桌面、移动端、TV、Linux 和 MCU 伴随设备包仍在准备中。当前公开站点先作为文档入口，release artifact 准备好后会在这里链接。",
        "#client .eyebrow": "计划中的包",
        "#client h2": "客户端与设备 release channel。",
        "#client .section-head > p": "第一版下载中心会把客户端、硬件 companion firmware 和服务端组件分开展示。",
        "#client .download-block:nth-child(1) h3": "MCU 设备",
        "#client .download-block:nth-child(1) p": "面向 ESP32-S3 与 M5Stack-style HMI 的 firmware，用于展示 agent 状态和按住说话控制。",
        "#client .download-block:nth-child(2) p": "面向 TNT Chat、审批、语音路由和会话聚焦的手机与平板构建。",
        "#client .download-block:nth-child(3) p": "面向大屏状态墙和遥控器导航的多 agent dashboard 构建。",
        "#client .download-block:nth-child(4) p": "面向聊天、语音交互和 session review 的移动端与平板客户端。",
        "#client .download-block:nth-child(5) p": "面向多窗口 agent 监控、firmware provisioning 和本地栈设置的桌面客户端。",
        "#client .download-block:nth-child(6) p": "面向 AI coding workflow、服务配置和多节点 dashboard 的桌面客户端。",
        "#client .download-block:nth-child(7) p": "面向 workstation 与本地服务器环境的桌面构建。",
        "#client .download-block:nth-child(8) p": "可选语音网关二进制与 Docker Compose 包，用于 ASR、LLM 和 TTS 路由。",
        "#client .download-block:nth-child(9) p": "必需 runtime gateway 包，用于 Codex、Claude Code、OpenCode 和未来 adapter。",
        ".pill": "即将开放",
        "#client .download-block:nth-child(4) .pill, #client .download-block:nth-child(6) .pill, #client .download-block:nth-child(7) .pill": "计划中",
        "#client .download-block:nth-child(8) .pill, #client .download-block:nth-child(9) .pill": "服务",
        "#services .eyebrow": "发布准备",
        "#services h2": "服务端和客户端 artifact 正在准备。",
        "#services .section-head > p": "这些入口用于跟踪计划中的公开发布面，不暴露私有源码目录。",
        "#services .download-block:nth-child(1) h3": "AgenDash 项目主页",
        "#services .download-block:nth-child(1) p": "公开文档、release notes，以及准备好后的客户端包链接。",
        "#services .download-block:nth-child(2) h3": "AgenSense 安装包",
        "#services .download-block:nth-child(2) p": "计划中的语音网关 artifact，覆盖 ASR、LLM、TTS、provider profile 和设备语音协议。",
        "#services .download-block:nth-child(3) h3": "AgenLeash 安装包",
        "#services .download-block:nth-child(3) p": "计划中的 runtime gateway artifact，覆盖 AI coding agent、session、adapter 和 WebSocket event。",
        "#hardware .eyebrow": "本地快速路径",
        "#hardware h2": "默认本地端点。",
        "#hardware .section-head > p": "AgenLeash 是核心端点；只有测试语音或设备语音链路时，才需要接入 AgenSense。",
        "#hardware .download-block:nth-child(1) h3": "客户端发布路径",
        "#hardware .download-block:nth-child(2) h3": "服务端点",
        ".footer span": "AgenDash 下载"
      }
    }
  };

  function pageKey() {
    const path = location.pathname.replace(/\/+$/, "");
    if (path.endsWith("/downloads") || path.endsWith("/downloads/index.html")) return "downloads";
    if (path.endsWith("/docs/agensense") || path.endsWith("/docs/agensense/index.html")) return "agensense";
    if (path.endsWith("/docs/agenleash") || path.endsWith("/docs/agenleash/index.html")) return "agenleash";
    if (path.endsWith("/docs") || path.endsWith("/docs/index.html")) return "docs";
    return "home";
  }

  function markActiveNav(key) {
    const active = key === "downloads" ? "downloads" : key === "home" ? "home" : "docs";
    document.querySelectorAll(".nav-links [data-nav]").forEach((node) => {
      if (node.dataset.nav === active) {
        node.setAttribute("aria-current", "page");
      } else {
        node.removeAttribute("aria-current");
      }
    });
  }

  function browserLanguage() {
    const params = new URLSearchParams(location.search);
    const fromQuery = params.get("lang");
    if (supported.has(fromQuery)) {
      localStorage.setItem(STORAGE_KEY, fromQuery);
      return fromQuery;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (supported.has(saved)) return saved;
    const languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    return languages.some((lang) => String(lang).toLowerCase().startsWith("zh")) ? "zh" : "en";
  }

  function setText(selector, value) {
    document.querySelectorAll(selector).forEach((node) => {
      node.textContent = value;
    });
  }

  function applyMap(map) {
    if (!map) return;
    if (map.title) document.title = map.title;
    if (map.description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", map.description);
    }
    Object.entries(map).forEach(([selector, value]) => {
      if (selector === "title" || selector === "description") return;
      setText(selector, value);
    });
  }

  function addLanguageSwitch(current) {
    const nav = document.querySelector(".nav");
    const container = document.querySelector(".nav-actions") || nav;
    if (!nav || container.querySelector(".lang-switch")) return;
    const switcher = document.createElement("div");
    switcher.className = "lang-switch";
    switcher.setAttribute("aria-label", "Language");
    switcher.innerHTML = `
      <button type="button" data-lang-choice="en">EN</button>
      <button type="button" data-lang-choice="zh">中文</button>
    `;
    container.appendChild(switcher);
    switcher.querySelectorAll("button").forEach((button) => {
      const lang = button.dataset.langChoice;
      button.setAttribute("aria-pressed", lang === current ? "true" : "false");
      button.addEventListener("click", () => {
        localStorage.setItem(STORAGE_KEY, lang);
        const url = new URL(location.href);
        url.searchParams.set("lang", lang);
        location.href = url.toString();
      });
    });
  }

  const key = pageKey();
  const lang = browserLanguage();
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  markActiveNav(key);
  addLanguageSwitch(lang);
  if (lang === "zh") {
    applyMap(common.zh);
    applyMap(pages[key] && pages[key].zh);
  }
})();
