/* 零基础手册 · 目录、路线与版本补丁（加载在 data / articles-part* 之后） */
(function () {
  var WB = window.WB;
  var lists = {
    ch0: ["how-to-use"],
    ch1: ["start-desktop", "files-folders", "phone-basics", "pc-parts", "windows-shortcuts", "reinstall-windows"],
    ch2: ["zip", "img-convert", "pdf-basics", "video-formats"],
    ch3: ["netdisk-guide", "netdisk-advanced"],
    ch4: ["network-basics", "proxy-vpn-vps", "vpn-vps-pick", "download-types", "wifi-fix", "router-admin"],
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
      pitfalls: ["仓库文件要在根目录有 index.html", "Settings → Pages 里分支选 main、目录选 / (root)", "刚保存要等 1-2 分钟才生效，看到 404 先别慌"]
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
