/* 零基础手册 · 目录、路线与版本补丁（加载在 data / articles-part* 之后） */
(function () {
  var WB = window.WB;
  var lists = {
    ch0: ["how-to-use"],
    ch1: ["start-desktop", "files-folders", "phone-basics", "pc-parts", "windows-shortcuts", "reinstall-windows"],
    ch2: ["zip", "img-convert", "pdf-basics", "video-formats"],
    ch3: ["netdisk-guide", "netdisk-advanced"],
    ch4: ["network-basics", "proxy-vpn-vps", "vpn-vps-pick", "vpn-register", "download-types", "wifi-fix", "router-admin"],
    ch5: ["edge-basics", "edge-extensions", "search-skills", "phishing"],
    ch6: ["email-google", "password-2fa", "antivirus", "desktop-beautify", "safe-browsing", "account-recovery"],
    ch7: ["office-basics", "screenshot-record", "note-apps", "everything-search", "software-install"],
    ch8: ["slow-pc", "popup-ads", "file-wont-open", "pc-no-sound"],
    ch9: ["what-is-llm", "prompt-basics", "models-compare", "web-app-api", "first-ai", "ask-ai"],
    ch10: ["ai-conditions", "chatgpt-guide", "gemini-guide", "claude-guide", "china-ai-difficulty", "minors-ai"],
    ch11: ["api-key", "dsh-install", "monthly-ai", "api-relay", "api-platforms", "balance-billing", "subscription-cancel"],
    ch12: ["ollama-local", "ai-image-tools", "ai-video-tools", "ai-coding-tools", "orca-ade", "ai-writing"],
    ch13: ["ask-ai"],
    ch14: ["github-register", "readme", "terminal-basics", "python-start", "git-basics", "vscode-basics", "node-npm"],
    ch15: ["html-css-js", "github-pages", "cloudflare-pages", "domain-dns", "seo-basics"],
    ch16: ["vps-basics", "vps-setup", "ssh-login", "docker-basics", "selfhost", "linux-basics"],
    ch17: ["batch-rename", "scheduled-task", "api-call", "agent-mcp"],
    ch18: ["phone-pc-transfer", "print-scan", "online-class", "game-errors", "shopping-fraud"],
    ch19: []
  };
  WB.chapters.forEach(function (c) {
    if (lists[c.id]) c.articles = lists[c.id];
    if (c.id === "ch19") {
      c.desc = "术语都收在顶部的“词典”里；“为什么文件要压缩”在 ch2 的《第 3 步》。";
      c.planned = ["术语见顶部词典", "为什么文件要压缩：见 ch2"];
    } else {
      c.planned = [];
    }
  });

  WB.routes.forEach(function (r) {
    if (r.id === "build") {
      r.steps = ["github-register", "readme", "html-css-js", "github-pages", "domain-dns"];
      r.desc = "从 GitHub 注册到自己的网页上线。";
    }
  });

  WB.site.version = "0.3.0";
  WB.site.updated = "2026-12-18";
  if (!WB.site.feedback) WB.site.feedback = {};
  WB.site.feedback.endpoint = "/api/feedback";

  /* 每篇的“缺条件怎么办”：没有 VPN/Gmail/卡/设备/权限时先看这里 */
  WB.conditions = {
    "reinstall-windows": [
      { when: "没有 8GB 以上 U 盘", do: "先别重装：借一个 U 盘，或只做文件备份；没有启动盘不要开始。" },
      { when: "没有另一台电脑 / 不会备份", do: "找家长或同学帮忙下微软官方镜像、备份资料；先只解决能开机的问题。" }
    ],
    "edge-extensions": [
      { when: "插件商店打不开", do: "先跳过插件，正常浏览不受影响；不要从网盘或陌生群安装 .crx。" },
      { when: "没有 Edge / 手机上装不了", do: "换 Chrome 桌面版，或先在手机浏览器直接看；手机版插件和电脑不同。" }
    ],
    "antivirus": [
      { when: "不想装第三方杀毒", do: "Windows 自带的 Defender 够用；保持系统更新即可，不用为了这个买会员。" },
      { when: "没有管理员权限", do: "先找电脑管理员或家长；不要从陌生群下载“破解版杀毒”。" }
    ],
    "note-apps": [
      { when: "不想注册 Notion", do: "先用系统便签、记事本或 Obsidian 本地记；Obsidian 不用注册账号。" },
      { when: "没有手机/电脑同步条件", do: "先本地记，定期导出备份；同步不是开始记笔记的前提。" }
    ],
    "first-ai": [
      { when: "没有手机号或收不到验证码", do: "换一家国内 AI，或让家长协助登录；不要买接码号。" },
      { when: "页面让你绑卡", do: "回到普通聊天页；免费版不用绑卡，找不到就换一家。" }
    ],
    "email-google": [
      { when: "没有 Gmail", do: "先注册 Outlook 免费邮箱；Gmail 只在 Gemini/YouTube 等 Google 服务里是必需的。" },
      { when: "手机号收不到验证码", do: "检查拦截、换时间再试，或让家长协助；不要买接码服务。" }
    ],
    "gemini-guide": [
      { when: "没有 Google 账号", do: "Gemini 需要 Google 账号；先看邮箱文章注册，实在注册不了就先用 ChatGPT（能打开的话）或国内 AI。" },
      { when: "gemini.google.com 打不开", do: "这是网络条件限制，先用国内 AI；不要为了它先买 VPS。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" }
    ],
    "claude-guide": [
      { when: "打不开或收不到验证码", do: "这是网络/地区限制；先用国内 AI 或能打开的 ChatGPT，不要买共享号。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" },
      { when: "没有国外手机号", do: "注册可能卡在手机验证；先不要继续试，改用其他能注册的平台或让家长协助。" }
    ],
    "monthly-ai": [
      { when: "没有 Visa / 外币卡 / 未成年", do: "先用免费版；需要订阅时让家长用家长账号和卡开通，不要买代充或共享号。" },
      { when: "不想自动续费", do: "开通前看清是否自动续费；开通后立刻看取消方法；不确定就先不订阅。" }
    ],
    "web-app-api": [
      { when: "没有卡 / 不想付费", do: "先用网页版免费额度；API 按量计费是另一条路，不必一开始就充值。" },
      { when: "不懂 API Key 放哪", do: "先看《API Key 是什么》，不要把 Key 发给别人或贴到公开仓库。" }
    ],
    "api-key": [
      { when: "没有手机号 / 没实名", do: "国内 API 平台通常要实名和手机号；让家长协助；不要买别人的 Key 或中转。" },
      { when: "没余额 / 没卡", do: "先用平台的免费额度和网页版；免费额度用完再考虑充值，不要为了学习先充大额。" }
    ],
    "api-platforms": [
      { when: "没有外币卡 / 国外平台打不开", do: "选国内平台（如硅基流动）或支持免费额度的平台；文章里的平台以当前页面为准。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" },
      { when: "分不清 Base URL 和模型名", do: "回平台文档复制；先看《各家 API 平台对比》和《API 调用入门》，不要猜。" }
    ],
    "balance-billing": [
      { when: "没卡 / 不想充钱", do: "先看免费额度和免费模型；理解 Token 计费不需要先充值；不要买大额中转包。" }
    ],
    "subscription-cancel": [
      { when: "没有卡 / 未成年", do: "不用订阅，先用免费版；家长代付时用家长账号，不要把密码或验证码给别人。" }
    ],
    "api-relay": [
      { when: "不想充值 / 分不清真假", do: "先用官方免费额度或正规聚合平台的免费额度；便宜得离谱的中转别一次充很多。" }
    ],
    "ollama-local": [
      { when: "电脑配置低 / 没有独立显卡", do: "用网页版免费 AI；本地可以只试 1B/3B 小模型，内存低于 8GB 建议直接用网页版。" },
      { when: "磁盘或下载空间不够", do: "选小模型或直接用网页版；不要为了腾空间删系统文件。" }
    ],
    "ai-image-tools": [
      { when: "没有账号或免费额度用完", do: "换一个支持免费额度的网页工具，或等额度恢复；不订阅也能先学提示词。" },
      { when: "电脑没有 NVIDIA 显卡", do: "用网页工具；本地 Stable Diffusion/ComfyUI 对显卡要求高，先别硬装。" },
      { when: "Midjourney 等国外工具打不开", do: "用即梦、可灵、Liblib 等国内可访问的网页工具。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" }
    ],
    "ai-video-tools": [
      { when: "没有账号 / 额度用完", do: "用免费额度或剪映；先学提示词和分镜，不用先买会员。" },
      { when: "电脑配置低", do: "用在线工具，本地生成视频门槛高；不要为了这个先换电脑。" },
      { when: "Runway 等国外工具打不开", do: "用即梦、可灵或剪映。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" }
    ],
    "ai-coding-tools": [
      { when: "没有信用卡 / 不想订阅", do: "先用免费额度，或 VS Code + Ollama/DeepSeek API；不买贵套餐也能学。" },
      { when: "没有编程基础", do: "先看 HTML/CSS/JS 或 Python 入门；AI 写的代码要能看懂和验证。" },
      { when: "Cursor / Copilot 登录不上或服务打不开", do: "先用免费额度，或换用 VS Code + Ollama / DeepSeek API。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" }
    ],
    "orca-ade": [
      { when: "没装 Claude Code / Codex / 没有 API Key", do: "暂时不用 Orca；先用普通 IDE 或免费模型学基础，不要为了它先买订阅。" },
      { when: "GitHub / orca.dev 打不开", do: "先别下载；让家长或同学帮忙从官网获取，装好后再继续。" }
    ],
    "ai-writing": [
      { when: "没有 AI 账号或不想付费", do: "先看《3 分钟用上免费 AI》，用国内免费网页版；做 PPT/写作不必先订阅。" }
    ],
    "github-register": [
      { when: "GitHub 打不开", do: "网络不稳定；换时间或网络再试，先学本地 Git 也可以，不要买代注册。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" },
      { when: "没有 Gmail", do: "GitHub 可用 Outlook/QQ 等邮箱收验证码（以注册页为准）；先看《注册邮箱和 Google 账号》。" }
    ],
    "git-basics": [
      { when: "没有 GitHub 账号", do: "先在本机 git init、add、commit；push 以后再学，Git 本身不需要 GitHub。" },
      { when: "克隆很慢或仓库打不开", do: "换时间/网络；也可以先下载 ZIP 看代码，不要买来源不明的仓库代下。" }
    ],
    "node-npm": [
      { when: "装不上 / 没有管理员权限", do: "先让家长协助安装或选便携版；很多工具不是必需，可以先跳过这一步。" }
    ],
    "github-pages": [
      { when: "没有 GitHub 账号", do: "先看《GitHub 注册》；GitHub Pages 免费但仓库要设为公开。" },
      { when: "国内访问慢 / 打不开", do: "换 Cloudflare Pages、CloudBase 等免费托管；不要先花钱买服务器。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" }
    ],
    "cloudflare-pages": [
      { when: "没有 Cloudflare 账号", do: "免费注册不用绑卡；收不到验证邮件就换 Outlook 邮箱或换时间再试。" },
      { when: "pages.dev 国内打不开", do: "换 CloudBase 或 GitHub Pages；Cloudflare 不保证国内所有网络都能访问。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" }
    ],
    "domain-dns": [
      { when: "不买域名 / 未成年 / 没卡", do: "先用平台免费子域名（github.io、pages.dev、tcloudbaseapp.com）；不买域名也能上线。" },
      { when: "不想备案", do: "国内服务器 + 自定义域名通常要 ICP 备案；先用默认域名或海外托管，备案不是网页能打开的必需步骤。" }
    ],
    "seo-basics": [
      { when: "没有域名 / 没有网站后台", do: "先用平台默认域名和自动生成的 sitemap；收录慢是正常现象，不用买广告。" }
    ],
    "vps-basics": [
      { when: "没卡 / 未成年 / 不想花钱", do: "先不买 VPS；用本地电脑学命令和 Docker，需要时让家长协助下单。" },
      { when: "不知道选哪个", do: "先看《VPS 从买到用》，从最低配置/短周期开始；便宜线路可能慢，不要一次买长周期。" }
    ],
    "vps-setup": [
      { when: "没有支付方式 / 未成年", do: "先别买；本地练习命令行，买时让家长协助，不要借别人的账号。" },
      { when: "没有 SSH 客户端", do: "Windows 10/11 自带 OpenSSH；旧系统可用 PuTTY 或 Git Bash，也可以先用云控制台的网页终端。" }
    ],
    "ssh-login": [
      { when: "还没有 VPS", do: "先在本地终端练习看命令，等有机器再连接；SSH 不是现在必须买服务器才能学。" },
      { when: "不会配置密钥", do: "先用服务商给的密码登录；等熟练了再配密钥，关闭密码登录前先确认密钥能登录。" }
    ],
    "docker-basics": [
      { when: "Windows 家庭版 / 没有管理员权限", do: "Docker Desktop 需要 WSL2 和虚拟化；装不上就先用云开发环境，或先跳过，不用重装系统。" },
      { when: "电脑配置低 / 虚拟化没开", do: "进 BIOS 开虚拟化，或先用云；内存低于 8GB 运行容器会卡。" }
    ],
    "selfhost": [
      { when: "没 VPS / 没域名 / 没卡", do: "先在本地电脑用 Docker 试；外网访问才需要服务器；静态网站可以先用免费托管。" },
      { when: "不会 Linux / Docker", do: "先看基础文章；自建网盘和博客是进阶，不是用电脑的必需品。" }
    ],
    "linux-basics": [
      { when: "没有 Linux / 没有 VPS", do: "Windows 可以装 WSL 或先用云；装不上就先记命令概念，不操作也算学会区分。" },
      { when: "没有管理员权限", do: "先在用户目录练 ls/cd/cat；sudo 需要管理员，别乱改系统目录。" }
    ],
    "api-call": [
      { when: "没有 API Key / 没余额", do: "先看《API Key 是什么》；用免费额度，没卡先不用付费 API。" },
      { when: "没装 Python / requests", do: "先用 curl 测试；Python 装不上就先学请求和响应长什么样，不急着跑代码。" }
    ],
    "agent-mcp": [
      { when: "没装客户端 / 没有 API Key", do: "先理解工具调用和 Agent 的概念；用免费网页版 AI 也能开始，不用马上接工具。" }
    ],
    "comfyui": [
      { when: "没有 NVIDIA 显卡 / 显存低于 6GB", do: "用网页 AI 画图工具（即梦、可灵、Liblib 等）；本地 ComfyUI 对显卡要求高，先别硬装。" },
      { when: "磁盘不够 / 下载慢", do: "用在线工具或小模型；不要为了腾空间删系统文件。" }
    ],
    "dify": [
      { when: "没服务器 / 不想装 Docker", do: "用 Coze 等在线工具；不本地部署也能学知识库和工作流。" },
      { when: "没有可用模型 API", do: "先用平台自带的免费模型或国内免费额度；再看《API Key 是什么》。" }
    ],
    "rag": [
      { when: "没有 API Key / 向量数据库", do: "先用提示词把资料贴给 AI；工具化 RAG 是下一步，不必先买服务。" },
      { when: "没有自己的资料", do: "用自己的笔记、课程文档或说明书；不要收集别人的隐私数据。" }
    ],
    "finetune": [
      { when: "没有 GPU / 数据 / 预算", do: "先不要微调；提示词和 RAG 往往就够，先看《RAG 与知识库》。" },
      { when: "不会 Python / 数学基础弱", do: "先补 Python 和大模型基础；微调是进阶，不必现在开始。" }
    ],
    "office-basics": [
      { when: "没 Microsoft Office / 不想付费", do: "用 WPS、LibreOffice 或 Office 网页版（以可用情况为准）；基本操作相通。" },
      { when: "没有电脑 / 只有手机", do: "手机 WPS/腾讯文档可应急；复杂表格和排版仍建议用电脑。" }
    ],
    "python-start": [
      { when: "没有管理员权限 / 装不上", do: "安装时选“仅当前用户”，或先用便携版；不行就先用在线 Python 或只读代码。" },
      { when: "电脑很旧 / 下载慢", do: "先不装大工具；换时间下载，或先用记事本理解语法。" }
    ],
    "vscode-basics": [
      { when: "装不上 / 电脑低配", do: "先用记事本或 Python IDLE 学基础；VS Code 只是编辑器，不是必需品。" },
      { when: "没有 Python", do: "先看《Python 入门》；VS Code 本身不带 Python。" }
    ],
    "terminal-basics": [
      { when: "不是 Windows", do: "PowerShell 是 Windows 的；macOS/Linux 用 Terminal，命令会有差异。" },
      { when: "没有管理员权限", do: "在用户目录练 cd/ls/mkdir 就够，不要改系统目录。" }
    ],
    "game-errors": [
      { when: "电脑配置不够 / 显卡太旧", do: "降低画质和分辨率，或看游戏最低配置；别为了修报错先买新电脑。" },
      { when: "没有正版平台账号", do: "先用免费游戏/试玩；注册平台通常要邮箱，未成年买游戏让家长协助。" }
    ],
    "netdisk-advanced": [
      { when: "没有会员 / 不想花钱", do: "免费限速也能用；会员不是必须，换免费工具或错峰下载。" },
      { when: "没有公网 IP / VPS", do: "先别自建网盘；用普通网盘和本地备份；自建是进阶。" }
    ],
    "download-types": [
      { when: "没有 VPN", do: "普通下载和 BT 不一定需要 VPN；磁力没速度多半是做种少或网络限制，不要买“破解加速”。" },
      { when: "磁盘空间不够", do: "先看文件大小并清理，别下载来源不明的程序。" }
    ],
    "proxy-vpn-vps": [
      { when: "不打算买任何服务", do: "这三样不是上网的必需品；先理解概念，教程和国内 AI 在当前网络也能完成。" },
      { when: "想了解具体怎么注册 VPN", do: "看这篇。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" }
    ],
    "vpn-vps-pick": [
      { when: "没有预算 / 没卡", do: "先别买；先用本地电脑和国内免费 AI，VPN/VPS 都是进阶工具。" },
      { when: "想了解具体怎么注册 VPN", do: "看这篇。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" }
    ]
  };

  /* 给“缺条件”补上对应的解决文章链接（按 when 文案自动挂上） */
  var condLinks = {
    "first-ai": [["没有手机号或收不到验证码", "#/article/ai-conditions", "替代方案"], ["页面让你绑卡", "#/article/ai-conditions", "条件不够怎么办"]],
    "gemini-guide": [["没有 Google 账号", "#/article/email-google", "怎么注册邮箱"]],
    "claude-guide": [["没有国外手机号", "#/article/ai-conditions", "替代方案"]],
    "monthly-ai": [["没有 Visa / 外币卡 / 未成年", "#/article/minors-ai", "未成年人用 AI"], ["不想自动续费", "#/article/subscription-cancel", "取消自动续费"]],
    "web-app-api": [["没有卡 / 不想付费", "#/article/first-ai", "先用免费 AI"], ["不懂 API Key 放哪", "#/article/api-key", "API Key 是什么"]],
    "api-key": [["没有手机号 / 没实名", "#/article/ai-conditions", "替代方案"], ["没余额 / 没卡", "#/article/first-ai", "先用免费 AI"]],
    "api-platforms": [["分不清 Base URL 和模型名", "#/article/api-call", "API 调用入门"]],
    "balance-billing": [["没卡 / 不想充钱", "#/article/first-ai", "先用免费 AI"]],
    "subscription-cancel": [["没有卡 / 未成年", "#/article/first-ai", "先用免费 AI"]],
    "api-relay": [["不想充值 / 分不清真假", "#/article/api-platforms", "各平台对比"]],
    "ollama-local": [["电脑配置低 / 没有独立显卡", "#/article/first-ai", "先用免费 AI"], ["磁盘或下载空间不够", "#/article/first-ai", "先用免费 AI"]],
    "ai-image-tools": [["没有账号或免费额度用完", "#/article/first-ai", "先用免费 AI"]],
    "ai-video-tools": [["没有账号 / 额度用完", "#/article/first-ai", "先用免费 AI"]],
    "ai-coding-tools": [["没有信用卡 / 不想订阅", "#/article/first-ai", "先用免费 AI"], ["没有编程基础", "#/article/python-start", "Python 入门"]],
    "orca-ade": [["没装 Claude Code / Codex / 没有 API Key", "#/article/ai-coding-tools", "AI 编程工具"], ["GitHub / orca.dev 打不开", "#/article/vpn-register", "VPN 怎么注册"]],
    "ai-writing": [["没有 AI 账号或不想付费", "#/article/first-ai", "先用免费 AI"]],
    "github-register": [["没有 Gmail", "#/article/email-google", "怎么注册邮箱"]],
    "git-basics": [["没有 GitHub 账号", "#/article/github-register", "GitHub 注册"], ["克隆很慢或仓库打不开", "#/article/vpn-register", "VPN 怎么注册"]],
    "github-pages": [["没有 GitHub 账号", "#/article/github-register", "GitHub 注册"]],
    "domain-dns": [["不买域名 / 未成年 / 没卡", "#/article/github-pages", "免费子域名"], ["不想备案", "#/article/cloudflare-pages", "换托管"]],
    "seo-basics": [["没有域名 / 没有网站后台", "#/article/github-pages", "免费子域名"]],
    "vps-setup": [["没有支付方式 / 未成年", "#/article/vps-basics", "VPS 怎么选"], ["没有 SSH 客户端", "#/article/ssh-login", "SSH 登录"]],
    "ssh-login": [["还没有 VPS", "#/article/vps-basics", "VPS 怎么选"]],
    "selfhost": [["没 VPS / 没域名 / 没卡", "#/article/github-pages", "先用免费托管"], ["不会 Linux / Docker", "#/article/docker-basics", "Docker 入门"]],
    "linux-basics": [["没有 Linux / 没有 VPS", "#/article/vps-setup", "VPS 从买到用"], ["没有管理员权限", "#/article/terminal-basics", "命令行入门"]],
    "api-call": [["没有 API Key / 没余额", "#/article/api-key", "API Key 是什么"], ["没装 Python / requests", "#/article/python-start", "Python 入门"]],
    "agent-mcp": [["没装客户端 / 没有 API Key", "#/article/api-key", "API Key 是什么"]],
    "comfyui": [["没有 NVIDIA 显卡 / 显存低于 6GB", "#/article/ai-image-tools", "AI 画图工具"], ["磁盘不够 / 下载慢", "#/article/first-ai", "先用免费 AI"]],
    "dify": [["没服务器 / 不想装 Docker", "#/article/first-ai", "先用免费 AI"], ["没有可用模型 API", "#/article/api-key", "API Key 是什么"]],
    "rag": [["没有 API Key / 向量数据库", "#/article/api-key", "API Key 是什么"]],
    "finetune": [["没有 GPU / 数据 / 预算", "#/article/rag", "RAG 与知识库"], ["不会 Python / 数学基础弱", "#/article/python-start", "Python 入门"]],
    "office-basics": [["没 Microsoft Office / 不想付费", "#/article/software-install", "软件安装"]],
    "vscode-basics": [["没有 Python", "#/article/python-start", "Python 入门"]],
    "terminal-basics": [["不是 Windows", "#/article/linux-basics", "Linux 常用命令"]],
    "netdisk-advanced": [["没有会员 / 不想花钱", "#/article/netdisk-guide", "网盘怎么选"], ["没有公网 IP / VPS", "#/article/netdisk-guide", "网盘怎么选"]],
    "download-types": [["没有 VPN", "#/article/vpn-register", "VPN 怎么注册"], ["磁盘空间不够", "#/article/files-folders", "文件放哪儿"]],
    "reinstall-windows": [["没有另一台电脑 / 不会备份", "#/article/netdisk-guide", "网盘与备份"], ["没有 8GB 以上 U 盘", "#/article/netdisk-guide", "网盘与备份"]],
    "edge-extensions": [["插件商店打不开", "#/article/edge-basics", "Edge 浏览器怎么用"], ["没有 Edge / 手机上装不了", "#/article/edge-basics", "Edge 浏览器怎么用"]],
    "antivirus": [["不想装第三方杀毒", "#/article/safe-browsing", "安全上网"], ["没有管理员权限", "#/article/software-install", "软件安装"]],
    "note-apps": [["不想注册 Notion", "#/article/office-basics", "办公基础"], ["没有手机/电脑同步条件", "#/article/phone-pc-transfer", "手机电脑传文件"]],
    "email-google": [["没有 Gmail", "#/article/chatgpt-guide", "不用 Gmail 注册"], ["手机号收不到验证码", "#/article/account-recovery", "账号找回"]],
    "ai-image-tools": [["电脑没有 NVIDIA 显卡", "#/article/pc-parts", "显卡与配置"], ["没有账号或免费额度用完", "#/article/first-ai", "先用免费 AI"]],
    "ai-video-tools": [["电脑配置低", "#/article/slow-pc", "电脑很卡怎么办"], ["没有账号 / 额度用完", "#/article/first-ai", "先用免费 AI"]],
    "node-npm": [["装不上 / 没有管理员权限", "#/article/software-install", "软件安装"]],
    "cloudflare-pages": [["没有 Cloudflare 账号", "#/article/github-pages", "GitHub Pages 替代"]],
    "vps-basics": [["没卡 / 未成年 / 不想花钱", "#/article/terminal-basics", "先学命令行"], ["不知道选哪个", "#/article/vps-setup", "VPS 从买到用"]],
    "ssh-login": [["不会配置密钥", "#/article/vps-setup", "VPS 从买到用"], ["还没有 VPS", "#/article/vps-basics", "VPS 怎么选"]],
    "docker-basics": [["Windows 家庭版 / 没有管理员权限", "#/article/vps-setup", "先用云环境"], ["电脑配置低 / 虚拟化没开", "#/article/slow-pc", "电脑很卡怎么办"]],
    "rag": [["没有自己的资料", "#/article/note-apps", "笔记软件"], ["没有 API Key / 向量数据库", "#/article/api-key", "API Key 是什么"]],
    "office-basics": [["没有电脑 / 只有手机", "#/article/phone-basics", "手机基础"], ["没 Microsoft Office / 不想付费", "#/article/software-install", "软件安装"]],
    "python-start": [["没有管理员权限 / 装不上", "#/article/software-install", "软件安装"], ["电脑很旧 / 下载慢", "#/article/slow-pc", "电脑很卡怎么办"]],
    "vscode-basics": [["装不上 / 电脑低配", "#/article/software-install", "软件安装"], ["没有 Python", "#/article/python-start", "Python 入门"]],
    "terminal-basics": [["没有管理员权限", "#/article/files-folders", "文件放哪儿"], ["不是 Windows", "#/article/linux-basics", "Linux 常用命令"]],
    "game-errors": [["电脑配置不够 / 显卡太旧", "#/article/pc-parts", "显卡与配置"], ["没有正版平台账号", "#/article/email-google", "注册邮箱"]],
    "proxy-vpn-vps": [["不打算买任何服务", "#/article/first-ai", "先用免费 AI"]],
    "vpn-vps-pick": [["没有预算 / 没卡", "#/article/first-ai", "先用免费 AI"]]
  };
  Object.keys(condLinks).forEach(function (id) {
    var items = WB.conditions[id] || [];
    condLinks[id].forEach(function (t) {
      var item = items.filter(function (x) { return x.when === t[0]; })[0];
      if (item) { item.href = t[1]; item.linkText = t[2]; }
    });
  });
  WB.conditions["dsh-install"] = [
    { when: "没有 API Key", do: "先看《API Key 是什么》，国内平台一般有免费额度。", href: "#/article/api-key", linkText: "API Key 是什么" },
    { when: "GitHub 下载页打不开", do: "换时间或网络，或让家长/同学帮忙下载官方安装包；不要从网盘群下载。", href: "#/article/vpn-register", linkText: "VPN 怎么选、怎么注册" }
  ];

  /* 核对信息与人工实测清单 */
  WB.verify = {
    "first-ai": {
      level: "公开资料整理",
      platform: "国内 AI 网页版（DeepSeek / Kimi / 通义 / 豆包）",
      date: "2026-12-17",
      pitfalls: ["页面改版后入口名字可能变化", "手机号验证码收不到时换时间再试", "免费版有次数限制，用完等恢复或换一家"]
    },
    "api-key": {
      level: "官方文档核对",
      platform: "DeepSeek 开放平台（platform.deepseek.com）",
      date: "2026-12-17",
      pitfalls: ["Key 生成后通常只完整显示一次，先复制保存", "不同平台的菜单可能叫 API keys / API 密钥 / 密钥管理", "余额不足和限速是两种不同报错（402 / 429）"]
    },
    "dsh-install": {
      level: "官方文档核对",
      platform: "Windows 10/11 · 首次启动需联网（离线 Bundle 除外）",
      date: "2026-12-17",
      pitfalls: ["首次启动会下载内核组件，网络差会停在进度；可改用离线 Bundle 安装包", "没选工作区时输入框是灰的", "API Key 前后有空格会报 401", "保存 Key 后还要选一个模型"]
    },
    "monthly-ai": {
      level: "官方文档核对",
      platform: "ChatGPT / Claude / Gemini 官方 Pricing 页面",
      date: "2026-12-17",
      pitfalls: ["价格与套餐会变，以官网当前页面为准", "国外平台通常要支持外币支付的卡；未成年用父母同意并操作的卡", "取消自动续费可能在官网订阅页、App Store / Google Play 或支付宝自动扣费里"]
    },
    "chatgpt-guide": {
      level: "公开资料整理",
      platform: "chatgpt.com",
      date: "2026-12-17",
      pitfalls: ["搜索里的“ChatGPT 中文版/镜像”多为第三方套壳站", "手机号验证可能因地区不支持收不到码", "年龄要求以官方条款为准，未成年人需监护人同意"]
    },
    "gemini-guide": {
      level: "公开资料整理",
      platform: "gemini.google.com / aistudio.google.com",
      date: "2026-12-17",
      pitfalls: ["需要 Google 账号", "普通聊天和 API（AI Studio）是两个入口", "AI Studio 的 Key 与网页版会员是两套计费"]
    },
    "claude-guide": {
      level: "公开资料整理",
      platform: "claude.ai",
      date: "2026-12-17",
      pitfalls: ["免费版有频率限制，超了要等重置或升级", "上传文件有大小/数量限制"]
    },
    "vps-setup": {
      level: "通用流程整理",
      platform: "Ubuntu 22.04 / 24.04 LTS",
      date: "2026-12-17",
      pitfalls: ["新实例要先在云控制台安全组放行 22/80/443，否则 SSH 连不上", "root 密码或密钥只在创建时设置", "按小时计费的实例不用了记得销毁，否则继续扣费"]
    },
    "ssh-login": {
      level: "通用流程整理",
      platform: "Windows PowerShell / OpenSSH 客户端",
      date: "2026-12-17",
      pitfalls: ["输密码时屏幕不显示字符是正常的", "首次连接会问是否信任主机，输入 yes", "用户名不一定是 root，有的镜像是 ubuntu"]
    },
    "ollama-local": {
      level: "官方文档核对",
      platform: "Windows 版 Ollama",
      date: "2026-12-17",
      pitfalls: ["首次下载模型几个 GB，要留空间和时间", "模型默认存在 C 盘，注意空间", "本地模型质量取决于模型大小和电脑配置"]
    },
    "git-basics": {
      level: "通用流程整理",
      platform: "Git for Windows",
      date: "2026-12-17",
      pitfalls: ["第一次 push 要配置 GitHub 登录或 Token/SSH", "push 被拒先 pull 再 push", "git add . 前先 git status 看清改了哪些文件"]
    },
    "orca-ade": {
      level: "官方文档核对",
      platform: "Orca 桌面版（orca.dev）",
      date: "2026-12-17",
      pitfalls: ["Orca 不自带模型/订阅，要先装 Claude Code / Codex 等", "首次打开会请求主目录访问权限", "RC 版本要手动下载"]
    },
    "safe-browsing": {
      level: "通用经验整理",
      platform: "所有浏览器",
      date: "2026-12-17",
      pitfalls: ["VPN 只加密连接，不等于隐身", "免费 VPN 可能有隐私风险", "任何“包你不被查”的服务都别信"]
    },
    "subscription-cancel": {
      level: "官方文档核对",
      platform: "ChatGPT / Claude / App Store / 支付宝自动扣费",
      date: "2026-12-17",
      pitfalls: ["“取消订阅”和“删除账号”是两回事，找订阅入口", "App Store 订阅要回到手机设置里取消，网页里取消不了", "取消后通常还能用到当前周期结束"]
    },
    "netdisk-guide": {
      level: "通用流程整理",
      platform: "百度网盘 / 阿里云盘 / 夸克等",
      date: "2026-12-17",
      pitfalls: ["别人分享的链接有有效期，过期就打不开", "转存会占自己网盘空间", "下载慢多半是免费限速，不是电脑坏了"]
    },
    "zip": {
      level: "通用流程整理",
      platform: "Windows 11 自带解压 / 7-Zip",
      date: "2026-12-17",
      pitfalls: ["分卷压缩包要全部下载到同一个文件夹，再解压第一个", "有密码的压缩包别用“破解工具”，问分享的人要密码", "解压前别双击压缩包里面的文件，先完整解压"]
    },
    "software-install": {
      level: "通用经验整理",
      platform: "Windows 10/11",
      date: "2026-12-17",
      pitfalls: ["下载站的“高速下载”按钮可能是捆绑安装器，找小字“普通下载”或去官网", "安装时选“自定义”才能看到被勾上的额外软件", "卸载程序可能在“设置 → 应用”里，不一定在桌面快捷方式"]
    },
    "phone-basics": {
      level: "通用流程整理",
      platform: "Android / iPhone",
      date: "2026-12-17",
      pitfalls: ["微信清理缓存别点成“清空聊天记录”", "数据线连电脑要点通知栏里的“传输文件”，不然只充电", "手机截图按键因品牌略有不同，可在设置里搜“截屏”"]
    },
    "github-pages": {
      level: "官方文档核对",
      platform: "GitHub Pages",
      date: "2026-12-17",
      pitfalls: ["仓库文件要在根目录有 index.html", "Settings → Pages 里分支选 main、目录选 / (root)", "刚保存要等 1-2 分钟才生效；看到 404 先等一会再刷新"]
    },
    "docker-basics": {
      level: "官方文档核对",
      platform: "Docker Desktop / Ubuntu + Docker Engine",
      date: "2026-12-17",
      pitfalls: ["Linux 上运行 docker 要加 sudo 或把用户加入 docker 组", "Windows 上要开 WSL2 或虚拟化支持", "容器删掉后数据也会丢，重要数据要挂载卷"]
    },
    "seo-basics": {
      level: "通用经验整理",
      platform: "Google Search Console / Bing / 百度搜索资源平台",
      date: "2026-12-17",
      pitfalls: ["robots.txt 写错会阻止搜索引擎抓取", "新站收录要几天到几周，不是提交就立刻出现", "百度收录和 Google 收录差别很大，按受众选平台"]
    },
    "api-relay": {
      level: "通用经验整理",
      platform: "各类第三方 API 服务",
      date: "2026-12-17",
      pitfalls: ["中转站跑路后余额可能拿不回", "用便宜模型冒充贵模型肉眼很难分辨", "别在不明中转站上传隐私文档"]
    },
    "windows-shortcuts": {
      level: "通用流程整理",
      platform: "Windows 10 / 11",
      date: "2026-12-17",
      pitfalls: ["笔记本键盘上的 Win 键可能被 Fn 组合占用", "游戏或远程软件会拦截快捷键", "截图快捷键被占用时可用开始菜单搜索“截图工具”"]
    },
    "reinstall-windows": {
      level: "通用流程整理",
      platform: "Windows 11 / 常见品牌笔记本与台式机",
      date: "2026-12-17",
      pitfalls: ["重装会清空所选分区，先备份", "不同品牌进启动菜单的按键不同", "装完可能缺网卡驱动，先准备好驱动或网线"]
    }
  };

  WB.testSummary = {
    date: "2026-12-17",
    urls: 51,
    urlOk: 48,
    auth: 3,
    server: "通过",
    note: "自动化检查：页面渲染、数据引用、外链可达性、本地反馈接口。注册、绑卡等流程仍需本人按下面的清单实测。"
  };

  WB.testTasks = [
    { id: "t-ai-chat", title: "在 DeepSeek（或其他国内平台）发出第一句话", article: "first-ai" },
    { id: "t-api-key", title: "在开放平台生成一个 API Key", article: "api-key" },
    { id: "t-dsh", title: "把 API Key 接进 DSH 并收到回复", article: "dsh-install" },
    { id: "t-chatgpt", title: "打开 ChatGPT 官网并登录（条件允许）", article: "chatgpt-guide" },
    { id: "t-monthly", title: "开通一次月付费订阅（需要父母卡或自己的卡）", article: "monthly-ai" },
    { id: "t-cancel", title: "找到并关闭某个订阅的自动续费", article: "subscription-cancel" },
    { id: "t-vps-create", title: "创建一台 VPS 并 SSH 登录成功", article: "vps-setup" },
    { id: "t-vps-nginx", title: "在 VPS 上部署 Nginx，浏览器看到欢迎页", article: "vps-setup" },
    { id: "t-git", title: "克隆一个公开仓库并做一次 commit", article: "git-basics" },
    { id: "t-ollama", title: "用 Ollama 运行一个本地小模型", article: "ollama-local" }
  ];
})();
