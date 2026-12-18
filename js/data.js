/* 零基础手册 · 站点数据
 * 所有文章、路线、词典都在这里。改内容只改这个文件。
 */
window.WB = {
  site: {
    name: "零基础手册",
    tagline: "零基础电脑教程，以及真正用上 AI 的两条路：API Key 接入 / 月付费订阅。",
    version: "0.1.0",
    updated: "2026-12-17",
    license: "CC BY-SA 4.0",
    repo: "",
    feedback: { githubIssue: "", email: "" }
  },

  routes: [
    {
      id: "starter",
      icon: "monitor",
      title: "我是纯新手，从零开始",
      desc: "开机 → 文件 → 解压 → 认识 AI → 学会问 AI（之后再选 API 或月付）。",
      steps: ["start-desktop", "files-folders", "zip", "first-ai", "ask-ai"]
    },
    {
      id: "ai",
      icon: "chat",
      title: "先认识 AI（免费网页版）",
      desc: "先用免费网页版聊两句，之后再去接 API 或开月付。",
      steps: ["first-ai", "ask-ai"]
    },
    {
      id: "gpt",
      icon: "chat",
      title: "我就要用上 ChatGPT",
      desc: "先判断网络和账号条件，准备邮箱，再注册并发出第一句话。",
      steps: ["ai-conditions", "email-google", "chatgpt-guide"]
    },
    {
      id: "dsh",
      icon: "key",
      title: "路线 A：API Key 注册并接上",
      desc: "走完 = API Key 已在 DSH 里接上，能对话。",
      steps: ["api-key", "dsh-install"]
    },
    {
      id: "monthly",
      icon: "card",
      title: "路线 B：开通月付费订阅",
      desc: "走完 = 在 ChatGPT 等官方平台开通月付，并知道怎么取消续费。",
      steps: ["chatgpt-guide", "monthly-ai"]
    },
    {
      id: "build",
      icon: "window",
      title: "我要建站 / 玩 GitHub",
      desc: "从 GitHub 注册到自己的网页上线。",
      steps: ["github-register", "readme", "html-css-js", "github-pages", "domain-dns"]
    },
    {
      id: "ai-deep",
      icon: "book",
      title: "我想搞懂 AI 原理（由浅入深）",
      desc: "从 AI 是什么、大模型怎么工作，到 RAG、Agent、微调、推理模型。",
      steps: ["ai-map", "llm-how", "prompt-advanced", "rag", "agent-practice", "mcp-multimodal", "dl-basics", "aigc-principles", "comfyui", "finetune", "rlhf", "reasoning-models", "dify", "local-serving"]
    },
    {
      id: "dev",
      icon: "code",
      title: "我想学编程 / 做开发",
      desc: "GitHub → 命令行 → Git → VS Code → Python → 做一个网页并上线。",
      steps: ["github-register", "readme", "terminal-basics", "git-basics", "vscode-basics", "python-start", "node-npm", "html-css-js", "github-pages"]
    }
  ],

  chapters: [
    { id: "ch0", title: "开始之前", desc: "这个网站怎么用，以及怎么不迷路。", articles: ["how-to-use"] },
    { id: "ch1", title: "电脑与手机基础", desc: "开机、鼠标、桌面、文件。", articles: ["start-desktop", "files-folders"] },
    { id: "ch2", title: "文件、压缩与格式", desc: "为什么要压缩、图片格式。", articles: ["zip"], planned: ["图片转格式", "PDF 合并与拆分", "视频格式怎么看"] },
    { id: "ch3", title: "网盘与数据传输", desc: "网盘是什么、怎么选、怎么用。", articles: [], planned: ["网盘是什么", "各家网盘对比", "分享链接与提取码", "限速与会员", "同步与备份", "NAS 与自建网盘"] },
    { id: "ch4", title: "网络基础", desc: "IP、DNS、路由器、VPN 与 VPS。", articles: [], planned: ["网络是怎么通的", "代理、VPN、VPS 的区别", "下载与磁力是什么", "Wi-Fi 排错"] },
    { id: "ch5", title: "浏览器与搜索", desc: "Edge、插件、搜索技巧。", articles: [], planned: ["Edge 怎么用", "值得装的插件", "搜索技巧", "识别钓鱼网站"] },
    { id: "ch6", title: "账号与安全", desc: "邮箱、Google、密码、杀毒、桌面美化。", articles: [], planned: ["注册邮箱与 Google", "密码与两步验证", "杀毒软件怎么选", "桌面美化"] },
    { id: "ch7", title: "常用软件与效率", desc: "办公、截图、笔记、工具。", articles: [], planned: ["办公三件套", "截图与录屏", "笔记软件", "Everything 搜索"] },
    { id: "ch8", title: "故障排查", desc: "没网、没声音、电脑卡、弹窗广告。", articles: [], planned: ["连不上网", "电脑很卡", "弹窗广告", "文件打不开"] },
    { id: "ch9", title: "AI 入门与国内模型", desc: "大模型是什么，怎么用。", articles: ["first-ai", "ask-ai"], planned: ["什么是大模型", "提示词怎么写", "DeepSeek / Kimi / 通义 / 豆包怎么选"] },
    { id: "ch10", title: "国外 AI 模型", desc: "GPT、Gemini、Claude 与未成年人。", articles: [], planned: ["ChatGPT 怎么注册", "Gemini 怎么用", "Claude 怎么用", "中国用户常见的坑", "未成年人专场"] },
    { id: "ch11", title: "API Key、DSH 与绑卡", desc: "API Key、DSH、月付费订阅与绑卡。", articles: ["api-key", "dsh-install"], planned: ["绑卡与订阅怎么取消", "各家 API 平台对比", "余额与计费"] },
    { id: "ch12", title: "本地模型与 AI 工具", desc: "Ollama、画图、视频、编程。", articles: [], planned: ["Ollama 跑本地模型", "AI 画图工具", "AI 视频工具", "AI 编程工具"] },
    { id: "ch13", title: "元能力：不会就问 AI", desc: "会搜、会问、会验证。", articles: ["ask-ai"] },
    { id: "ch14", title: "GitHub 与开发入门", desc: "注册、README、命令行。", articles: [], planned: ["GitHub 注册", "看 README", "命令行入门", "Python 入门"] },
    { id: "ch15", title: "建站与部署", desc: "HTML、Pages、域名。", articles: [], planned: ["HTML / CSS / JS", "GitHub Pages", "Cloudflare Pages", "域名与 DNS"] },
    { id: "ch16", title: "VPS 与自建服务", desc: "SSH、防火墙、自建网盘。", articles: [], planned: ["VPS 怎么买", "SSH 登录", "Docker 入门", "自建博客与网盘"] },
    { id: "ch17", title: "自动化与进阶", desc: "脚本、爬虫、Agent。", articles: [], planned: ["批量改文件名", "定时任务", "API 调用", "Agent 与 MCP"] },
    { id: "ch18", title: "生活场景速查", desc: "传文件、打印、网课、游戏。", articles: [], planned: ["手机电脑传文件", "打印与扫描", "网课与作业", "游戏安装报错"] },
    { id: "ch19", title: "词典与为什么", desc: "术语大白话，和那些“为什么”。", articles: [], planned: ["术语词典（见顶部）", "为什么文件要压缩"] },
    { id: "ch20", title: "AI 原理与进阶（由浅入深）", desc: "从 AI 是什么、大模型怎么工作，到 RAG、Agent、微调、推理模型。用大白话讲原理。", articles: ["ai-map", "llm-how", "dl-basics", "rag", "finetune", "rlhf", "aigc-principles", "mcp-multimodal", "agent-practice", "local-serving", "prompt-advanced", "comfyui", "dify", "reasoning-models"] }
  ],

  articles: {
    "how-to-use": {
      id: "how-to-use",
      chapter: "ch0",
      title: "这个网站怎么用",
      summary: "三条路：跟着走、选目标、卡住了直接查。",
      time: "2 分钟",
      status: "ready",
      updated: "2026-12-17",
      intro: "不用一次学完。你只需要知道怎么开始、怎么往下走。",
      result: "知道怎么开始一条路线，也知道卡住时去哪找帮助。",
      keywords: ["使用说明", "新手", "怎么用", "模式", "进度"],
      steps: [
        {
          title: "选一条路",
          body: "在首页点“我完全不会，从第一步开始”，或者选一个目标（先用上 AI / 配 DSH / 建站）。打开一篇后，网站会记住你走到哪。",
          see: "页面顶部出现一条进度条，写着“第 1 / 5 篇”。"
        },
        {
          title: "每篇只做眼前这一步",
          body: "每篇开头会写：几分钟、几步、做完会怎样。做完一步，勾上“我做到了”，再点最下面的大按钮去下一步。",
          see: "每一步右边有一个小方框，勾上后会变绿。"
        },
        {
          title: "卡住了怎么办",
          body: "点顶部“我卡住了”，选你遇到的现象。找不到就点“复制提问模板”，去问现有的 AI。还没有 AI？先看“3 分钟用上免费 AI”那一篇。",
          see: "每篇底部都有一张“这里没解决？”的卡片。"
        },
        {
          title: "不用登录",
          body: "你的进度存在自己的浏览器里，不用注册。换浏览器或清缓存会丢进度。",
          see: "右上角没有登录按钮，只有“完整模式”和深浅色切换。"
        },
        {
          title: "想自己翻的时候",
          body: "点“切到完整模式”，就能看到全部目录、工具箱和词典。简洁模式只显示“下一步”，不显示完整目录。",
          see: "顶部多出“全部内容”等入口。"
        }
      ],
      stuck: ["找不到某个按钮？先看每步下面“你现在应该看到”那句说明。", "页面打不开？换 Edge 或 Chrome 再试。"],
      quiz: "在首页选一条路线，打开第一篇，勾上第一个“我做到了”。"
    },

    "start-desktop": {
      id: "start-desktop",
      chapter: "ch1",
      title: "第 1 步：认识你的电脑（5 分钟）",
      summary: "开机、看桌面、会用鼠标，还有找不到东西时怎么办。",
      time: "5 分钟",
      status: "ready",
      updated: "2026-12-17",
      intro: "第一次碰电脑没关系。这一篇只做一件事：让你知道桌面上的东西都叫什么。",
      result: "会开机、会打开“此电脑”、会用开始菜单找东西。",
      keywords: ["开机", "桌面", "鼠标", "任务栏", "开始菜单", "此电脑"],
      steps: [
        {
          title: "开机",
          body: "按一下电脑主机或笔记本上的电源键，等屏幕亮起来。要密码就输密码，没有就直接进桌面。",
          see: "整个屏幕亮起来，底下有一条横条，上面有时间。"
        },
        {
          title: "认识桌面上的四样东西",
          body: "<ul><li><b>桌面</b>：你现在看到的整个画面。</li><li><b>图标</b>：像“此电脑”“回收站”这样的小图案，双击能打开。</li><li><b>任务栏</b>：屏幕最下面那条横条。</li><li><b>开始菜单</b>：任务栏上的 Windows 图标（四个小方块），点一下能看到所有程序。</li></ul>",
          see: "你能指出上面每一样在哪。"
        },
        {
          title: "练三个动作",
          body: "① 双击“此电脑”图标；② 在桌面空白处点鼠标右键，看弹出的菜单，再点别处关掉；③ 把鼠标移到右下角时间上，停一秒看看。",
          see: "双击后打开了一个窗口，里面有 C:、D: 这样的盘。"
        },
        {
          title: "找不到东西就用搜索",
          body: "点开始菜单（Windows 图标），直接打字，比如输入“计算器”“画图”，然后回车。",
          see: "你打的字出现在搜索框里，下面出现对应的程序。"
        }
      ],
      stuck: ["鼠标点不动？换一个 USB 口重新插一下。", "屏幕黑了：按一下键盘或动一下鼠标，可能只是休眠。", "找不到“此电脑”：点开始菜单，直接搜索“此电脑”。"],
      quiz: "过关：双击打开“此电脑”，能看到 C: 或 D: 盘。"
    },

    "files-folders": {
      id: "files-folders",
      chapter: "ch1",
      title: "第 2 步：文件、文件夹放哪儿（8 分钟）",
      summary: "认识 C 盘 D 盘、新建文件夹、复制粘贴、删除和回收站、找到下载的文件。",
      time: "8 分钟",
      status: "ready",
      updated: "2026-12-17",
      intro: "文件就像纸，文件夹就像抽屉。这一篇教你把东西放好、找得到。",
      result: "会在 D 盘建文件夹、会复制粘贴、删错了能从回收站找回来。",
      keywords: ["文件", "文件夹", "路径", "C盘", "D盘", "复制", "粘贴", "删除", "回收站", "下载目录"],
      steps: [
        {
          title: "打开“此电脑”",
          body: "双击桌面上的“此电脑”。里面能看到“本地磁盘 C:”“本地磁盘 D:”。<b>C 盘是系统盘</b>，别乱删里面的东西；<b>D 盘</b>用来放你自己的文件。没有 D 盘也没关系，就在 C 盘里建个自己的文件夹。",
          see: "窗口里列出你的磁盘。"
        },
        {
          title: "打开一个文件夹",
          body: "双击进入文件夹。上方有一条“地址栏”，显示你现在在哪；点地址栏左边的箭头可以返回上一级。",
          see: "地址栏里的路径变了，比如显示“此电脑 > 本地磁盘 (D:)”。"
        },
        {
          title: "新建文件夹并改名",
          body: "在文件夹空白处点右键 → 新建 → 文件夹 → 直接打字起名 → 回车。",
          see: "多了一个黄色文件夹，名字是你刚打的。"
        },
        {
          title: "复制、剪切、粘贴",
          body: "右键一个文件 → 复制（或剪切）→ 打开目标文件夹 → 空白处右键 → 粘贴。<b>快捷键</b>：Ctrl+C 复制、Ctrl+X 剪切、Ctrl+V 粘贴。复制是留两份，剪切是搬走。",
          see: "目标文件夹里出现了这个文件。"
        },
        {
          title: "删除和找回",
          body: "右键文件 → 删除（或者按键盘上的 Delete）。文件会进“回收站”。在桌面找到回收站，点开，右键被删的文件 → 还原。清空回收站之后就不容易找回了。",
          see: "被删的文件出现在回收站里。"
        },
        {
          title: "下载的文件在哪",
          body: "浏览器里按 Ctrl+J 打开下载记录，能看到下载的文件。Windows 默认一般在“下载”文件夹（路径类似 C:\\Users\\你的用户名\\Downloads）。",
          see: "列表里能看到你下载过的文件，旁边有“在文件夹中显示”。"
        }
      ],
      stuck: ["找不到文件夹？看地址栏，点左边的返回箭头。", "粘贴不了？确认你复制的是文件，不是桌面快捷方式。", "删错了：去回收站右键“还原”。"],
      quiz: "在 D 盘（没有就在 C 盘）新建一个文件夹，取名“我的第一份文件”，再把桌面任意一个文件复制进去。"
    },

    "zip": {
      id: "zip",
      chapter: "ch2",
      title: "第 3 步：为什么要压缩？怎么解压（6 分钟）",
      summary: "压缩包是什么、为什么省空间、zip/rar/7z 的区别、怎么解压、密码怎么办。",
      time: "6 分钟",
      status: "ready",
      updated: "2026-12-17",
      intro: "下载东西时经常遇到一个“打不开”的文件——它可能是压缩包。",
      result: "知道压缩包为什么存在，能自己解压一个压缩包。",
      keywords: ["压缩", "解压", "zip", "rar", "7z", "压缩包", "密码", "分卷", "为什么压缩"],
      steps: [
        {
          title: "为什么要压缩（先懂原理）",
          body: "<ul><li><b>变小</b>：把文件里重复的信息压掉，体积变小，下载和传输更快。</li><li><b>打包</b>：把几十个文件装进一个，不容易丢。</li><li><b>加密</b>：加上密码，别人没密码打不开。</li><li><b>无损还是有损</b>：压缩包都是无损的（解压后和原来一模一样）。而照片、视频的“压缩”常常是有损的，会牺牲一点画质换体积。</li></ul>",
          see: "你能说出压缩的三个好处。"
        },
        {
          title: "先认识后缀",
          body: "文件名结尾是 .zip、.rar、.7z、.tar.gz 的，都是压缩包。看不到后缀？在文件夹上方点“查看”，勾选“文件扩展名”（Windows 11 在“查看 → 显示 → 文件扩展名”）。",
          see: "文件名后面出现了 .jpg、.txt、.zip 这样的字样。"
        },
        {
          title: "解压",
          body: "Windows 11 自带解压：右键压缩包 → “全部解压缩…” → 选一个位置（比如当前文件夹）→ 点“提取”。如果右键没有这个选项，就装一个 <b>7-Zip</b>：去官网 7-zip.org 下载安装。",
          see: "生成了一个和压缩包同名的新文件夹，里面就是解压出来的文件。"
        },
        {
          title: "7-Zip 怎么用（可选）",
          body: "装好 7-Zip 后，右键压缩包 → 7-Zip → 选“解压到当前文件夹”或“解压到 xxx\\”。",
          see: "右键菜单里多了一个“7-Zip”选项。"
        },
        {
          title: "要密码 / 分卷怎么办",
          body: "提示要密码：文件名或分享说明里通常会写“解压密码”，找分享的人要。看到 part1.rar、part2.rar 或 .001、.002，把这些分卷全部下载到同一个文件夹，再右键第一个解压。",
          see: "所有分卷都在同一个文件夹里，解压的是文件名为 part1 或 .001 的那个。"
        }
      ],
      stuck: ["双击压缩包里面的文件打不开？先解压再打开。", "右键没有“解压”？装 7-Zip 或 WinRAR。", "提示“文件损坏”：多半没下载完整，重新下载。", "要密码：问分享的人，别乱下所谓“破解工具”。"],
      quiz: "找一个压缩包（没有就右键一个文件夹 → 压缩为 ZIP），再用右键解压到一个新文件夹。"
    },

    "first-ai": {
      id: "first-ai",
      chapter: "ch9",
      title: "3 分钟用上免费 AI（不用绑卡）",
      summary: "选一个国内能直接上的 AI，手机号登录，发出你的第一句话。",
      time: "3 分钟",
      status: "ready",
      updated: "2026-12-17",
      intro: "不用国外账号，不用银行卡。下面四家任选一家，网页版免费就能用。",
      result: "能打开一个 AI、登录、发出第一句话、得到回答。",
      keywords: ["AI", "大模型", "DeepSeek", "Kimi", "通义", "豆包", "免费", "不用绑卡", "注册", "手机号"],
      steps: [
        {
          title: "选一家打开（任选）",
          body: "<ul><li><b>DeepSeek</b>：chat.deepseek.com</li><li><b>Kimi</b>：kimi.moonshot.cn</li><li><b>通义</b>：tongyi.aliyun.com</li><li><b>豆包</b>：doubao.com</li></ul>在浏览器地址栏输入网址，或者直接搜名字认准官网。",
          see: "打开了一个聊天页面，中间有个输入框，像发微信一样。"
        },
        {
          title: "登录",
          body: "用手机号收验证码登录，或者微信/支付宝扫码。第一次会弹用户协议，点同意。",
          see: "输入框能打字了，说明登录成功。"
        },
        {
          title: "发第一句话",
          body: "在底部输入框打字：<b>“你好，我是完全新手，请用简单的话告诉我你能干什么。”</b> 然后按回车或点发送。",
          see: "屏幕上出现它正在输入，过几秒就有一段回答。"
        },
        {
          title: "继续追问",
          body: "接着打：<b>“请举三个我能马上用上的例子。”</b> 看它怎么回答。",
          see: "回答会接着上一条继续展开。"
        },
        {
          title: "换一家试试",
          body: "把同一个问题复制到另一家，看看回答有什么不一样。",
          see: "两家的回答风格不同，这很正常。"
        }
      ],
      stuck: ["验证码收不到？等 30 秒再点重发，检查短信拦截。", "页面打不开？换一家或换 Edge 浏览器。", "提示要绑卡？你点到了会员/充值页，返回普通聊天页，免费版不用绑卡。"],
      quiz: "让 AI 用三句话解释“什么是压缩包”，看看它说得对不对（你刚在“为什么要压缩”里学过）。"
    },

    "ask-ai": {
      id: "ask-ai",
      chapter: "ch13",
      title: "不会就问 AI：最重要的一课",
      summary: "卡住时怎么问，才能让 AI 真正帮到你；还有一段能直接复制的提问模板。",
      time: "5 分钟",
      status: "ready",
      updated: "2026-12-17",
      intro: "这个网站写不完所有情况。真正的“大神”能力，是遇到没写过的东西时，知道怎么问。",
      result: "有一份随用随抄的提问模板，知道怎么让 AI 一步步教你、怎么判断它对不对。",
      keywords: ["问AI", "提问", "模板", "提示词", "卡住", "怎么问", "报错", "截图"],
      steps: [
        {
          title: "记住四件事",
          body: "问 AI 时说清楚：<b>你是什么环境</b>（Windows 几、什么手机）、<b>你要做什么</b>、<b>你现在看到什么</b>（报错/屏幕文字）、<b>你试过什么</b>。",
          see: "你心里能填出这四项。"
        },
        {
          title: "直接复制这段模板",
          body: "把下面方框里的内容复制，换成你的情况，发给 AI：",
          template: "我是一名完全新手，我用的是 [Windows 11 / Windows 10 / 安卓手机 / iPhone]。\n我想完成：[你的目标]。\n我现在做到第 [X] 步，屏幕上显示：\n[把报错或屏幕上的文字原样抄在这里，或者发截图]\n我已经试过：[你试过的操作]。\n请一步一步教我，每一步告诉我应该看到什么；如果我看不到你说的按钮，也请告诉我该点哪里。",
          see: "你把模板粘贴进了 AI 的输入框，并替换了方括号里的内容。"
        },
        {
          title: "截图更省事",
          body: "按 <b>Win + Shift + S</b> 框选屏幕，截图会进剪贴板，去 AI 输入框按 Ctrl+V 粘贴就能发。",
          see: "AI 的输入框里出现了一张图片预览。"
        },
        {
          title: "回答太深就让它再说简单点",
          body: "回它一句：<b>“说得简单点，一步一步来”</b> 或 <b>“先只告诉我第一步”</b>。不要不好意思，让它重说是它的工作。",
          see: "AI 把回答改成了更短、更具体的步骤。"
        },
        {
          title: "判断它说得对不对",
          body: "重要操作先看官网；不确定就让它“给出官方链接”，自己点开核对；也可以换一家 AI 问同一个问题。AI 会编，别全信。",
          see: "你至少验证过一次 AI 的说法（比如打开了它给的官网）。"
        },
        {
          title: "这些不要发给 AI",
          body: "密码、身份证号、银行卡号、家庭住址、你的 API Key。",
          see: "你发出的内容里没有上面这些。"
        }
      ],
      stuck: ["AI 回答跑题了？把目标再写具体一点。", "它说“做不到”？换一种问法或换一家。", "不确定对不对？让它给官方链接，自己点开看。"],
      quiz: "把“我怎么在电脑上截图”丢给 AI，让它一步一步教你，然后照做一次。"
    },

    "api-key": {
      id: "api-key",
      chapter: "ch11",
      title: "API Key 是什么",
      summary: "一句话解释 API 和 API Key，怎么申请、放哪、别泄露，以及不绑卡的免费路线。",
      time: "6 分钟",
      status: "ready",
      updated: "2026-12-17",
      intro: "你会听到“Key”“API 密钥”“令牌”，其实都是一个东西：一把钥匙。",
      result: "知道 API Key 是什么、去哪生成、怎么保存、为什么不能给别人。",
      keywords: ["API", "API Key", "密钥", "令牌", "DeepSeek", "平台", "额度", "余额"],
      steps: [
        {
          title: "一句话理解",
          body: "可以把 <b>API</b> 想象成两个程序之间说话的门，<b>API Key</b> 就是开门的钥匙。你给软件配一把钥匙，它才能替你向 AI 发消息、干活。",
          see: "你不再把 Key 当成什么神秘的东西。"
        },
        {
          title: "在哪里生成（以 DeepSeek 为例）",
          body: "打开 platform.deepseek.com → 登录 → 左侧找到“API keys” → 点“创建 API key” → 名字随便填 → 生成后<b>马上复制保存</b>。其他平台的菜单名会略有不同，找“API keys / API 密钥 / 密钥管理”就行。",
          see: "屏幕上出现一串很长的字母数字组合，通常以 sk- 开头。"
        },
        {
          title: "放到哪里",
          body: "粘贴到你要用的软件里（比如 DSH 的设置）。不要发到群里、不要传到 GitHub、不要截图给别人看。",
          see: "软件里显示“已保存”或“连接成功”。"
        },
        {
          title: "免费还是花钱",
          body: "新注册一般有赠送额度或免费模型，用多少算多少，注意看余额。没有银行卡就先用免费额度，别急着绑卡。",
          see: "平台里能看到的“余额 / 用量 / 赠送额度”数字。"
        },
        {
          title: "用不了了怎么办",
          body: "常见原因：额度用完、复制时多了空格、Key 被删、余额不足。回平台重新生成一个，再粘贴一次。",
          see: "新 Key 粘贴后能用，或者平台提示你充值/换免费模型。"
        },
        {
          title: "泄露了怎么办",
          body: "马上回平台删除旧的 Key，再新建一个。以后把 Key 当成密码看待。",
          see: "旧 Key 旁边显示已删除/已禁用。"
        }
      ],
      stuck: ["找不到 API keys？在平台设置里搜“key”或“密钥”。", "粘贴后报错？检查前后有没有空格。", "提示余额不足：用免费额度或换平台。"],
      quiz: "在任意一个 AI 平台的 API 设置里找到“API keys”入口，不用真的生成也可以。"
    },

    "dsh-install": {
      id: "dsh-install",
      chapter: "ch11",
      title: "DSH（DeepSeek Harness）怎么装、怎么跑起来",
      summary: "从下载到第一次启动。这篇还在按最新版本补图和步骤。",
      time: "10 分钟",
      status: "draft",
      updated: "2026-12-17",
      intro: "DSH 是一个在电脑上用的 AI 工具，能把模型、本地文件和各种工具连起来。这篇先给你骨架，具体按钮按你装的版本核对。",
      result: "知道 DSH 是什么，以及装好之后怎么配上 Key、发出第一句话。",
      keywords: ["DSH", "DeepSeek Harness", "安装", "配置", "API Key", "客户端"],
      steps: [
        {
          title: "先认识 DSH",
          body: "它本身不是模型，更像一个“工作台”：你在里面选模型、贴 API Key、让它读写文件或跑命令。",
          see: "你能说出 DSH 和“网页版 AI 聊天”的区别。"
        },
        {
          title: "下载安装包",
          body: "去官方发布页，选对应你系统的安装包下载。打开安装包后一路下一步。（这一篇的下载地址和截图待补。）",
          see: "下载文件夹里出现安装包，安装完后桌面/开始菜单出现 DSH 图标。"
        },
        {
          title: "配置 API Key",
          body: "打开 DSH → 设置 → 找到模型 / API 配置 → 粘贴你的 Key → 选一个模型 → 保存。",
          see: "设置页显示已保存，或者出现“连接成功”。"
        },
        {
          title: "发第一句话",
          body: "新建一个对话，发：<b>“你好，请用简单的话介绍一下你能帮我做什么。”</b>",
          see: "DSH 回复了一段话，说明已经跑通。"
        }
      ],
      stuck: ["装不上？确认安装包是 Windows 版、并且有管理员权限。", "连不上模型？检查 Key 前后有没有空格、网络是否正常。", "提示模型不可用？换一个模型名再试。"],
      quiz: "在 DSH 里成功发出一句话并收到回答。",
      todoNote: "这篇是草稿：下载地址、界面截图和具体按钮待作者实测后补齐。"
    }
  },

  glossary: [
    { term: "API", short: "程序之间说话的门。软件通过它让 AI 帮它干活。" },
    { term: "API Key", short: "开这扇门的钥匙，通常以 sk- 开头。别给别人看。" },
    { term: "Token", short: "AI 算钱的单位，大概一段文字就是一些 token。聊天免费时不用管。" },
    { term: "大模型", short: "训练了海量文字、能对话和写东西的 AI，比如 DeepSeek、GPT。" },
    { term: "提示词", short: "你发给 AI 的那段话。说清情况和要求，效果会好很多。" },
    { term: "幻觉", short: "AI 一本正经地说错话。重要信息要自己核对。" },
    { term: "代理", short: "帮你中转网络请求的服务，常用于访问某些网站。" },
    { term: "VPN", short: "把网络连接加密并转到另一地的技术，和 VPS 不是一回事。" },
    { term: "VPS", short: "租来的一台远程电脑（服务器），可以放在那儿一直运行东西。" },
    { term: "IP", short: "网络里一台设备的门牌号。" },
    { term: "DNS", short: "把网址翻译成 IP 的通讯录。" },
    { term: "域名", short: "网站的名字，比如 baidu.com。" },
    { term: "端口", short: "一台服务器上不同服务的门牌号，比如 443、80。" },
    { term: "SSH", short: "远程登录 VPS 的命令行方式。" },
    { term: "压缩包", short: "把多个文件压小、打包在一起的文件，常见后缀 .zip .rar .7z。" },
    { term: "网盘", short: "放在网上的硬盘，登账号就能上传、下载、分享。" },
    { term: "GitHub", short: "存放代码和公开项目的网站，程序员常用。" },
    { term: "Git", short: "记录代码每次修改的工具，常和 GitHub 一起用。" },
    { term: "命令行", short: "用打字下命令来操作电脑，不用鼠标点菜单。" },
    { term: "环境变量", short: "系统里存的一些配置值，程序运行时会读取。" },
    { term: "显卡", short: "负责画面显示和 AI 计算的硬件，跑本地 AI 时看重它。" },
    { term: "内存", short: "临时干活的桌子，越大越能同时开很多东西。" },
    { term: "固态硬盘", short: "比老式机械硬盘快得多的存储，现在电脑基本都是它。" },
    { term: "驱动", short: "让系统认识硬件的说明书/翻译。" },
    { term: "杀毒软件", short: "检测和清理病毒、木马的软件。Windows 自带安全中心就够用。" },
    { term: "浏览器插件", short: "装在浏览器上的小功能，比如广告拦截、翻译。" },
    { term: "PWA", short: "可以把网页“添加到桌面”像 App 一样打开的技术。" },
    { term: "上下文长度", short: "模型一次对话里能记住、能处理的文字量。太长会忘记前面。" },
    { term: "多模态", short: "能处理文字、图片、音频等多种内容。" },
    { term: "推理模型", short: "先想步骤再回答的模型，适合难题，回答慢一些。" },
    { term: "训练 / 推理", short: "训练是造模型，推理是使用模型回答问题。" },
    { term: "微调", short: "用专门数据继续训练模型，让它更适合某个任务。" },
    { term: "量化", short: "把模型压小以便在普通电脑上跑，可能损失一点质量。" },
    { term: "显存", short: "显卡上的内存，跑本地 AI、AI 画图时很关键。" },
    { term: "内存（RAM）", short: "临时干活的桌子，关机清空；不是存文件的地方。" },
    { term: "硬盘 / SSD", short: "真正存文件的地方；SSD 比机械硬盘快得多。" },
    { term: "分区", short: "把一块硬盘分成 C 盘、D 盘等区域。" },
    { term: "快捷方式", short: "带小箭头的图标，只是一个入口；删它不会删原文件。" },
    { term: "路径", short: "文件在电脑里的位置，比如 C:\\Users\\名字\\Desktop。" },
    { term: "扩展名", short: "文件名最后的后缀，如 .txt、.jpg，决定用什么打开。" },
    { term: "客户端 / 服务端", short: "客户端是装在你设备上的软件；服务端在远端服务器上运行。" },
    { term: "云端", short: "别人服务器上的存储和计算。" },
    { term: "同步", short: "两个地方保持一致；一边删了，另一边通常也会删。" },
    { term: "内网穿透", short: "让外网可以访问你家内网里的设备。" },
    { term: "NAS", short: "放在家里的私有网盘/存储设备。" },
    { term: "中转站", short: "第三方把官方 API 转卖给你，可能跑路、限速或泄露聊天。" },
    { term: "聚合平台", short: "一个账号调多家模型的正规平台，比如 OpenRouter、硅基流动。" },
    { term: "套壳站", short: "长得像官方、实际是第三方接入的网站，别在里面输官方密码。" },
    { term: "共享号", short: "多人共用一个账号，容易封号、丢记录、被盗刷。" },
    { term: "订阅 / 月付费", short: "按月自动扣费的会员，比如 ChatGPT Plus、Claude Pro。" },
    { term: "Base URL", short: "API 的接口地址，客户端里要和 Key 一起填。" },
    { term: "OpenAI 兼容", short: "按 OpenAI 的接口格式发请求，很多客户端都能通用。" },
    { term: "Docker / 镜像 / 容器", short: "Docker 是打包运行程序的工具；镜像是安装包，容器是跑起来的实例。" },
    { term: "401 / 402 / 429", short: "API 常见报错：Key 错 / 余额不足 / 请求太多被限速。" },
    { term: "开源", short: "源代码公开、可查看、修改和分发，不一定免费商用。" },
    { term: "破解版", short: "非官方修改版，常带木马或捆绑软件，别装。" },
    { term: "Git worktree", short: "同一个仓库的多个独立工作目录，可以并行干活、互不打扰。" },
    { term: "机器学习", short: "不直接写规则，而是给例子让程序自己找规律。" },
    { term: "深度学习", short: "用多层神经网络做机器学习。" },
    { term: "神经网络", short: "很多简单计算层叠起来，输入经过一层层处理得到输出。" },
    { term: "参数", short: "模型里可调的数字，像它学到的经验；7B 指 70 亿个参数。" },
    { term: "Embedding（向量）", short: "把文字/图片变成一串数字，意思相近的离得近。" },
    { term: "向量数据库", short: "存向量、按相似度搜索的数据库，RAG 常用。" },
    { term: "Transformer", short: "现在大模型常用的网络结构，核心是注意力机制。" },
    { term: "注意力机制", short: "让模型知道当前该重点看上下文里的哪几个词。" },
    { term: "梯度下降", short: "训练时沿让误差变小的方向，一小步一小步调整参数。" },
    { term: "反向传播", short: "把输出误差从后往前分给每个参数，告诉它该怎么改。" },
    { term: "过拟合", short: "模型把训练数据死记硬背，换新题就不会了。" },
    { term: "RAG", short: "检索增强生成：先查资料，再让模型照着资料回答。" },
    { term: "LoRA / QLoRA", short: "省资源的微调方法：只训练一小块附加参数，QLoRA 再加量化。" },
    { term: "蒸馏", short: "用强的大模型教出一个更小、更省资源的小模型。" },
    { term: "RLHF", short: "基于人类反馈的强化学习：按人的偏好给回答打分，让模型变“听话”。" },
    { term: "对齐", short: "让模型按人类希望的方式回答（有用、诚实、不伤人）。" },
    { term: "扩散模型", short: "AI 画图的常见原理：从噪声一步步去噪生成图像。" },
    { term: "ReAct", short: "Agent 的工作方式：想一步 → 调用工具 → 看结果 → 再想下一步。" },
    { term: "思维链（CoT）", short: "让模型把推理步骤一步步写出来，再做回答。" },
    { term: "提示注入", short: "藏在网页/文件里的坏指令，想让 AI 忽略原来的要求。要防。" },
    { term: "结构化输出", short: "让模型按 JSON 等固定格式输出，方便程序解析。" },
    { term: "vLLM", short: "在服务器上高效运行大模型的开源推理框架。" },
    { term: "模型大小（B）", short: "参数数量，7B = 70 亿；越大通常越强也越吃资源。" },
    { term: "Node.js", short: "让 JavaScript 在浏览器外运行的运行环境，很多工具依赖它。" },
    { term: "npm / pnpm", short: "Node 的包管理器，用来安装项目依赖；pnpm 更快更省空间。" },
    { term: "pip", short: "Python 的包管理器，用 pip install 安装第三方库。" },
    { term: "PowerShell", short: "Windows 自带的命令行工具，比 CMD 更现代。" },
    { term: "BIOS / UEFI", short: "开机时的底层固件设置，用来选启动盘、改启动顺序。" },
    { term: "ISO 镜像", short: "系统安装光盘的镜像文件，用来做启动盘或装系统。" },
    { term: "启动盘", short: "写入了系统镜像的 U 盘，插上可从它启动来装系统。" },
    { term: "Linux", short: "服务器常用的免费操作系统，VPS 上基本都用它。" },
    { term: "sudo", short: "用管理员权限执行一条命令。" },
    { term: "apt", short: "Ubuntu/Debian 的软件包管理命令，用 apt install 装软件。" },
    { term: "systemctl", short: "管理 Linux 后台服务的命令，如启动/停止/查看状态。" },
    { term: "chmod", short: "修改文件权限的命令。" },
    { term: "分支（branch）", short: "代码的一条平行版本线，可以互不影响地改。" },
    { term: "commit", short: "Git 里提交一次修改，带一个说明。" },
    { term: "clone / push / pull", short: "克隆远程仓库到本地 / 把本地提交推到远程 / 把远程更新拉回来。" },
    { term: "Pull Request（PR）", short: "在 GitHub 上请求把分支的修改合并进主分支。" },
    { term: "PATH", short: "系统查找命令的目录列表；装了程序要加进 PATH 才能在终端直接调用。" },
    { term: "DHCP", short: "路由器自动给设备分配 IP 地址的服务。" },
    { term: "NAT", short: "把家里的多个内网设备共用一个公网 IP 上网的技术。" },
    { term: "内网 IP / 公网 IP", short: "局域网内部用的地址 / 互联网上可直接访问的地址。" },
    { term: "路由器后台", short: "用浏览器进路由器管理页面，改 Wi-Fi 密码、DNS 等。" }
  ],

  symptoms: [
    { id: "s-need-help", title: "我不知道下一步该干嘛", hint: "先在首页选一条路线，或打开“3 个问题”测试。", target: "how-to-use" },
    { id: "s-can-not-open", title: "下载的文件打不开", hint: "可能是压缩包；先看后缀是不是 .zip / .rar / .7z。", target: "zip" },
    { id: "s-no-net", title: "连不上网 / 页面打不开", hint: "检查 Wi-Fi、重启路由器，或换个网站试试。", target: "wifi-fix", aiQuery: "我的电脑连不上网 / 网页打不开，请一步一步教我排查。" },
    { id: "s-code", title: "收不到验证码", hint: "等 30 秒重发，检查短信拦截；还不行就换一个登录方式。", target: "first-ai" },
    { id: "s-api", title: "API Key 不知道在哪 / 报错", hint: "看“API Key 是什么”那一篇的入口说明。", target: "api-key" },
    { id: "s-ai", title: "AI 的回答我看不懂", hint: "让它“说得简单点，一步一步来”。", target: "ask-ai" },
    { id: "s-slow", title: "电脑很卡 / C 盘满了", hint: "先关掉不用的程序、重启一次，再看这篇按顺序查。", target: "slow-pc", aiQuery: "我的 Windows 电脑很卡 / C 盘满了，请一步一步教我怎么清理。" },
    { id: "s-popup", title: "弹窗广告关不掉", hint: "先别乱点关闭，看看是浏览器插件还是某个软件在弹。", target: "popup-ads", aiQuery: "我的 Windows 电脑总是弹广告，请一步一步教我怎么查是哪个软件弹的。" },
    { id: "s-bind", title: "注册时提示要绑卡", hint: "你可能点到了付费/会员页；回到普通聊天页，免费版通常不用绑卡。", target: "subscription-cancel" },
    { id: "s-note", title: "网盘下载很慢", hint: "免费用户常被限速，看这篇了解原因和办法。", target: "netdisk-advanced", aiQuery: "网盘下载很慢，请告诉我免费用户有哪些正常办法和注意事项。" },
    { id: "s-transfer", title: "手机和电脑怎么传文件", hint: "微信文件传输助手、数据线、LocalSend、网盘都可以。", target: "phone-pc-transfer", aiQuery: "怎么把手机里的文件传到 Windows 电脑？请一步一步教我。" },
    { id: "s-dsh", title: "DSH 装不上 / 连不上模型", hint: "看 DSH 那一篇的安装和排错。", target: "dsh-install" },
    { id: "s-shot", title: "不知道怎么截图 / 录屏", hint: "Win+Shift+S 截图，Win+Alt+R 录屏，看这篇。", target: "screenshot-record" },
    { id: "s-print", title: "打印机连不上 / 打不了", hint: "检查连接和驱动，看这篇。", target: "print-scan" },
    { id: "s-game", title: "游戏装不上 / 启动报错", hint: "运行库、显卡驱动、路径问题，看这篇。", target: "game-errors" },
    { id: "s-software", title: "不知道去哪下软件", hint: "只认官网和 Microsoft Store，看这篇避开捆绑。", target: "software-install" },
    { id: "s-phone", title: "手机空间不够 / 不会截图", hint: "清理空间、截图、传文件、备份都在这篇。", target: "phone-basics" },
    { id: "s-sound", title: "电脑没声音", hint: "先看静音、输出设备和插孔，再看这篇。", target: "pc-no-sound" },
    { id: "s-card", title: "未成年没有卡，怎么开月付", hint: "用父母同意并操作的卡，或国内支付宝/微信会员，或先用 API 免费额度。", target: "monthly-ai" },
    { id: "s-relay", title: "分不清官方、中转站、套壳站", hint: "看域名、看价格、看它要不要你交官方账号密码。", target: "api-relay" },
    { id: "s-vps-setup", title: "买了 VPS 不会用 / 不知道买哪家", hint: "看这篇：选服务商 → 开机器 → SSH → 安全 → 部署 Nginx。", target: "vps-setup" },
    { id: "s-privacy", title: "上网隐私 / 接到自称网警、公安的电话", hint: "看这篇：隐私最小化、账号安全，以及电话里怎么冷静应对。", target: "safe-browsing" },
    { id: "s-git", title: "Git / GitHub 不会用", hint: "看 Git 入门和“看懂 README”。", target: "git-basics" },
    { id: "s-account", title: "账号被盗 / 忘记密码 / 被封", hint: "先改主邮箱，再看这篇处理顺序。", target: "account-recovery" },
    { id: "s-shortcut", title: "想学 Windows 快捷键", hint: "复制粘贴、截图、切窗口、任务管理器都在这一篇。", target: "windows-shortcuts" },
    { id: "s-reinstall", title: "想重装 Windows / 做启动盘", hint: "先备份，再看这篇的完整流程和注意事项。", target: "reinstall-windows" },
    { id: "s-router", title: "想改 Wi-Fi 密码 / DNS", hint: "看路由器后台这篇：找地址、登录、改设置。", target: "router-admin" },
    { id: "s-linux", title: "Linux 命令看不懂", hint: "ls、cd、apt、systemctl、ufw 都在这一篇。", target: "linux-basics" }
  ],

  tools: [
    {
      group: "AI 对话与客户端",
      items: [
        { name: "Cherry Studio", desc: "桌面 AI 聊天客户端，可以填自己的 API Key，多模型切换。", tag: "免费", url: "https://github.com/CherryHQ/cherry-studio" },
        { name: "Chatbox", desc: "轻量 AI 聊天客户端，支持多家模型和 API。", tag: "免费", url: "https://github.com/Bin-Huang/chatbox" },
        { name: "LobeChat", desc: "自己搭建的 AI 聊天网页界面，界面好看、插件多。", tag: "开源", url: "https://github.com/lobehub/lobe-chat" },
        { name: "Open WebUI", desc: "自托管的 AI 聊天网页界面，适合接本地或自己的 API。", tag: "开源", url: "https://github.com/open-webui/open-webui" },
        { name: "Ollama", desc: "在自己电脑上跑本地模型，不联网也能用。", tag: "免费", url: "https://ollama.com" },
        { name: "LM Studio", desc: "带界面的本地模型运行工具，下载模型就能聊。", tag: "免费", url: "https://lmstudio.ai" },
        { name: "沉浸式翻译", desc: "浏览器插件，把英文网页变成中英对照。", tag: "免费/付费", url: "https://immersivetranslate.com" }
      ]
    },
    {
      group: "AI 编程",
      items: [
        { name: "Orca", desc: "开源桌面 IDE，把 Claude Code、Codex、Gemini CLI 等编码智能体并排跑在各自的 git worktree 里。", tag: "开源", url: "https://orca.dev" },
        { name: "Cursor", desc: "带 AI 的代码编辑器，适合让 AI 帮忙写程序。", tag: "免费额度", url: "https://cursor.com" },
        { name: "Trae", desc: "字节出的 AI 编辑器，国内实名注册可用。", tag: "免费额度", url: "https://www.trae.ai" },
        { name: "VS Code", desc: "最常用的免费代码编辑器，装插件后可接 Copilot 等 AI。", tag: "免费", url: "https://code.visualstudio.com" },
        { name: "Claude Code", desc: "Anthropic 的终端 AI 编程工具。", tag: "需 API", url: "https://www.anthropic.com/claude-code" },
        { name: "Cline", desc: "VS Code 里的开源 AI 编程助手。", tag: "开源", url: "https://github.com/cline/cline" },
        { name: "Aider", desc: "在终端里让 AI 读写代码、改文件的工具。", tag: "开源", url: "https://aider.chat" }
      ]
    },
    {
      group: "AI 画图 / 视频 / 音频",
      items: [
        { name: "即梦", desc: "国内可直接用的 AI 画图和视频工具，手机号登录。", tag: "免费额度", url: "https://jimeng.jianying.com" },
        { name: "可灵", desc: "快手出的 AI 视频/画图工具。", tag: "免费额度", url: "https://klingai.com" },
        { name: "LiblibAI", desc: "国内 AI 画图社区，模型多，有在线生成。", tag: "免费额度", url: "https://www.liblib.art" },
        { name: "ComfyUI", desc: "在自己的显卡上跑 AI 画图，自由度高、上手难。", tag: "开源", url: "https://github.com/comfyanonymous/ComfyUI" },
        { name: "Suno", desc: "输入歌词和风格生成歌曲（国外服务）。", tag: "免费额度", url: "https://suno.com" },
        { name: "GPT-SoVITS", desc: "开源的语音克隆和语音合成，适合本地折腾。", tag: "开源", url: "https://github.com/RVC-Boss/GPT-SoVITS" },
        { name: "CosyVoice", desc: "开源的语音合成项目。", tag: "开源", url: "https://github.com/FunAudioLLM/CosyVoice" }
      ]
    },
    {
      group: "AI 知识库 / 智能体 / API",
      items: [
        { name: "Dify", desc: "搭自己的 AI 应用、知识库、聊天机器人。", tag: "开源/付费", url: "https://dify.ai" },
        { name: "Coze", desc: "扣子，字节的智能体搭建平台（国内版）。", tag: "免费额度", url: "https://www.coze.cn" },
        { name: "FastGPT", desc: "开源的知识库问答和 AI 应用平台。", tag: "开源", url: "https://fastgpt.in" },
        { name: "n8n", desc: "可视化工作流自动化，可以串起 AI 和各种服务。", tag: "开源", url: "https://n8n.io" },
        { name: "OpenRouter", desc: "一个账号调用多家国外模型的 API 平台。", tag: "免费额度", url: "https://openrouter.ai" },
        { name: "硅基流动", desc: "国内 API 聚合平台，注册送额度。", tag: "免费额度", url: "https://siliconflow.cn" }
      ]
    },
    {
      group: "电脑常用工具",
      items: [
        { name: "7-Zip", desc: "免费开源的解压/压缩软件。", tag: "免费", url: "https://www.7-zip.org" },
        { name: "Everything", desc: "秒搜电脑里的文件，比 Windows 自带搜索快得多。", tag: "免费", url: "https://www.voidtools.com" },
        { name: "PowerToys", desc: "微软出品的效率小工具合集：批量重命名、窗口分屏等。", tag: "免费", url: "https://github.com/microsoft/PowerToys" },
        { name: "Snipaste", desc: "截图、贴图、标注工具。", tag: "免费", url: "https://www.snipaste.com" },
        { name: "PixPin", desc: "国产截图和贴图工具。", tag: "免费", url: "https://pixpin.cn" },
        { name: "LocalSend", desc: "手机和电脑在同一 Wi-Fi 下互传文件，不经过网盘。", tag: "开源", url: "https://localsend.org" },
        { name: "Bitwarden", desc: "密码管理器，跨设备同步。", tag: "免费/开源", url: "https://bitwarden.com" },
        { name: "KeePassXC", desc: "本地离线密码管理器。", tag: "开源", url: "https://keepassxc.org" },
        { name: "uBlock Origin", desc: "浏览器插件，拦截广告和跟踪。", tag: "免费", url: "https://github.com/gorhill/uBlock" },
        { name: "OBS Studio", desc: "免费开源的录屏和直播软件。", tag: "免费", url: "https://obsproject.com" },
        { name: "VLC", desc: "几乎什么格式都能播的免费播放器。", tag: "免费", url: "https://www.videolan.org" },
        { name: "Obsidian", desc: "本地 Markdown 笔记软件，数据在自己电脑。", tag: "免费", url: "https://obsidian.md" }
      ]
    },
    {
      group: "系统、美化与装机",
      items: [
        { name: "TranslucentTB", desc: "让 Windows 任务栏变透明。", tag: "免费", url: "https://github.com/TranslucentTB/TranslucentTB" },
        { name: "Rainmeter", desc: "桌面小组件，显示时间、天气、硬件状态。", tag: "免费", url: "https://www.rainmeter.net" },
        { name: "Wallpaper Engine", desc: "动态壁纸（Steam 付费）。", tag: "付费", url: "https://store.steampowered.com/app/431960/" },
        { name: "火绒", desc: "安静的国产杀毒软件，附弹窗拦截。", tag: "免费", url: "https://www.huorong.cn" },
        { name: "Rufus", desc: "把 U 盘做成启动盘的工具。", tag: "免费", url: "https://rufus.ie" },
        { name: "Ventoy", desc: "一个 U 盘装多个系统镜像的启动工具。", tag: "免费", url: "https://www.ventoy.net" }
      ]
    },
    {
      group: "网络、VPN 与 VPS",
      items: [
        { name: "Mullvad VPN", desc: "隐私导向的付费 VPN，注册不要求邮箱，多平台客户端。", tag: "付费", url: "https://mullvad.net" },
        { name: "Proton VPN", desc: "有免费档的 VPN 服务，免费版节点和速度有限。", tag: "免费档/付费", url: "https://protonvpn.com" },
        { name: "Vultr", desc: "按小时/月计费的 VPS，机房多，适合新手试手。", tag: "付费", url: "https://www.vultr.com" },
        { name: "DigitalOcean", desc: "上手简单的 VPS 平台，文档丰富。", tag: "付费", url: "https://www.digitalocean.com" },
        { name: "Hetzner", desc: "欧洲机房的 VPS/独立服务器，性价比高。", tag: "付费", url: "https://www.hetzner.com" },
        { name: "RackNerd", desc: "低价年付 VPS 常见选择，注意续费价和线路。", tag: "付费", url: "https://www.racknerd.com" },
        { name: "BandwagonHost", desc: "国内用户常听说的 VPS 服务商（搬瓦工）。", tag: "付费", url: "https://bandwagonhost.com" },
        { name: "阿里云", desc: "国内云服务器，国内访问快，需要实名、网站备案。", tag: "付费/需实名", url: "https://www.aliyun.com" },
        { name: "腾讯云", desc: "国内云服务器，国内访问快，需要实名、网站备案。", tag: "付费/需实名", url: "https://cloud.tencent.com" }
      ]
    }
  ]
};
