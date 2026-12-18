/* 零基础手册 · 内容补充包：快捷键、重装系统、Git、VS Code、Node、Linux、路由器、账号找回、防骗、AI 写作、SEO */
(function () {
  var WB = window.WB;
  function A(id, o) {
    o.id = id;
    o.status = o.status || "ready";
    o.updated = o.updated || "2026-12-17";
    WB.articles[id] = o;
  }

  A("windows-shortcuts", {
    chapter: "ch1",
    title: "Windows 常用快捷键与操作：省时间的 15 个",
    summary: "复制粘贴、切窗口、截图、锁屏、任务管理器……最常用的快捷键一次列全。",
    time: "4 分钟",
    status: "ready",
    intro: "快捷键不用背，先记 5 个，用完就成肌肉记忆。",
    result: "能熟练用复制粘贴、切窗口、截图、锁屏和任务管理器。",
    keywords: ["快捷键", "Windows", "复制粘贴", "截图", "任务管理器", "Win键"],
    steps: [
      { title: "最常用的 6 个", body: "<ul><li><b>Ctrl+C / V / X</b>：复制 / 粘贴 / 剪切。</li><li><b>Ctrl+Z / Y</b>：撤销 / 重做。</li><li><b>Ctrl+S</b>：保存。</li><li><b>Ctrl+A</b>：全选。</li><li><b>Ctrl+F</b>：页面内查找。</li><li><b>Alt+Tab</b>：切换窗口。</li></ul>", see: "你能在记事本里完成复制、粘贴、撤销、全选。" },
      { title: "窗口和桌面", body: "<b>Win+D</b> 回到桌面；<b>Win+L</b> 锁屏；<b>Win+E</b> 打开文件资源管理器；<b>Win+Tab</b> 看所有窗口；<b>Win+方向键</b> 把窗口贴到左右半屏。", see: "按 Win+D 回到桌面，再按一次恢复窗口。" },
      { title: "截图和录屏", body: "<b>Win+Shift+S</b> 框选截图；<b>Win+PrtSc</b> 全屏截图（自动存到图片/屏幕截图）；<b>Win+Alt+R</b> 开始/停止录屏。", see: "按 Win+Shift+S 后出现截图工具条。" },
      { title: "文件管理器和浏览器", body: "资源管理器：<b>F2</b> 重命名、<b>Ctrl+Shift+N</b> 新建文件夹、<b>Alt+↑</b> 上一级。<br>浏览器：<b>Ctrl+T</b> 新标签、<b>Ctrl+W</b> 关标签、<b>Ctrl+Shift+T</b> 恢复刚关的、<b>Ctrl+J</b> 下载、<b>Ctrl+H</b> 历史、<b>Ctrl+D</b> 收藏。", see: "能在浏览器里新开标签并恢复误关的标签。" },
      { title: "系统小工具", body: "<b>Ctrl+Shift+Esc</b> 任务管理器；<b>Win+R</b> 运行（输入 notepad 打开记事本、cmd 打开命令行）；<b>Win+空格</b> 切换输入法；<b>Win+.</b> 打开表情符号面板。", see: "打开任务管理器能看到进程列表。" }
    ],
    stuck: ["快捷键没反应？可能被其他软件占用，用开始菜单搜索也能打开对应工具。"],
    quiz: "用快捷键完成：打开任务管理器、截图、锁屏，再解锁回来。"
  });

  A("reinstall-windows", {
    chapter: "ch1",
    title: "重装 Windows 与 U 盘启动：什么时候需要、怎么准备",
    summary: "系统坏了再考虑。备份、启动盘、安装流程和要注意的事。",
    time: "8 分钟",
    status: "ready",
    intro: "重装不是万能药，但系统彻底坏了、换硬盘了，它能救场。它是会清掉数据的操作，先看懂再动手。",
    result: "知道什么情况该重装、要备份什么、整件事怎么走。",
    keywords: ["重装系统", "Windows", "U盘", "启动盘", "Rufus", "ISO", "BIOS"],
    steps: [
      { title: "先判断要不要重装", body: "先试重启、卸载可疑软件、杀毒、系统还原、检查硬盘。磁盘读写很慢、系统反复蓝屏、彻底坏了再重装；新电脑还在保修期，先问售后。", see: "你知道自己遇到的问题试过哪些修复。" },
      { title: "备份！备份！", body: "重装会清掉系统盘和你要格式化的分区。把桌面、文档、图片、浏览器书签、聊天记录备份到移动硬盘或网盘；记下要重新登录的账号和软件。", see: "你能列出所有要保留的文件在哪里。" },
      { title: "准备 U 盘和镜像", body: "8GB 以上 U 盘（会被格式化）；在能上网的电脑上打开微软官网下载 Windows 11 安装介质工具，或下载官方 ISO 后用 Rufus/Ventoy 写入 U 盘。镜像只从微软官方下载。", see: "U 盘里出现安装文件/启动盘制作完成。" },
      { title: "从 U 盘启动安装", body: "插 U 盘 → 重启 → 开机时按启动菜单键（常见 F12 / F8 / Esc / F2，因品牌而异）→ 选 U 盘 → 按提示安装 → 选择版本 → 选分区安装（只想清 C 盘就只格式化系统分区）。注意别选错盘。", see: "进入蓝色/图形化的 Windows 安装界面。" },
      { title: "装完收尾", body: "连网更新 Windows 更新；到电脑品牌官网装驱动；恢复备份文件；装常用软件；确认激活状态；开启 Windows 安全中心。", see: "系统更新完成，文件恢复，网络/声音正常。" }
    ],
    stuck: ["找不到启动菜单键？搜“电脑品牌 + 启动菜单键”。", "安装时看不到硬盘？可能缺驱动，NVMe 硬盘需要加载 Intel/主板驱动。", "装完没网？用另一台设备下载网卡驱动装回来。"],
    quiz: "写一份自己的“重装前备份清单”，至少列出 3 类要备份的东西。"
  });

  A("git-basics", {
    chapter: "ch14",
    title: "Git 入门：clone、add、commit、push",
    summary: "Git 和 GitHub 的区别、装 Git、最常用的几条命令。",
    time: "8 分钟",
    status: "ready",
    intro: "GitHub 是网站，Git 是本地的工具。会五条命令就能管代码。",
    result: "能克隆仓库、提交修改、推送到 GitHub。",
    keywords: ["Git", "GitHub", "clone", "commit", "push", "分支", "PR", "版本管理"],
    steps: [
      { title: "Git 和 GitHub 不一样", body: "<b>Git</b> 是装在电脑上的版本管理工具，记录每次修改；<b>GitHub</b> 是托管 Git 仓库的网站。只在网页上看代码、下 zip，不用装 Git；要提交修改才需要。", see: "你能区分这两个词。" },
      { title: "安装和配置", body: "去 git-scm.com 下载 Windows 版，安装一路默认。打开终端输入 <b>git --version</b> 看到版本号。第一次设置名字和邮箱：<b>git config --global user.name &quot;你的名字&quot;</b>、<b>git config --global user.email &quot;你的邮箱&quot;</b>。", see: "终端显示 git 版本。" },
      { title: "克隆和看状态", body: "<b>git clone 仓库地址</b> 把仓库下到本地；<b>cd 仓库文件夹</b> 进去；<b>git status</b> 看改了哪些文件；<b>git log --oneline</b> 看提交历史。", see: "本地出现仓库文件夹，git status 显示分支名。" },
      { title: "修改并提交", body: "改完文件后：<b>git add .</b>（暂存所有修改）→ <b>git commit -m &quot;改了什么&quot;</b>（提交到本地）→ <b>git push</b>（推到 GitHub）。第一次 push 会要求登录 GitHub 或配置 SSH/Token。", see: "GitHub 网页上出现你刚才的提交。" },
      { title: "分支和 PR", body: "<b>git checkout -b test</b> 新建并切到分支；改完提交后 <b>git push -u origin test</b>；在 GitHub 上提 <b>Pull Request</b> 请求合并。切回主分支：<b>git checkout main</b>。", see: "GitHub 上能看到你的分支和 PR。" },
      { title: "出错了怎么办", body: "重要改动先开分支；不确定就 <b>git status</b> 看看；不要用 <b>git push --force</b> 覆盖别人；冲突时先搜/问 AI，把报错完整贴给它。", see: "知道遇到问题该怎么查。" }
    ],
    stuck: ["提示 “Please tell me who you are”？先做第 2 步的 user.name/user.email 配置。", "push 被拒？先 git pull 同步，再 push。", "克隆很慢？网络问题，换时间或检查仓库地址。"],
    quiz: "克隆一个公开仓库，看看 git status 和 git log --oneline。"
  });

  A("vscode-basics", {
    chapter: "ch14",
    title: "VS Code 安装、插件与运行代码",
    summary: "下载、装中文插件、打开文件夹、运行 Python/HTML、常用快捷键。",
    time: "6 分钟",
    status: "ready",
    intro: "VS Code 是最常用的免费代码编辑器，装插件后什么都能写。",
    result: "能用 VS Code 打开项目、装插件、运行一个 Python 或网页文件。",
    keywords: ["VS Code", "编辑器", "插件", "Python", "HTML", "Live Server"],
    steps: [
      { title: "下载安装", body: "打开 code.visualstudio.com，下载 Windows 版，一路默认安装（建议勾选“添加到 PATH”）。", see: "开始菜单出现 Visual Studio Code。" },
      { title: "打开文件夹", body: "文件 → 打开文件夹 → 选你的项目目录。左侧出现文件树，点文件就能编辑，Ctrl+S 保存。", see: "左侧能看到项目里的文件。" },
      { title: "装几个插件", body: "点左侧方块图标（Ctrl+Shift+X）→ 搜索安装：<b>Chinese (Simplified)</b> 中文界面、<b>Python</b>、<b>Live Server</b>（预览网页）。", see: "插件列表里显示已安装。" },
      { title: "运行代码", body: "打开 .py 文件，点右上角三角形运行（需要先装 Python）；打开 .html 文件，右键 → Open with Live Server 在浏览器预览。终端快捷键 Ctrl+`。", see: "终端输出 Python 结果，或浏览器打开网页。" },
      { title: "常用快捷键", body: "<b>Ctrl+P</b> 快速打开文件；<b>Ctrl+Shift+P</b> 命令面板；<b>Ctrl+/</b> 注释；<b>Ctrl+D</b> 选中下一个相同词；<b>Alt+↑/↓</b> 移动行。", see: "能快速打开文件并保存。" }
    ],
    stuck: ["Python 找不到？先装 Python 并勾选 Add to PATH。", "中文乱码？文件编码选 UTF-8。"],
    quiz: "用 VS Code 新建一个 hello.html，用 Live Server 打开它。"
  });

  A("node-npm", {
    chapter: "ch14",
    title: "Node.js、npm、pnpm 是什么",
    summary: "为什么有些工具要先装 Node，npm install 在干嘛。",
    time: "5 分钟",
    status: "ready",
    intro: "很多命令行工具和网页项目要跑在 Node.js 上，npm 则是下载依赖的工具。",
    result: "知道 Node.js 和 npm 的关系，能装 Node 并运行一个项目。",
    keywords: ["Node.js", "npm", "pnpm", "安装", "依赖", "package.json"],
    steps: [
      { title: "它们分别是什么", body: "<b>Node.js</b> 让 JavaScript 能在浏览器外运行；<b>npm</b> 是 Node 自带的包管理器，用来下载别人写好的库；<b>pnpm / yarn</b> 是同类工具，速度和占空间更好。", see: "能说出 Node 是运行环境、npm 是包管理器。" },
      { title: "安装 Node", body: "去 nodejs.org 下载 LTS 版安装包，默认安装；打开终端输入 <b>node -v</b> 和 <b>npm -v</b> 验证。想用 pnpm 可运行 <b>npm install -g pnpm</b>。", see: "终端显示版本号。" },
      { title: "在一个项目里怎么用", body: "项目如果有 <b>package.json</b>，先 <b>npm install</b> 安装依赖；然后看 package.json 的 scripts，用 <b>npm run dev</b> / <b>npm run build</b> 启动或构建。", see: "终端出现本地访问地址。" },
      { title: "注意", body: "国内下载慢可配置镜像（如 npmmirror）；别在来源不明的项目里随便运行脚本；报错先看 Node 版本是是不是太旧。", see: "知道下载慢和版本问题怎么查。" }
    ],
    stuck: ["提示 node 不是命令？安装没加 PATH，重装并勾选。", "npm install 报错？检查网络、Node 版本，把报错完整发给 AI。"],
    quiz: "安装 Node.js 后，在终端运行 node -v 和 npm -v。"
  });

  A("linux-basics", {
    chapter: "ch16",
    title: "Linux 常用命令（VPS 入门）",
    summary: "ls、cd、mkdir、rm、cat、nano、apt、systemctl、ufw，够用就行。",
    time: "7 分钟",
    status: "ready",
    intro: "VPS 上基本全靠打命令，先会十几个最常用的就够。",
    result: "能在 VPS 上看目录、改文件、装软件、启服务、开防火墙。",
    keywords: ["Linux", "命令", "ls", "cd", "apt", "systemctl", "ufw", "nano", "ssh"],
    steps: [
      { title: "看和走", body: "<b>pwd</b> 当前位置；<b>ls -la</b> 看文件；<b>cd 目录</b> 进入；<b>cd ..</b> 上一级；<b>mkdir 名字</b> 新建文件夹。", see: "能进入 /etc 目录并 ls 看到配置文件。" },
      { title: "文件操作", body: "<b>cp 源 目标</b> 复制；<b>mv</b> 移动/改名；<b>rm 文件</b> 删除（<b>rm -rf 目录</b> 慎用，会直接删光）；<b>cat 文件</b> 看内容；<b>nano 文件</b> 编辑，Ctrl+O 保存、Ctrl+X 退出。", see: "能用 nano 新建并保存一个 txt。" },
      { title: "装软件和更新", body: "Ubuntu/Debian：<b>sudo apt update</b>，<b>sudo apt upgrade -y</b>，<b>sudo apt install nginx -y</b>。", see: "nginx 安装完成。" },
      { title: "服务管理", body: "<b>systemctl status nginx</b> 看状态；<b>systemctl restart nginx</b> 重启；<b>systemctl enable nginx</b> 开机自启。", see: "status 显示 active (running)。" },
      { title: "网络和防火墙", body: "<b>ip a</b> 看 IP；<b>ss -tulnp</b> 看端口；<b>sudo ufw allow 22</b>、<b>80</b>、<b>443</b> 放行端口，<b>sudo ufw enable</b> 开启，<b>sudo ufw status</b> 查看。", see: "ufw 显示 22/80/443 ALLOW。" }
    ],
    stuck: ["Permission denied？命令前加 sudo。", "不确定一条命令干嘛？先别按回车，复制给 AI 让它解释。"],
    quiz: "在 VPS 上运行 ls、pwd、systemctl status，并说出每个命令的意思。"
  });

  A("router-admin", {
    chapter: "ch4",
    title: "路由器后台与 DNS：怎么进、怎么改",
    summary: "192.168.1.1 是什么、登录后台、改 Wi-Fi 密码/DNS、常见问题。",
    time: "6 分钟",
    status: "ready",
    intro: "Wi-Fi 密码忘了、想改 DNS，都去路由器后台。",
    result: "能登录路由器后台、改 Wi-Fi 名称和密码、修改 DNS。",
    keywords: ["路由器", "后台", "192.168.1.1", "DNS", "Wi-Fi密码", "WAN", "DHCP"],
    steps: [
      { title: "找到后台地址", body: "把路由器翻到底部看标签，上面写着管理地址（常见 192.168.1.1、192.168.0.1、192.168.31.1）、管理员账号和密码。手机连上这个路由器的 Wi-Fi，再用浏览器输入地址。", see: "页面打开了一个路由器登录界面。" },
      { title: "登录", body: "输入标签上的管理员密码（它和 Wi-Fi 密码不是一回事）。改过忘了，可以长按 Reset 键 10 秒左右恢复出厂——注意之后要重新设置宽带账号。", see: "进入路由器管理后台。" },
      { title: "改 Wi-Fi 名称和密码", body: "找“无线设置 / Wi-Fi 设置”→ 改 SSID 名称和密码 → 保存，路由器重启后设备要用新密码重连。安全类型选 WPA2/WPA3。", see: "手机能搜到新 Wi-Fi 名称并用新密码连上。" },
      { title: "改 DNS", body: "在 WAN / DHCP / 网络设置的 DNS 栏里填公共 DNS，比如 <b>223.5.5.5</b> 或 <b>119.29.29.29</b>，保存。也可以在电脑网卡设置里单独改。", see: "保存后设备重新获取地址，网页能正常打开。" },
      { title: "安全设置", body: "改掉默认管理密码；关闭“远程管理/外网管理”；不用 WPS 就关掉；别把后台端口暴露到公网。", see: "管理后台密码不再是默认的 admin/admin。" }
    ],
    stuck: ["打不开后台？确认连着这个路由器的 Wi-Fi，地址抄对。"],
    quiz: "在路由器底部找到它的管理地址和账号标签（不用登录）。"
  });

  A("account-recovery", {
    chapter: "ch6",
    title: "账号被盗、忘记密码、被封怎么办",
    summary: "找回密码、两步验证、账号被改绑/盗刷时的处理顺序。",
    time: "6 分钟",
    status: "ready",
    intro: "账号出事先处理邮箱，再处理其他账号；顺序很重要。",
    result: "知道忘记密码、2FA 丢失、怀疑被盗、被封时该走什么流程。",
    keywords: ["忘记密码", "账号被盗", "两步验证", "2FA", "恢复码", "封号", "申诉"],
    steps: [
      { title: "忘记密码", body: "在登录页点“忘记密码”→ 用绑定的手机/邮箱收验证码或链接 → 设新密码。现在就去检查重要账号有没有绑定手机和邮箱。", see: "你能收到重置验证码。" },
      { title: "两步验证（2FA）丢了", body: "用当初保存的<b>恢复码</b>登录；没有恢复码就找官方客服申诉，准备好注册时的信息、历史订单等。别找“代解封”。", see: "能进账号或知道申诉入口在哪。" },
      { title: "怀疑账号被盗", body: "<b>先改主邮箱密码</b>（因为其他账号靠它找回）→ 开启两步验证 → 在安全设置里查看登录设备/授权应用并踢掉 → 检查邮箱有没有奇怪的转发规则/改绑手机。", see: "登录设备列表里没有陌生设备。" },
      { title: "被平台封号", body: "看官方邮件/通知里的封禁原因和申诉方式，走官方申诉表单提交材料；不要买“解封服务”。", see: "你找到了官方申诉入口。" },
      { title: "涉及钱或账号被改", body: "尽快联系平台客服和银行冻结风险操作，保留截图和转账记录；诈骗相关可打 96110 反诈专线咨询。", see: "你知道该联系谁、保留什么证据。" }
    ],
    stuck: ["收不到重置邮件？检查垃圾箱，或换绑定的邮箱。"],
    quiz: "检查你的主邮箱绑定了哪些手机/恢复方式。"
  });

  A("shopping-fraud", {
    chapter: "ch18",
    title: "网购与二手交易防骗：个人交易怎么保护自己",
    summary: "闲鱼/转转/私下交易的常见套路：假付款、假客服、先款后货、钓鱼链接。",
    time: "5 分钟",
    status: "ready",
    intro: "个人交易里最常见的坑，都是让你“脱离平台”。",
    result: "知道二手交易和网购时哪些操作要停下，被骗后怎么处理。",
    keywords: ["网购", "二手", "闲鱼", "诈骗", "假客服", "收款码", "保证金"],
    steps: [
      { title: "尽量别脱离平台", body: "聊天、付款、退款尽量在平台内完成。对方让你加微信/QQ 私聊、直接转支付宝/微信，就少了平台担保和记录。", see: "你决定继续在平台内沟通。" },
      { title: "常见套路", body: "<ul><li>假客服说“订单异常/要退款”，让你点链接或共享屏幕。</li><li>卖东西时对方发“收款/保证金”二维码让你先扫码。</li><li>买家说“平台外转账更便宜”，结果撤回或假截图。</li><li>低价离谱、催你赶紧付款的。</li></ul>", see: "你能认出至少两种套路。" },
      { title: "当面交易注意", body: "约白天、公共场所；验货再确认收款；别去偏僻地点，让朋友/家人知道你去哪。", see: "你知道约在哪里更安全。" },
      { title: "被骗后", body: "保存聊天记录、转账截图、对方账号；平台投诉举报；联系银行/支付平台尝试止付；紧急情况拨 110，反诈咨询 96110。", see: "你保留了完整证据。" }
    ],
    stuck: ["对方催你快点？越催越要停一下。"],
    quiz: "检查你常用的二手平台：最近一笔交易是在平台内付款的吗？"
  });

  A("ai-writing", {
    chapter: "ch12",
    title: "用 AI 写作、总结、做 PPT：怎么用才省事",
    summary: "写文章、总结、改简历、做 PPT 的提示词套路，以及事实核对。",
    time: "6 分钟",
    status: "ready",
    intro: "AI 适合当第一稿工具，不适合当“直接交上去”的工具。",
    result: "能用 AI 快速出总结、文章初稿和 PPT 大纲，并知道哪些必须核对。",
    keywords: ["AI写作", "总结", "PPT", "提示词", "改写", "简历"],
    steps: [
      { title: "先给目标读者和格式", body: "比如：“给刚学电脑的新手写 300 字介绍，用 3 个小标题，语气平实，不要夸张。”", see: "你能写出包含读者、长度、结构的一段提示。" },
      { title: "总结长文", body: "把文章/文档发给 AI，要求“先给 3 句话结论，再列 5 个要点，保留关键数字”。还可以再要“50 字版”“小学生版”。", see: "AI 输出了带数字的短总结。" },
      { title: "写作和改稿", body: "先让它出提纲 → 确认结构 → 逐段写；不满意就具体说“第 2 段太长，改短”“换更口语的说法”。给原始材料比自己凭空想更准。", see: "你能指出需要改的具体段落。" },
      { title: "做 PPT", body: "让它先列 8 页大纲（每页标题 + 3 个要点），再用 Gamma / Kimi / 通义等生成初稿，最后人工改：删废话、补真实数据、换配图。", see: "得到一份能用的 PPT 初稿。" },
      { title: "必须核对", body: "AI 会编数据、引用和链接；数字、人名、政策以官方来源为准。别把隐私/公司内部文件直接上传到不信任的平台。", see: "你至少核对了 2 个事实。" }
    ],
    stuck: ["太长了？说“压缩到一半，保留结论和数字”。", "太官方腔？说“用和朋友聊天的语气重写”。"],
    quiz: "用 AI 把一篇 500 字文章总结成 3 句话，再自己核对其中一个数字。"
  });

  A("seo-basics", {
    chapter: "ch15",
    title: "网站上线后：怎么让搜索引擎收录",
    summary: "提交站点地图、写标题描述、内链、看收录，不用买广告。",
    time: "6 分钟",
    status: "ready",
    intro: "网站上线只是第一步，得让人能搜到。",
    result: "知道怎么让搜索引擎发现并收录自己的网站。",
    keywords: ["SEO", "收录", "sitemap", "Search Console", "标题", "描述", "内链"],
    steps: [
      { title: "先做好基础", body: "每个页面有独立的 <b>title</b> 和 <b>description</b>；标题写别人会搜的话（如“怎么用 Claude 注册”而不是“我的心得”）；正文用真实文字，别全做成图片；手机能正常看。", see: "分享链接时能看到标题和摘要。" },
      { title: "提交站点地图", body: "准备 sitemap.xml（列出你所有页面），在 Google Search Console / Bing Webmaster Tools / 百度搜索资源平台 注册站点并提交 sitemap 和首页地址。国产平台可能要求域名验证/备案。", see: "站点工具里显示 sitemap 已提交。" },
      { title: "内链和更新", body: "文章之间互相链接；持续更新内容；新文章上线后可以主动提交 URL。内链能让搜索引擎爬得更全。", see: "至少两篇文章互相能点到。" },
      { title: "看收录效果", body: "过几天在搜索引擎搜 <b>site:你的域名</b> 看收录了多少页；没收录就看是否被 robots 拦截、是否提交成功。", see: "site: 查询能看到你的页面。" }
    ],
    stuck: ["一直不收录？检查 robots.txt 是否阻止爬取、网站是不是设了密码/登录。"],
    quiz: "打开搜索引擎，搜 site: 加一个你收藏的网站，看看收录结果。"
  });
})();
