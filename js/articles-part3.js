/* 零基础手册 · 内容包 3：ch14 - ch18 */
(function () {
  var WB = window.WB;
  function A(id, o) {
    o.id = id;
    o.status = o.status || "ready";
    o.updated = o.updated || "2026-12-17";
    WB.articles[id] = o;
  }

  /* ---------- ch14 GitHub 与开发入门 ---------- */
  A("github-register", {
    chapter: "ch14",
    title: "GitHub 注册：全球最大的代码托管网站",
    summary: "注册账号、验证邮箱、开启两步验证，顺便认识首页。",
    time: "6 分钟",
    result: "有一个 GitHub 账号，能看别人项目、收藏、下载。",
    keywords: ["GitHub", "注册", "账号", "开源", "代码托管"],
    intro: "GitHub 可以理解成“程序员放代码和项目的地方”，也是免费学习资料库。",
    steps: [
      { title: "打开官网注册", body: "访问 github.com → Sign up → 填邮箱、密码、用户名（英文数字，后面会出现在主页网址里）→ 完成验证。", see: "进入 GitHub 欢迎页。" },
      { title: "验证邮箱", body: "去邮箱点验证链接（收不到检查垃圾邮件）。", see: "GitHub 提示邮箱已验证。" },
      { title: "开启两步验证", body: "头像 → Settings → Password and authentication → 开启 2FA，保存恢复码。", see: "设置页显示 2FA 已开启。" },
      { title: "先逛逛", body: "在搜索框搜“awesome”，看看别人整理的资源仓库；点进去看 README，这就是 GitHub 的主要用法之一。", see: "你能打开一个仓库并看懂大概内容。" }
    ],
    stuck: ["验证邮件收不到？检查垃圾箱，或换 Gmail/Outlook 再试。", "用户名被占用？加数字或横线。"],
    quiz: "注册 GitHub 并给一个你喜欢的仓库点 Star。"
  });

  A("readme", {
    chapter: "ch14",
    title: "看懂 GitHub 仓库页面和 README",
    summary: "README、Star、Fork、Issue、Releases、clone/下载 zip，都是什么意思。",
    time: "6 分钟",
    result: "看到一个 GitHub 项目，知道怎么读、怎么下载、怎么判断靠不靠谱。",
    keywords: ["GitHub", "README", "Release", "clone", "下载", "Star", "Fork", "Issue"],
    intro: "GitHub 页面信息多，抓住六个按钮就够。",
    steps: [
      { title: "README 是说明书", body: "页面往下拉，显示的大段文字就是 README：项目是什么、怎么安装、怎么用。先看它。", see: "你能找到安装/Usage 部分。" },
      { title: "下载", body: "右上角绿色 <b>Code</b> → Download ZIP 可以下源码；如果是要直接用的软件，看右侧 <b>Releases</b>，下载对应的安装包。", see: "下载到了 zip 或安装包。" },
      { title: "六个词", body: "<ul><li><b>Star</b>：收藏/点赞。</li><li><b>Fork</b>：复制到自己账号下改。</li><li><b>Issue</b>：提问题/报 bug。</li><li><b>Pull Request</b>：提交修改。</li><li><b>License</b>：使用许可。</li><li><b>Watch</b>：关注更新。</li></ul>", see: "能在页面上指出这几个位置。" },
      { title: "判断靠不靠谱", body: "看 Star 数、最近更新时间、Issues 是否有回复、有没有 Release、License。别运行来源不明、没人维护的脚本。", see: "能说出一个项目靠不靠谱的理由。" }
    ],
    stuck: ["Release 里有很多文件不知道下哪个？Windows 找 .exe/.msi，Mac 找 .dmg，Linux 找 .deb/.AppImage。", "全英文看不懂？用浏览器翻译或沉浸式翻译。"],
    quiz: "在 GitHub 找一个你感兴趣的项目，下载它的 ZIP，并找到 README 里的安装步骤。"
  });

  A("terminal-basics", {
    chapter: "ch14",
    title: "命令行入门：PowerShell 里的常用命令",
    summary: "打开终端，认识 cd、dir、mkdir、copy、rm，别怕黑框。",
    time: "6 分钟",
    result: "能在 PowerShell 里进文件夹、看文件、建文件夹、运行脚本。",
    keywords: ["命令行", "PowerShell", "终端", "cd", "dir", "mkdir"],
    intro: "命令行就是用打字代替点鼠标，学会几个命令就能跑各种工具。",
    steps: [
      { title: "打开终端", body: "按 Win+X → 点“终端”或“PowerShell”；或者在文件夹地址栏里输入 cmd 回车。", see: "出现一个黑/蓝色的窗口，前面有提示符。" },
      { title: "看和走", body: "<b>pwd</b>（PowerShell）看当前路径；<b>dir</b> 列出当前文件夹；<b>cd 文件夹名</b>进入；<b>cd ..</b> 返回上一级。", see: "能切换到桌面文件夹（cd Desktop）。" },
      { title: "新建和复制", body: "<b>mkdir 新文件夹</b> 新建；<b>copy 文件 目标</b> 复制；<b>move 文件 目标</b> 移动；<b>rm 文件</b>（或 del）删除，小心使用。", see: "用 mkdir 建了一个文件夹。" },
      { title: "运行程序", body: "输入程序名回车，比如 <b>python --version</b>、<b>ollama --version</b>。路径有空格时加引号。", see: "看到版本号输出。" }
    ],
    stuck: ["“不是内部或外部命令”？程序没装或没加进 PATH，重装并勾选加入 PATH。", "路径输错？按 Tab 自动补全。"],
    quiz: "用命令行在桌面新建一个叫 test 的文件夹，并 cd 进去。"
  });

  A("python-start", {
    chapter: "ch14",
    title: "Python 入门：写第一行代码",
    summary: "安装 Python、写 Hello、运行 .py、用 pip 装包。",
    time: "8 分钟",
    result: "能在电脑上写出并运行自己的第一个 Python 程序。",
    keywords: ["Python", "编程", "pip", "VS Code", "入门"],
    intro: "Python 语法简单，适合做小脚本和 AI 项目。",
    steps: [
      { title: "安装", body: "打开 python.org 下载 Windows 安装包，安装第一页一定要勾选 <b>Add python.exe to PATH</b>，然后 Install Now。", see: "按 Win+R 输入 cmd，运行 python --version 显示版本号。" },
      { title: "第一个程序", body: "新建文本文件，改名为 hello.py，内容写：<b>print(\"你好，世界\")</b>，保存。在终端 cd 到该文件夹，运行 python hello.py。", see: "终端输出“你好，世界”。" },
      { title: "装包和使用", body: "需要第三方库时用 pip，例如 <b>pip install requests</b>。代码里 import requests 就能用。", see: "pip 提示 Successfully installed。" },
      { title: "工具", body: "装 VS Code 写代码更舒服；遇到报错把最后两行复制给 AI，让它一步步教。", see: "能在 VS Code 里打开 .py 文件。" }
    ],
    stuck: ["提示“python 不是命令”？安装时没勾 PATH，重装勾上。", "中文乱码？保存为 UTF-8，或先试试英文。"],
    quiz: "写一个 hello.py，运行它并输出自己的名字。"
  });

  /* ---------- ch15 建站与部署 ---------- */
  A("html-css-js", {
    chapter: "ch15",
    title: "HTML / CSS / JS 是什么：做一个网页",
    summary: "三件套分工，写一个带按钮的小网页。",
    time: "8 分钟",
    result: "能自己写出一个简单网页并在浏览器打开。",
    keywords: ["HTML", "CSS", "JavaScript", "网页", "建站", "index.html"],
    intro: "网页 = 结构（HTML）+ 样式（CSS）+ 动作（JS）。",
    steps: [
      { title: "结构", body: "新建 index.html，写：<b>&lt;h1&gt;你好&lt;/h1&gt;&lt;p&gt;这是我的第一个网页&lt;/p&gt;&lt;button&gt;点我&lt;/button&gt;</b>。双击用浏览器打开。", see: "网页显示标题、一行字和按钮。" },
      { title: "样式", body: "在 &lt;head&gt; 里加 &lt;style&gt; body{background:#eef;font-family:sans-serif;text-align:center;padding:40px} button{padding:10px 20px;border-radius:8px}&lt;/style&gt;，刷新看变化。", see: "背景变色、文字居中、按钮变好看。" },
      { title: "动作", body: "在 &lt;/body&gt; 前加 &lt;script&gt; document.querySelector('button').onclick=()=>alert('你好！') &lt;/script&gt;，点按钮弹窗。", see: "点击按钮弹出“你好！”。" },
      { title: "下一步", body: "让 AI 帮你加功能，或者学 CSS 布局/JavaScript 基础。所有文件放一个文件夹，保持简洁。", see: "你知道下一步该学什么。" }
    ],
    stuck: ["改了没生效？保存文件后刷新（Ctrl+F5）。", "标签没闭合？检查 &lt; &gt; 成对出现。"],
    quiz: "把网页标题改成你的名字，并换一个喜欢的背景色。"
  });

  A("github-pages", {
    chapter: "ch15",
    title: "用 GitHub Pages 免费上线网站",
    summary: "把本地网页放到网上，得到一个免费网址。",
    time: "6 分钟",
    result: "你的网站有一个别人能访问的网址。",
    keywords: ["GitHub Pages", "部署", "上线", "网站", "免费托管"],
    intro: "GitHub Pages 能把你仓库里的静态网页免费发布到网上。",
    steps: [
      { title: "建仓库", body: "GitHub 右上角 + → New repository → 仓库名用 <b>你的用户名.github.io</b>（个人主页）或任意名字（项目页）→ Public → Create。", see: "看到一个空仓库页面。" },
      { title: "上传文件", body: "点 Add file → Upload files，把 index.html 和 css/js 文件夹拖进去，Commit changes。", see: "仓库里出现 index.html。" },
      { title: "开启 Pages", body: "Settings → Pages → Source 选 Deploy from a branch → 分支 main、目录 / (root) → Save。", see: "等一两分钟，页面显示 Your site is live at ... 网址。" },
      { title: "访问", body: "个人主页仓库地址是 https://你的用户名.github.io；项目页是 https://你的用户名.github.io/仓库名/。", see: "浏览器打开网址能看到你的网页。" }
    ],
    stuck: ["404？等几分钟，确认分支和文件名是 index.html。", "样式没了？路径要用相对路径，别写本机 C:\\ 路径。"],
    quiz: "把自己做的 hello 网页传到 GitHub Pages，并打开生成的网址。"
  });

  A("cloudflare-pages", {
    chapter: "ch15",
    title: "Cloudflare Pages 部署",
    summary: "另一种免费静态网站托管，支持直接上传文件夹。",
    time: "5 分钟",
    result: "多一个免费网站发布渠道，知道它和 GitHub Pages 的区别。",
    keywords: ["Cloudflare Pages", "部署", "静态网站", "托管", "pages.dev"],
    intro: "静态网站可以放在多个平台，Cloudflare Pages 速度不错、上传简单。",
    steps: [
      { title: "注册", body: "打开 dash.cloudflare.com 注册账号。", see: "进入 Cloudflare 控制台。" },
      { title: "创建 Pages", body: "左侧 Workers & Pages → Create → Pages → Upload assets（直接上传文件夹），填项目名。", see: "上传界面出现。" },
      { title: "上传并部署", body: "把整个网站文件夹拖进去，点 Deploy。", see: "得到 https://项目名.pages.dev 的网址。" },
      { title: "更新", body: "以后改了文件，重新上传/部署即可；也可以在 Pages 里绑定 GitHub 仓库自动部署。", see: "新版本上线。" }
    ],
    stuck: ["国内打不开？可能是网络问题，换个时间或换托管。", "上传失败？检查文件夹里有没有超大文件。"],
    quiz: "把任意一个本地网页文件夹部署到 Cloudflare Pages。"
  });

  A("domain-dns", {
    chapter: "ch15",
    title: "域名与 DNS：给网站起个名字",
    summary: "域名怎么买、DNS 解析怎么配、A 记录和 CNAME 的区别。",
    time: "6 分钟",
    result: "知道怎么把买来的域名指向你的网站。",
    keywords: ["域名", "DNS", "A记录", "CNAME", "解析", "备案"],
    intro: "域名是网站的门牌名，DNS 负责把它指向服务器。",
    steps: [
      { title: "买域名", body: "在域名注册商（阿里云、腾讯云、Cloudflare、Namecheap 等）搜索喜欢的名字，按年付费。", see: "拿到一个属于你的域名。" },
      { title: "配解析", body: "进入域名管理 → DNS 解析：<ul><li><b>A 记录</b>：指向一个 IP（比如服务器 IP）。</li><li><b>CNAME</b>：指向另一个域名（比如 GitHub Pages 地址）。</li></ul>", see: "解析记录里多了一条 A 或 CNAME。" },
      { title: "验证", body: "等几分钟到几小时生效；在终端 ping 域名或 nslookup 域名 看是否指向正确。", see: "ping 显示的是你的服务器地址或 CNAME 目标。" }
    ],
    stuck: ["解析不生效？等 TTL 时间，或检查记录拼写。", "国内服务器需要备案，海外服务器不用但要考虑速度。"],
    quiz: "在域名服务商后台找到 DNS 解析页面，看懂 A 记录和 CNAME 各填什么。"
  });

  /* ---------- ch16 VPS 与自建服务 ---------- */
  A("vps-basics", {
    chapter: "ch16",
    title: "VPS 怎么买、怎么选",
    summary: "VPS 是什么、配置怎么选、系统选什么、买完拿到什么。",
    time: "6 分钟",
    result: "知道买 VPS 要看哪些参数，买完后能拿到 IP 和登录密码。",
    keywords: ["VPS", "服务器", "购买", "Ubuntu", "配置", "云服务器"],
    intro: "VPS 是一台远程的电脑，买它通常是为了放网站或跑服务。",
    steps: [
      { title: "看配置", body: "入门 1 核 / 1GB 内存 / 20-40GB 硬盘够用；跑 AI 或大服务再升级。系统选 Ubuntu 22.04/24.04 LTS。", see: "能说出 CPU、内存、硬盘这三个参数。" },
      { title: "购买", body: "在云服务商（阿里云、腾讯云、Vultr、DigitalOcean、Hetzner 等）选机器，按量或按月付费；注意有的需要实名或绑卡。", see: "控制台里出现一台运行中的实例。" },
      { title: "拿到信息", body: "记下公网 IP、用户名（root 或 ubuntu）和密码/密钥；到控制台安全组开放需要端口（如 22、80、443）。", see: "你能在控制台看到 IP 和登录方式。" },
      { title: "安全第一", body: "不要用弱密码；首次登录后改密码；尽量用 SSH 密钥登录；只开必要端口。", see: "知道怎么改密码。" }
    ],
    stuck: ["连不上？检查 IP、端口、安全组和系统防火墙。", "不知道选哪个地区？就近选，或按教程需要选。"],
    quiz: "在任意云服务商的控制台看看最便宜的实例配置和价格（不用买）。"
  });

  A("ssh-login", {
    chapter: "ch16",
    title: "SSH 登录服务器",
    summary: "在 Windows 终端里用 ssh 连 VPS，改密码、退出、配置密钥。",
    time: "6 分钟",
    result: "能远程登录你的 VPS，并做最基本的操作。",
    keywords: ["SSH", "VPS", "远程", "终端", "密钥", "端口"],
    intro: "VPS 买来没有显示器，全靠 SSH 远程操作。",
    steps: [
      { title: "连接", body: "打开 PowerShell，输入：<b>ssh root@你的IP</b>（或 ubuntu@你的IP），回车；第一次会问是否信任，输入 yes；然后输密码（输入时屏幕不显示，正常）。", see: "提示符变成 root@主机名:~#，说明连上了。" },
      { title: "试几个命令", body: "ls 看文件；pwd 看当前目录；exit 退出登录。", see: "能列出目录并正常退出。" },
      { title: "改密码/换密钥", body: "改密码：passwd；密钥登录：本地生成 ssh-keygen，把 ~/.ssh/id_ed25519.pub 内容追加到服务器的 ~/.ssh/authorized_keys。", see: "用新密码或密钥能登录。" }
    ],
    stuck: ["连不上？检查安全组/防火墙是否放行 22 端口。", "Permission denied？用户名或密码错，或服务器只允许密钥登录。"],
    quiz: "用 ssh 登录你的服务器（没有的话先看懂命令），然后 exit 退出。"
  });

  A("docker-basics", {
    chapter: "ch16",
    title: "Docker 入门：把程序装进盒子里",
    summary: "镜像和容器的比喻，装 Docker，跑第一个容器。",
    time: "6 分钟",
    result: "知道 Docker 能干嘛，能运行一条 docker run。",
    keywords: ["Docker", "容器", "镜像", "部署", "Linux"],
    intro: "Docker 把程序和它需要的东西打包在一起，在哪里跑都一样。",
    steps: [
      { title: "两个词", body: "<b>镜像</b>是打包好的安装包；<b>容器</b>是运行起来的镜像，像一台隔离的小电脑。", see: "能说出镜像和容器的区别。" },
      { title: "安装", body: "Linux 服务器按官网命令安装 Docker；Windows/macOS 可装 Docker Desktop。装完运行 <b>docker --version</b>。", see: "显示 Docker 版本。" },
      { title: "跑一个", body: "输入 <b>docker run hello-world</b>，会下载镜像并打印一段话。", see: "看到 Hello from Docker!" },
      { title: "常用", body: "docker ps 看运行中的容器；docker stop 容器名 停止；docker rm 删除容器。", see: "能列出并停止容器。" }
    ],
    stuck: ["权限不足？命令前加 sudo，或把用户加入 docker 组。", "下载慢？配置镜像加速。"],
    quiz: "运行 docker run hello-world 并看到输出。"
  });

  A("selfhost", {
    chapter: "ch16",
    title: "自建博客和网盘（入门路线）",
    summary: "WordPress / Hugo 博客，Nextcloud / Alist 网盘，Docker 部署思路。",
    time: "8 分钟",
    result: "知道自建服务大概怎么搭，能跟着教程在 VPS 上跑起一个服务。",
    keywords: ["自建", "博客", "网盘", "Nextcloud", "Alist", "WordPress", "Docker"],
    intro: "自建的好处是数据在自己手里，坏处是要自己维护、备份、修。",
    steps: [
      { title: "选方案", body: "博客：Hugo（静态快）或 WordPress（插件多）；网盘：Nextcloud（完整）或 Alist（聚合网盘）；笔记：Outline/Trilium 等。", see: "能说出你想先试哪一个。" },
      { title: "Docker 部署（通用套路）", body: "查该项目的官方文档，通常是一条 docker run 或 docker-compose.yml；把端口映射到服务器（如 80/443），设置数据卷和密码。", see: "容器启动后，用浏览器打开 http://你的IP 能看到页面。" },
      { title: "域名和 HTTPS", body: "用域名解析到 IP；用 Caddy 或 Nginx 配反向代理和 HTTPS 证书（Caddy 自动申请证书最省事）。", see: "https://你的域名 能打开服务。" },
      { title: "维护", body: "定期备份数据卷；注意默认密码、开放端口、及时更新镜像；不清楚的命令先查文档。", see: "知道备份放哪。" }
    ],
    stuck: ["打不开？检查安全组端口和容器是否在运行（docker ps）。", "数据丢了？备份很重要，自建不是免备份。"],
    quiz: "选一个服务（Hugo/WordPress/Alist），找到它的官方部署文档并在本地看完步骤。"
  });

  /* ---------- ch17 自动化与进阶 ---------- */
  A("batch-rename", {
    chapter: "ch17",
    title: "批量改文件名",
    summary: "Windows 自带、PowerToys、Python 三种办法。",
    time: "4 分钟",
    result: "能把几十个文件按规则一次改名，且不弄丢文件。",
    keywords: ["批量重命名", "文件", "PowerToys", "PowerRename", "Python"],
    intro: "很多文件要改成统一名字时，别一个个手改。",
    steps: [
      { title: "系统自带", body: "全选文件（Ctrl+A）→ 按 F2 → 输入新名字 → 回车，会变成 新名字 (1)、新名字 (2)……", see: "文件名变成统一前缀加序号。" },
      { title: "PowerToys PowerRename", body: "装 Microsoft PowerToys → 右键文件选 PowerRename → 输入查找和替换规则 → 预览 → 应用。", see: "预览里能看到替换结果。" },
      { title: "Python 脚本（进阶）", body: "示例：<b>import os; [os.rename(f, f.replace('old','new')) for f in os.listdir('.')]</b>。先复制一份测试，别直接对唯一文件运行。", see: "测试文件夹里的文件改名成功。" }
    ],
    stuck: ["改坏了？先备份文件夹，或使用支持撤销的工具。", "想加日期序号？用更完整的脚本或改名工具。"],
    quiz: "复制 5 个文件到测试文件夹，用 F2 批量改名试试。"
  });

  A("scheduled-task", {
    chapter: "ch17",
    title: "定时任务：让电脑自己干活",
    summary: "Windows 任务计划程序和 Linux cron，定时备份/清理。",
    time: "5 分钟",
    result: "能设置一个每天自动运行的任务。",
    keywords: ["定时任务", "任务计划程序", "cron", "自动化", "备份"],
    intro: "定时任务就是“到点自动运行某个程序”。",
    steps: [
      { title: "Windows 任务计划程序", body: "开始菜单搜索“任务计划程序”→ 创建基本任务 → 起名 → 选每天/每小时 → 选“启动程序”→ 浏览选择程序或 .bat 脚本 → 完成。", see: "任务列表里出现你的任务，状态就绪。" },
      { title: "Linux cron", body: "终端运行 crontab -e，添加一行如 <b>0 3 * * * /home/user/backup.sh</b> 表示每天 3 点运行；保存。", see: "crontab -l 能看到该行。" },
      { title: "先测脚本", body: "手动运行一次 .bat/.sh，确认没问题再交给定时任务。", see: "手动运行成功。" }
    ],
    stuck: ["没按时运行？检查路径、权限和“运行用户”。", "脚本里有中文路径？加引号或改用英文路径。"],
    quiz: "建一个 .bat 脚本写一行 echo hello > test.txt，用任务计划程序让它每分钟运行一次（测试后记得关掉）。"
  });

  A("api-call", {
    chapter: "ch17",
    title: "API 调用入门：用代码问 AI",
    summary: "curl 和 Python 调用 OpenAI 兼容接口，看懂请求和响应。",
    time: "7 分钟",
    result: "能自己用代码调用一次 AI，并知道怎么保护 Key。",
    keywords: ["API", "curl", "Python", "requests", "OpenAI兼容", "Bearer", "调用"],
    intro: "会调用 API，就能把 AI 接到自己的程序里。",
    steps: [
      { title: "准备", body: "拿到 API Key 和 Base URL（如 https://api.deepseek.com 或聚合平台地址），选一个模型名。", see: "手里有 Key、地址、模型名三样东西。" },
      { title: "curl 测试", body: "终端运行：<b>curl https://api.deepseek.com/chat/completions -H \"Authorization: Bearer 你的KEY\" -H \"Content-Type: application/json\" -d \"{\\\"model\\\":\\\"deepseek-chat\\\",\\\"messages\\\":[{\\\"role\\\":\\\"user\\\",\\\"content\\\":\\\"你好\\\"}]}\"</b>。", see: "返回一段 JSON，里面有 choices[0].message.content。" },
      { title: "Python 版本", body: "先 pip install openai，然后：<b>from openai import OpenAI; client = OpenAI(api_key=\"你的KEY\", base_url=\"https://api.deepseek.com\"); r = client.chat.completions.create(model=\"deepseek-chat\", messages=[{\"role\":\"user\",\"content\":\"你好\"}]); print(r.choices[0].message.content)</b>。", see: "终端打印出 AI 的回复。" },
      { title: "安全", body: "Key 放环境变量，别写进代码传到 GitHub；代码出错先看状态码（401 Key 错、429 限速、402 余额不足）。", see: "你能说出这三个状态码的意思。" }
    ],
    stuck: ["401？Key 错了或没带 Bearer。", "模型名错？看平台文档。", "没有 requests/openai？pip install 一下。"],
    quiz: "用 Python 调一次最简单的接口，打印回复的第一句话。"
  });

  A("agent-mcp", {
    chapter: "ch17",
    title: "Agent、MCP 是什么",
    summary: "AI 从“聊天”到“会干活”：工具调用、Agent、MCP 的基本概念。",
    time: "5 分钟",
    result: "能听懂 DSH、Cursor 里说的 Agent、MCP、工具，知道怎么安全使用。",
    keywords: ["Agent", "MCP", "工具调用", "智能体", "DSH", "插件"],
    intro: "聊天 AI 只给建议；Agent 能调用工具替你动手。",
    steps: [
      { title: "三步理解", body: "① 模型负责想；② 工具负责做（读写文件、执行命令、搜索网页）；③ Agent 把两者串起来，自己决定下一步。", see: "你能说出模型和工具的区别。" },
      { title: "MCP", body: "Model Context Protocol：让不同的外部工具/数据源用统一方式接入 AI 客户端的协议。DSH 的很多插件、工具连接都在用这个思路。", see: "知道 MCP 是“插头和插座”的标准。" },
      { title: "安全边界", body: "Agent 会真的改文件、跑命令。先用测试文件夹；重要文件备份；审批弹窗看清再点允许；别把密码/Key 放到它随便能读的目录。", see: "你能列出两条 Agent 安全习惯。" }
    ],
    stuck: ["Agent 一直循环？停下来重新描述任务，并限制步骤。", "工具报错？把报错发给它并让它先解释。"],
    quiz: "在 DSH 里让 Agent 读取一个测试文件夹里的 txt 文件并总结。"
  });

  /* ---------- ch18 生活场景速查 ---------- */
  A("phone-pc-transfer", {
    chapter: "ch18",
    title: "手机和电脑怎么传文件",
    summary: "微信文件传输助手、数据线、LocalSend、网盘，四种方式对比。",
    time: "4 分钟",
    result: "能把手机里的照片/文件传到电脑，反过来也行。",
    keywords: ["传文件", "手机", "电脑", "微信", "LocalSend", "数据线", "网盘"],
    intro: "选对方式，比在微信里发原图反复压缩好得多。",
    steps: [
      { title: "微信文件传输助手", body: "手机微信搜“文件传输助手”，发图片/文件；电脑登录微信就能收到。适合小文件，大视频会被压缩或限制。", see: "电脑微信里出现文件。" },
      { title: "数据线", body: "手机连电脑 → 手机通知栏选“传输文件/MTP” → 电脑“此电脑”里出现手机图标 → 进 DCIM 或 Download 文件夹复制。", see: "此电脑里能看到手机文件夹。" },
      { title: "LocalSend（同 Wi-Fi）", body: "手机和电脑都装 LocalSend，连同一个 Wi-Fi，互相点发送，选对方设备。", see: "文件直接传过去，速度快。" },
      { title: "网盘", body: "手机上传到网盘，电脑登录下载。适合大文件、跨网络。", see: "网盘里出现上传的文件。" }
    ],
    stuck: ["电脑识别不了手机？换根数据线，选“传输文件”而不是“仅充电”。", "同一 Wi-Fi 传不了？检查路由器是否开启 AP 隔离。"],
    quiz: "用任意一种方式把一张手机照片传到电脑。"
  });

  A("print-scan", {
    chapter: "ch18",
    title: "打印、扫描怎么弄",
    summary: "打印机连接、装驱动、打印文件、扫描成 PDF。",
    time: "5 分钟",
    result: "能把文档打印出来，也能把纸质文件变成电子版。",
    keywords: ["打印", "扫描", "打印机", "驱动", "Windows"],
    intro: "打印和扫描比想象中简单：连接 → 装驱动 → 选文件 → 打印/扫描。",
    steps: [
      { title: "连接打印机", body: "USB 直接插；无线打印机在电脑设置 → 蓝牙和其他设备 → 打印机和扫描仪 → 添加设备。", see: "打印机出现在列表里。" },
      { title: "打印", body: "打开文档，按 Ctrl+P，选打印机、份数，点打印。", see: "打印机开始进纸。" },
      { title: "扫描", body: "Windows 自带“Windows 传真和扫描”；或装打印机官方软件；手机也可用扫描 App（如白描）拍照转 PDF。", see: "得到一个 PDF 或图片文件。" }
    ],
    stuck: ["打印机显示离线？重启打印机、检查 Wi-Fi/USB，重新添加设备。", "驱动装不上？去品牌官网下载对应型号驱动。"],
    quiz: "打开一个文档按 Ctrl+P，看看打印预览界面（不用真的打）。"
  });

  A("online-class", {
    chapter: "ch18",
    title: "网课和交作业的常见问题",
    summary: "进入课堂、摄像头麦克风权限、交作业格式、录屏回放。",
    time: "4 分钟",
    result: "能顺利上网课、交作业，不被权限和格式卡住。",
    keywords: ["网课", "作业", "摄像头", "麦克风", "权限", "录屏"],
    intro: "网课卡住多半是权限、网络或文件格式。",
    steps: [
      { title: "进课堂", body: "打开老师给的链接或用指定 App；浏览器提示“允许使用麦克风/摄像头”时点允许。", see: "能看到老师和同学画面或进入教室。" },
      { title: "交作业", body: "看清要求：Word/PDF/图片/视频、文件名格式（如“姓名-学号-作业1”）；用电脑导出后上传到指定平台。", see: "页面提示“提交成功”。" },
      { title: "回放和录屏", body: "课程平台一般有回放；没有就自己录屏（Win+Alt+R 或 OBS）。", see: "得到回放视频。" }
    ],
    stuck: ["听不到声音？检查麦克风权限、扬声器、是否静音。", "作业传不上去？检查文件大小和格式，压缩或换格式。"],
    quiz: "检查浏览器的摄像头和麦克风权限设置。"
  });

  A("game-errors", {
    chapter: "ch18",
    title: "游戏安装和启动报错",
    summary: "去哪下、缺运行库、显卡驱动、路径、验证完整性。",
    time: "5 分钟",
    result: "能解决大部分游戏装不上/打不开的问题。",
    keywords: ["游戏", "Steam", "报错", "运行库", "DirectX", "驱动"],
    intro: "游戏报错通常不是电脑坏了，是缺运行库或驱动。",
    steps: [
      { title: "先从正规平台下", body: "Steam、Epic、官网或手机应用商店；别下“破解版/绿色版”，容易有木马。", see: "游戏出现在官方客户端的库里。" },
      { title: "缺运行库", body: "报错提到 d3d11.dll、vcruntime140.dll、MSVCP 等：装 DirectX 和 Visual C++ Redistributable（微软官网）。", see: "装完报错消失或换了别的提示。" },
      { title: "显卡驱动和路径", body: "去 NVIDIA/AMD/Intel 官网更新显卡驱动；安装路径别用奇怪符号/太长，尽量英文路径。", see: "游戏能启动。" },
      { title: "验证完整性", body: "Steam：右键游戏 → 属性 → 已安装文件 → 验证游戏文件完整性。", see: "校验完成后重新启动。" }
    ],
    stuck: ["闪退？看事件查看器或搜报错；先更新驱动。", "联机连不上？检查网络/服务器状态。"],
    quiz: "打开 Steam 或你的游戏平台，找到“验证文件完整性”的位置。"
  });
})();
