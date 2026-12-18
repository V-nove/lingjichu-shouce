/* 零基础手册 · 交互 */
(function () {
  "use strict";

  var WB = window.WB;
  var app = document.getElementById("app");
  var modal = document.getElementById("modal");
  var toastEl = document.getElementById("toast");
  var STATE_KEY = "wb_state_v1";
  var DEFAULT_STATE = { mode: "simple", theme: "light", done: {}, steps: {}, lastRoute: null, lastArticle: null, quiz: null, guide: null, testlog: {} };
  var state = loadState();
  var toastTimer = null;

  function loadState() {
    try {
      var raw = localStorage.getItem(STATE_KEY);
      return Object.assign({}, DEFAULT_STATE, raw ? JSON.parse(raw) : {});
    } catch (e) {
      return Object.assign({}, DEFAULT_STATE);
    }
  }
  function saveState() {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
  }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var ICONS = {
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7A2.5 2.5 0 0 1 17.5 15H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 12.5z"/><path d="M8.5 8.5h7M8.5 11.5h4"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8 3 3-2 2-2-2-3 3"/></svg>',
    window: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><circle cx="6.6" cy="6.6" r=".7" fill="currentColor" stroke="none"/><circle cx="9.3" cy="6.6" r=".7" fill="currentColor" stroke="none"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v16l-6-4-6 4z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19"/><path d="M6 15h4"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 5 7.5 4.5 4 5v13c3.5-.5 6 0 8 1.5 2-1.5 4.5-2 8-1.5V5c-3.5-.5-6 0-8 1.5z"/><path d="M12 6.5v13"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg>'
  };
  function icon(name) {
    return '<span class="ic">' + (ICONS[name] || "") + "</span>";
  }
  function article(id) { return WB.articles[id]; }
  function routeById(id) { return WB.routes.find(function (r) { return r.id === id; }); }
  function chapterOf(id) {
    var a = article(id);
    return WB.chapters.find(function (c) { return (c.articles || []).indexOf(id) >= 0 || (a && c.id === a.chapter); });
  }
  function articleDone(id) { return !!state.done[id]; }
  function routeProgress(r) {
    var done = (r.steps || []).filter(articleDone).length;
    return { done: done, total: (r.steps || []).length };
  }
  function stripHtml(html) {
    return String(html == null ? "" : html).replace(/<[^>]+>/g, " ");
  }
  function detectSystem() {
    var ua = navigator.userAgent || "";
    if (/Android/i.test(ua)) return "安卓手机";
    if (/iPhone|iPad|iPod/i.test(ua)) return "iPhone / iPad";
    if (/Windows/i.test(ua)) return "Windows 电脑";
    if (/Mac/i.test(ua)) return "Mac 电脑";
    return "电脑";
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2200);
  }
  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast("已复制"); }, function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("已复制"); } catch (e) { toast("复制失败，请手动选中复制"); }
    ta.remove();
  }

  /* ---------- 顶部 ---------- */
  function renderHeader() {
    var nav = document.getElementById("nav");
    var hash = location.hash || "#/";
    var links = [{ href: "#/", label: "首页" }, { href: "#/guide", label: "引导" }, { href: "#/tested", label: "实测" }, { href: "#/stuck", label: "我卡住了" }];
    if (state.mode === "full") {
      links.push({ href: "#/catalog", label: "全部内容" });
      links.push({ href: "#/tools", label: "工具箱" });
      links.push({ href: "#/glossary", label: "词典" });
      links.push({ href: "#/feedback", label: "反馈" });
      links.push({ href: "#/about", label: "关于" });
    } else {
      links.push({ href: "#/catalog", label: "分类" });
      links.push({ href: "#/glossary", label: "词典" });
      links.push({ href: "#/feedback", label: "反馈" });
    }
    nav.innerHTML = links.map(function (l) {
      var active = (l.href === "#/") ? (hash === "#/" || hash === "" || hash === "#") : hash.indexOf(l.href) === 0;
      return '<a href="' + l.href + '" class="' + (active ? "active" : "") + '">' + l.label + "</a>";
    }).join("");
    var modeBtn = document.getElementById("modeToggle");
    modeBtn.textContent = state.mode === "simple" ? "完整模式" : "简洁模式";
    var themeBtn = document.getElementById("themeToggle");
    themeBtn.innerHTML = icon(state.theme === "dark" ? "sun" : "moon") + (state.theme === "dark" ? " 浅色" : " 深色");
  }

  /* ---------- 首页 ---------- */
  function renderHome() {
    var last = state.lastArticle && article(state.lastArticle) ? article(state.lastArticle) : null;
    var routesHtml = WB.routes.map(function (r) {
      var p = routeProgress(r);
      var total = (r.steps || []).length;
      var pct = total ? Math.round(p.done / total * 100) : 0;
      return '<a class="goal-card" href="#/route/' + r.id + '">' +
        '<div class="g-icon">' + icon(r.icon) + "</div>" +
        '<div class="g-title">' + esc(r.title) + "</div>" +
        '<div class="g-desc">' + esc(r.desc) + "</div>" +
        (total ? '<div class="progress"><i style="width:' + pct + '%"></i></div>' : "") +
        '<div class="g-foot"><span>' + (total ? p.done + "/" + total + " 篇" : "正在写") + '</span><span class="g-arrow">' + (total ? "开始 →" : "看看 →") + "</span></div>" +
        "</a>";
    }).join("");

    var continueHtml = "";
    if (last) {
      var r = state.lastRoute ? routeById(state.lastRoute) : null;
      if (!r || r.steps.indexOf(last.id) < 0) r = WB.routes.find(function (x) { return x.steps.indexOf(last.id) >= 0; });
      var idxText = r ? ("第 " + (r.steps.indexOf(last.id) + 1) + " / " + r.steps.length + " 篇") : "";
      continueHtml = '<div class="card continue-card"><div class="t"><small>上次看到</small><b>' + esc(last.title) + '</b></div>' +
        '<a class="btn btn-primary" href="#/article/' + last.id + '">继续 →</a>' +
        (idxText ? '<span class="small muted">' + idxText + "</span>" : "") + "</div>";
    }

    var guideHtml = "";
    if (state.guide && state.guide.routeId) {
      var gr = routeById(state.guide.routeId);
      if (gr) {
        guideHtml = '<div class="card continue-card"><div class="t"><small>按你的情况推荐</small><b>' + icon(gr.icon) + " " + esc(gr.title) + "</b></div>" +
          '<a class="btn btn-primary" href="#/route/' + gr.id + '">继续这条路 →</a>' +
          '<a class="btn btn-ghost btn-sm" href="#/guide">重新测</a></div>';
      }
    }

    var totalArticles = Object.keys(WB.articles).length;
    var totalChapters = WB.chapters.length;
    var totalRoutes = WB.routes.length;

    var quickProblems = [
      ["电脑很卡", "#/article/slow-pc"],
      ["弹窗广告", "#/article/popup-ads"],
      ["文件打不开 / 解压", "#/article/zip"],
      ["网盘怎么用", "#/article/netdisk-guide"],
      ["Wi-Fi 连不上", "#/article/wifi-fix"],
      ["ChatGPT / Gemini", "#/article/chatgpt-guide"],
      ["API Key / DSH", "#/article/api-key"],
      ["月付费订阅", "#/article/monthly-ai"],
      ["官方 / 中转站区别", "#/article/api-relay"],
      ["VPN 和 VPS 怎么选", "#/article/vpn-vps-pick"],
      ["VPS 怎么搭建", "#/article/vps-setup"],
      ["上网隐私 / 可疑电话", "#/article/safe-browsing"],
      ["Git 怎么用", "#/article/git-basics"],
      ["账号被盗怎么办", "#/article/account-recovery"],
      ["怎么让网站被搜到", "#/article/seo-basics"],
      ["RAG / 知识库是什么", "#/article/rag"],
      ["AI 原理路线", "#/route/ai-deep"],
      ["桌面美化", "#/article/desktop-beautify"],
      ["游戏报错", "#/article/game-errors"],
      ["手机传文件", "#/article/phone-pc-transfer"],
      ["图片转格式", "#/article/img-convert"],
      ["未成年人用 AI", "#/article/minors-ai"],
      ["电脑没声音", "#/article/pc-no-sound"],
      ["软件下载安装", "#/article/software-install"],
      ["手机截图 / 清理", "#/article/phone-basics"]
    ];
    var problemHtml = quickProblems.map(function (p) {
      return '<a class="problem-card" href="' + p[1] + '"><span>' + esc(p[0]) + '</span><span class="arrow">→</span></a>';
    }).join("");

    app.innerHTML =
      '<section class="hero-new">' +
        '<div class="hero-copy">' +
          '<div class="hero-badge">电脑基础 · 两条路用上 AI</div>' +
          '<h1 class="hero-title">零基础手册</h1>' +
          '<p class="hero-lead">零基础也能跟着走。这里的“用上 AI”有两条标准：要么<b>注册 API Key 并在工具里接上</b>，要么<b>开通月付费订阅</b>——两条路都带你走通，每一步都写清楚你屏幕上应该看到什么。</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary btn-xl" href="#/guide">30 秒，按我的情况选路线 →</a>' +
            '<a class="btn btn-ghost btn-xl" href="#/route/starter">我完全不会，从第一步开始 →</a>' +
          '</div>' +
          '<form class="search-form" data-action="search-submit">' +
            '<input id="homeSearch" type="search" placeholder="搜一下：压缩包怎么解压 / API Key 是什么" autocomplete="off">' +
            '<button class="btn btn-primary" type="submit">搜索</button>' +
          '</form>' +
          '<div id="homeSuggest" class="suggest-box"></div>' +
          '<div class="hot-links"><span>直接去：</span>' +
            '<a href="#/route/ai">先用上免费 AI</a>' +
            '<a href="#/route/gpt">用上 ChatGPT</a>' +
            '<a href="#/route/dsh">配 DSH</a>' +
            '<a href="#/route/build">学建站</a>' +
            '<a href="#/article/netdisk-guide">网盘怎么用</a>' +
            '<a href="#/tools">工具箱</a>' +
            '<a href="#/tested">实测清单</a>' +
          '</div>' +
          '<div class="hero-trust"><span>✓ 不用登录</span><span>✓ 免费看教程</span><span>✓ 一步一步</span><span>✓ 开源共享</span></div>' +
          '<p class="small muted" style="margin-top:8px">适合：完全没接触过电脑的人 · 卡在注册或配置的人 · 想用 API 或月付但不会开的人</p>' +
          '<p class="small muted" style="margin-top:6px"><a href="#/article/how-to-use">第一次来？花 1 分钟看看这个网站怎么用 →</a></p>' +
        '</div>' +
        '<div class="hero-visual" aria-hidden="true">' +
          '<div class="mock-window">' +
            '<div class="mock-bar"><i></i><i></i><i></i><span>新手路线 · 示例画面</span></div>' +
            '<div class="mock-note" style="font-size:11px;color:#6a7390;padding:2px 4px 8px;line-height:1.4">示例画面，不是你的真实进度；真实进度在「引导」里。</div>' +
            '<div class="mock-progress"><i></i></div>' +
            '<div class="mock-step done"><b>✓</b><span>认识你的电脑</span><em>示例</em></div>' +
            '<div class="mock-step done"><b>✓</b><span>文件放哪儿</span><em>示例</em></div>' +
            '<div class="mock-step doing"><b>3</b><span>为什么要压缩</span><em>示例</em></div>' +
            '<div class="mock-step"><b>4</b><span>3 分钟用上免费 AI</span><em></em></div>' +
            '<div class="mock-step"><b>5</b><span>不会就问 AI</span><em></em></div>' +
            '<div class="mock-see"><b>你现在应该看到：</b>右键菜单里多了 “7-Zip” 选项</div>' +
          '</div>' +
          '<div class="float-tag tag1">' + icon("chat") + " 卡住了？把问题交给 AI</div>" +
          '<div class="float-tag tag2">' + icon("bookmark") + " 进度自动保存</div>" +
        '</div>' +
      '</section>' +
      '<div class="stat-strip"><span><b>' + totalChapters + '</b> 章</span><span><b>' + totalArticles + '</b> 篇教程</span><span><b>' + totalRoutes + '</b> 条路线</span><span>最后更新 <b>' + esc(WB.site.updated) + '</b></span></div>' +
      continueHtml + guideHtml +
      '<section class="section">' +
        '<div class="section-title">遇到问题直接找</div>' +
        '<div class="section-sub">不用从头学。点你卡住的那件事，直接看答案。</div>' +
        '<div class="problem-grid">' + problemHtml + '</div>' +
        '<p class="small muted" style="margin-top:10px"><a href="#/catalog">看全部分类 →</a></p>' +
      '</section>' +
      '<section class="section" id="goals">' +
        '<div class="section-title">选一条路开始</div>' +
        '<div class="goal-grid">' + routesHtml + "</div>" +
      "</section>" +
      '<section class="section">' +
        '<div class="card" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">' +
          '<div style="flex:1;min-width:200px"><div style="font-weight:800">不知道从哪开始？</div>' +
          '<div class="muted small">回答 3 个小问题，按你的情况给一条路线和第一步。</div></div>' +
          '<a class="btn btn-primary" href="#/guide">30 秒，帮我选路线</a>' +
        "</div>" +
      "</section>" +
      '<section class="section">' +
        '<div class="section-title">我卡住了</div>' +
        '<div class="symptom-chips">' + WB.symptoms.slice(0, 8).map(function (s) {
          var href = s.target ? "#/article/" + s.target : "#/stuck";
          return '<a class="chip" href="' + href + '">' + esc(s.title) + "</a>";
        }).join("") + '<a class="chip" href="#/stuck">更多问题 →</a></div>' +
      "</section>" +
      (state.mode === "simple"
        ? '<p class="muted small center" style="margin-top:24px">想自己翻全部内容？点右上角“完整模式”。</p>'
        : "");
  }

  /* ---------- 路线页 ---------- */
  function renderRoute(id) {
    var r = routeById(id);
    if (!r) { app.innerHTML = notFound(); return; }
    state.lastRoute = r.id;
    saveState();
    var p = routeProgress(r);
    var pct = r.steps.length ? Math.round(p.done / r.steps.length * 100) : 0;
    var nextId = r.steps.find(function (aid) { return !articleDone(aid); }) || r.steps[0];
    var btnLabel = p.done === 0 ? "从第一篇开始 →" : (p.done >= r.steps.length ? "再看一遍 →" : "继续下一篇 →");
    var doneCard = "";
    if (r.steps.length && p.done >= r.steps.length) {
      var more = WB.routes.filter(function (x) { return x.id !== r.id && x.steps.length; }).slice(0, 2);
      doneCard = '<div class="box" style="margin-top:14px;border-color:color-mix(in srgb,var(--ok) 40%,var(--line));background:var(--ok-soft)">' +
        '<b>这条路线你走完了。</b>' +
        (more.length ? '<span class="small">接着可以试试：' + more.map(function (x) { return '<a href="#/route/' + x.id + '">' + esc(x.title) + "</a>"; }).join(" / ") + "</span>" : "") +
        "</div>";
    }

    var listHtml = "";
    if (r.steps.length) {
      listHtml = r.steps.map(function (aid, i) {
        var a = article(aid);
        if (!a) return "";
        var done = articleDone(aid);
        return '<a class="route-step ' + (done ? "done" : "") + '" href="#/article/' + aid + '" data-action="open-article" data-article="' + aid + '" data-route="' + r.id + '">' +
          '<div class="r-num">' + (done ? "✓" : (i + 1)) + "</div>" +
          '<div class="r-main"><div class="r-title">' + esc(a.title) + "</div>" +
          '<div class="r-sub">' + esc(a.summary || "") + "</div></div>" +
          '<div class="r-state">' + (done ? "已完成" : (a.status === "draft" ? "草稿" : "未开始")) + "</div>" +
          "</a>";
      }).join("");
    } else {
      listHtml = '<div class="card"><p class="muted">这条路线还在写。你可以先看：</p>' +
        '<p style="margin-top:8px"><a href="#/route/starter">我是纯新手，从零开始</a> · <a href="#/route/ai">我想先用上免费 AI</a></p></div>';
    }

    app.innerHTML =
      '<div class="crumbs"><a href="#/">首页</a> / <span>路线</span></div>' +
      '<div class="page-head"><h1>' + icon(r.icon) + " " + esc(r.title) + "</h1><p>" + esc(r.desc) + "</p></div>" +
      '<div class="card" style="margin-top:16px">' +
        '<div class="progress-label"><span>你的进度</span><span>' + p.done + " / " + p.total + " 篇</span></div>" +
        '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
        (r.steps.length ? '<div style="margin-top:14px"><a class="btn btn-primary btn-big" href="#/article/' + nextId + '" data-action="open-article" data-article="' + nextId + '" data-route="' + r.id + '">' + btnLabel + "</a></div>" : "") +
      "</div>" +
      doneCard +
      '<div class="route-steps">' + listHtml + "</div>" +
      '<p class="center small muted" style="margin-top:22px">走完这条路线，你就完成了「' + esc(r.title) + "」。</p>" +
      '<p class="center small muted" style="margin-top:8px"><a href="#/">换一个目标</a></p>';
  }

  /* ---------- 文章页 ---------- */
  var refTitleMap = null;
  function linkArticleRefs(html) {
    if (!html) return html;
    if (!refTitleMap) {
      refTitleMap = {};
      Object.keys(WB.articles).forEach(function (id) {
        var t = (WB.articles[id].title || "").trim();
        if (!t) return;
        refTitleMap[t] = id;
        var base = t.split(/[：:（(]/)[0].trim();
        if (base && !refTitleMap[base]) refTitleMap[base] = id;
      });
    }
    return html.replace(/《([^《》]{1,60})》/g, function (m, name) {
      var key = name.trim();
      var id = refTitleMap[key] || refTitleMap[key.split(/[：:（(]/)[0].trim()];
      return id ? '<a href="#/article/' + id + '">' + m + "</a>" : m;
    });
  }

  function renderArticle(id) {
    var a = article(id);
    if (!a) { app.innerHTML = notFound(); return; }
    state.lastArticle = id;

    var r = state.lastRoute ? routeById(state.lastRoute) : null;
    if (!r || r.steps.indexOf(id) < 0) r = WB.routes.find(function (x) { return x.steps.indexOf(id) >= 0; }) || null;
    if (r) state.lastRoute = r.id;
    saveState();

    var ch = chapterOf(id);
    var steps = a.steps || [];
    var checked = state.steps[id] || [];
    var total = steps.length;
    var doneSteps = steps.filter(function (_, i) { return checked[i]; }).length;
    var pct = total ? Math.round(doneSteps / total * 100) : 0;
    var routePos = r ? r.steps.indexOf(id) : -1;
    var nextId = (r && routePos >= 0) ? r.steps[routePos + 1] : null;
    var nextA = nextId ? article(nextId) : null;

    var crumbs = '<a href="#/">首页</a>';
    if (r) crumbs += ' / <a href="#/route/' + r.id + '">' + esc(r.title) + "</a>";
    if (ch) crumbs += ' / <a href="#/chapter/' + ch.id + '">' + esc(ch.title) + "</a>";
    crumbs += " / <span>" + esc(a.title) + "</span>";

    var meta = '<span>' + icon("clock") + " " + esc(a.time || "几分钟") + "</span>" +
      '<span>' + steps.length + ' 步</span>' +
      '<span class="badge ' + (a.status === "ready" ? "ready" : "draft") + '">' + (a.status === "ready" ? "已整理" : "草稿") + "</span>" +
      (articleDone(id) ? '<span class="badge ready">已完成</span>' : "") +
      '<span>最后核对：' + esc(a.updated || "") + "</span>";

    var stepsHtml = steps.map(function (s, i) {
      var done = !!checked[i];
      return '<div class="step-card ' + (done ? "done" : "") + '">' +
        '<div class="step-head">' +
          '<div class="step-num">' + (done ? "✓" : (i + 1)) + "</div>" +
          '<h3 class="step-title">' + esc(s.title) + "</h3>" +
          '<label class="step-check"><input type="checkbox" class="step-checkbox" data-article="' + id + '" data-step="' + i + '"' + (done ? " checked" : "") + "> 我做到了</label>" +
        "</div>" +
        '<div class="step-body">' + linkArticleRefs(s.body || "") + "</div>" +
        (s.template
          ? '<div class="template-box"><pre>' + esc(s.template) + "</pre>" +
            '<button class="btn btn-ghost btn-sm" data-action="copy-template" data-article="' + id + '" data-step="' + i + '">复制这段话</button></div>'
          : "") +
        (s.see ? '<div class="see"><b>你现在应该看到：</b>' + linkArticleRefs(s.see) + "</div>" : "") +
        (s.tip ? '<div class="see"><b>提示：</b>' + esc(s.tip) + "</div>" : "") +
        "</div>";
    }).join("");

    var stuckHtml = (a.stuck && a.stuck.length)
      ? '<div class="box stuck-box"><h3>卡住了？先看这几种情况</h3><ul>' + a.stuck.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>"
      : "";

    var related = ch ? (ch.articles || []).filter(function (x) { return x !== id && article(x); }) : [];
    var relatedHtml = related.length
      ? '<div class="box" style="margin-top:14px"><h3>同分类的其他文章</h3><div class="related-links">' +
        related.map(function (rid) {
          var ra = article(rid);
          return '<a href="#/article/' + rid + '">' + esc(ra.title) + "</a>";
        }).join("") + "</div></div>"
      : "";

    var nextLabel = nextA ? ("我做到了，下一步：" + nextA.title + " →") : "我做到了，完成这篇 →";

    var cond = WB.conditions && WB.conditions[id];
    var condHtml = (cond && cond.length)
      ? '<div class="box cond-box"><h3>先对号入座：缺条件怎么办</h3><ul class="small">' +
        cond.map(function (x) { return '<li><b>' + esc(x.when) + '</b>：' + esc(x["do"]) + (x.href ? ' <a href="' + esc(x.href) + '">' + esc(x.linkText || "看这篇") + '</a>' : '') + '</li>'; }).join("") +
        '<li><b>未成年 / 学生</b>：遇到付款、实名认证、手机号验证或年龄限制，先去问家长，让家长一起看；不要填假生日，不要买共享号或代充。</li>' +
        '</ul></div>'
      : "";

    var v = WB.verify && WB.verify[id];
    var verifyHtml = "";
    if (v) {
      verifyHtml = '<div class="box" style="margin-top:14px"><h3>这篇的核对信息</h3>' +
        '<p class="small muted">状态：' + esc(v.level || "") + ' · 平台/版本：' + esc(v.platform || "") + ' · 最后核对：' + esc(v.date || "") + "</p>" +
        (v.pitfalls && v.pitfalls.length
          ? '<p class="small" style="margin-top:6px"><b>常见踩坑：</b></p><ul class="small">' + v.pitfalls.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"
          : "") +
        '<p class="small" style="margin-top:6px"><a href="#/tested">去实测清单记录你亲手走通的结果 →</a></p></div>';
    }

    app.innerHTML =
      '<div class="crumbs">' + crumbs + "</div>" +
      '<div class="article-head"><h1>' + esc(a.title) + '</h1><div class="article-summary">' + esc(a.summary || "") + "</div>" +
      '<div class="article-meta">' + meta + "</div></div>" +
      (r ? '<div class="article-progress"><div class="progress-label"><span>路线：' + esc(r.title) + "（第 " + (routePos + 1) + " / " + r.steps.length + " 篇）</span><span id=\"apLabel\">" + doneSteps + " / " + total + " 步</span></div>" +
        '<div class="progress"><i id="apBar" style="width:' + pct + '%"></i></div></div>' : "") +
      condHtml +
      verifyHtml +
      (a.todoNote ? '<div class="box" style="border-color:var(--warn);background:var(--warn-soft)"><b>注意：</b>' + esc(a.todoNote) + "</div>" : "") +
      stepsHtml +
      stuckHtml +
      (a.quiz ? '<div class="quiz-box"><h3>过关小测</h3><div>' + esc(a.quiz) + "</div></div>" : "") +
      relatedHtml +
      '<div class="box ai-card"><h3>这里没解决？把问题交给 AI</h3>' +
        '<p>复制这段话，粘贴到任意 AI 里，它会按你的环境一步一步教你。还没有 AI？<a href="#/article/first-ai">先去用上免费的</a>。</p>' +
        '<div class="ai-actions">' +
          '<button class="btn btn-primary" data-action="copy-ai" data-article="' + id + '">复制提问模板</button>' +
          '<button class="btn btn-ghost" data-action="copy-open-ai" data-article="' + id + '" data-url="https://chat.deepseek.com">复制并打开 DeepSeek</button>' +
          '<button class="btn btn-ghost" data-action="open-ai-menu" data-article="' + id + '">去问 AI</button>' +
        "</div></div>" +
      '<div class="next-wrap"><button class="btn btn-primary btn-big" data-action="next-article" data-article="' + id + '">' + esc(nextLabel) + "</button></div>" +
      '<div class="finish-note">进度自动存在这台设备的浏览器里，不用登录。 · <a href="#/feedback?page=' + encodeURIComponent(a.title) + '">这篇有错或看不懂？去反馈</a></div>' +
      '<p class="center small" style="margin:6px 0 0"><button class="btn btn-ghost btn-sm" data-action="copy-link">复制本页链接</button></p>' +
      '<button class="fab" data-action="open-ai-menu" data-article="' + id + '" aria-label="卡住了？去问 AI">' + icon("chat") + " 卡住了？</button>";
  }

  function refreshArticleProgress(aid) {
    var a = article(aid);
    if (!a) return;
    var steps = a.steps || [];
    var arr = state.steps[aid] || [];
    var doneSteps = steps.filter(function (_, i) { return arr[i]; }).length;
    var pct = steps.length ? Math.round(doneSteps / steps.length * 100) : 0;
    var bar = document.getElementById("apBar");
    var label = document.getElementById("apLabel");
    if (bar) bar.style.width = pct + "%";
    if (label) label.textContent = doneSteps + " / " + steps.length + " 步";
  }

  function nextArticle(aid) {
    var a = article(aid);
    if (!a) return;
    state.done[aid] = true;
    saveState();
    var r = state.lastRoute ? routeById(state.lastRoute) : null;
    if (!r || r.steps.indexOf(aid) < 0) r = WB.routes.find(function (x) { return x.steps.indexOf(aid) >= 0; }) || null;
    if (r) {
      var i = r.steps.indexOf(aid);
      var nextId = r.steps[i + 1];
      if (nextId) location.hash = "#/article/" + nextId;
      else { toast("这条路线走完了！"); location.hash = "#/route/" + r.id; }
    } else {
      location.hash = "#/catalog";
    }
  }

  /* ---------- 目录 / 工具 / 词典 ---------- */
  function renderCatalog() {
    var html = WB.chapters.map(function (c) {
      var n = (c.articles || []).length;
      return '<a class="cat-card" href="#/chapter/' + c.id + '">' +
        '<div class="c-num">第 ' + esc(String(c.id).replace("ch", "")) + ' 类</div>' +
        '<div class="c-title">' + esc(c.title) + "</div>" +
        '<div class="c-desc">' + esc(c.desc || "") + "</div>" +
        '<div class="c-count">' + (n ? n + " 篇教程 →" : "词条 / 链接 →") + "</div>" +
        "</a>";
    }).join("");
    app.innerHTML =
      '<div class="page-head"><h1>分类找答案</h1><p>不用从头学。找到你卡住的那个分类，点进去直接看。</p></div>' +
      '<div class="section"><div class="cat-grid">' + html + "</div></div>" +
      '<p class="center small muted"><a href="#/tools">工具箱</a> · <a href="#/glossary">词典</a> · <a href="#/about">关于本站</a></p>';
  }

  function renderChapter(id) {
    var c = WB.chapters.find(function (x) { return x.id === id; });
    if (!c) { app.innerHTML = notFound(); return; }
    var arts = (c.articles || []).map(function (aid) {
      var a = article(aid);
      if (!a) return "";
      var badge = a.status === "ready" ? '<span class="badge ready">已整理</span>'
        : a.status === "draft" ? '<span class="badge draft">草稿</span>' : '<span class="badge todo">待写</span>';
      return '<a class="chapter-art" href="#/article/' + aid + '">' +
        '<div class="ca-title">' + esc(a.title) + " " + badge + "</div>" +
        '<div class="ca-sum">' + esc(a.summary || "") + "</div>" +
        '<div class="ca-meta">' + esc(a.time || "") + " · 最后核对 " + esc(a.updated || "") + "</div>" +
        "</a>";
    }).join("");
    var planned = (c.planned || []).map(function (p) { return "<span>" + esc(p) + "</span>"; }).join("");
    var extra = "";
    if (c.id === "ch19") {
      extra = '<div class="box" style="margin-top:12px"><p>术语都收在顶部的“词典”里。</p>' +
        '<p style="margin-top:8px"><a class="btn btn-primary btn-sm" href="#/glossary">打开词典</a> ' +
        '<a class="btn btn-ghost btn-sm" href="#/article/zip">为什么文件要压缩</a></p></div>';
    }
    app.innerHTML =
      '<div class="crumbs"><a href="#/">首页</a> / <a href="#/catalog">分类</a> / <span>' + esc(c.title) + "</span></div>" +
      '<div class="page-head"><h1>' + esc(c.title) + "</h1><p>" + esc(c.desc || "") + "</p></div>" +
      '<div class="section"><div class="chapter-arts">' + (arts || '<div class="muted small">这个分类暂时还没有文章。</div>') + "</div>" +
      (planned ? '<div class="planned" style="margin-top:10px">' + planned + "</div>" : "") +
      extra + "</div>" +
      '<p class="center small muted"><a href="#/catalog">← 返回全部分类</a> · <a href="#/stuck">我卡住了</a></p>';
  }

  function renderTools() {
    var html = WB.tools.map(function (g) {
      var items = g.items.map(function (t) {
        var link = t.url ? '<a class="t-link" href="' + esc(t.url) + '" target="_blank" rel="noopener">官网 / 项目页 ↗</a>' : "";
        return '<div class="tool-item" data-search="' + esc((t.name + " " + (t.desc || "")).toLowerCase()) + '"><div class="t-head"><span class="t-name">' + esc(t.name) + '</span><span class="badge todo">' + esc(t.tag || "") + "</span>" + link + '</div><div class="t-desc">' + esc(t.desc) + "</div></div>";
      }).join("");
      return '<div class="tool-group"><h3>' + esc(g.group) + "</h3>" + items + "</div>";
    }).join("");
    app.innerHTML =
      '<div class="page-head"><h1>工具箱</h1><p>好用的第三方工具，只收常用、靠谱的，点右边可去官网或项目页。</p></div>' +
      '<input class="glossary-search" id="toolsSearch" type="search" placeholder="过滤工具：截图、压缩、AI、网盘……" autocomplete="off">' +
      '<div class="section" id="toolsList">' + html + "</div>" +
      '<div class="box"><h3>记住三条</h3><ul><li>只从官网或 GitHub Releases 下载，别点下载站的“高速下载”。</li><li>安装时看清有没有捆绑勾选。</li><li>AI 工具的 API Key 别给来路不明的软件。</li></ul></div>';
  }

  function renderGlossary() {
    var items = WB.glossary.map(function (g) {
      return '<div class="glossary-item" data-term="' + esc((g.term + " " + g.short).toLowerCase()) + '"><div class="term">' + esc(g.term) + '</div><div class="short">' + esc(g.short) + "</div></div>";
    }).join("");
    app.innerHTML =
      '<div class="page-head"><h1>词典</h1><p>看不懂的词丢这里。都是大白话。</p></div>' +
      '<input class="glossary-search" id="glossSearch" type="search" placeholder="搜术语，比如 API、压缩、网盘" autocomplete="off">' +
      '<div id="glossList">' + items + "</div>" +
      '<div class="glossary-empty" id="glossEmpty" hidden>没找到这个词。可以先复制问题去问 AI。</div>';
  }

  /* ---------- 我卡住了 ---------- */
  function renderStuck() {
    var cards = WB.symptoms.map(function (s) {
      var actions = "";
      if (s.target) {
        actions += '<a class="btn btn-primary btn-sm" href="#/article/' + s.target + '">看这篇 →</a>';
      }
      actions += '<button class="btn btn-ghost btn-sm" data-action="copy-ai-query" data-query="' + esc(s.aiQuery || s.title) + '">复制提问去问 AI</button>';
      return '<div class="symptom-card"><h3>' + esc(s.title) + "</h3><p>" + esc(s.hint) + '</p><div class="s-actions">' + actions + "</div></div>";
    }).join("");
    app.innerHTML =
      '<div class="page-head"><h1>我卡住了</h1><p>选一个你遇到的现象。找不到就复制提问模板去问 AI。</p></div>' +
      '<div class="symptom-grid">' + cards + "</div>" +
      '<div class="box ai-card" style="margin-top:18px"><h3>这里也没解决？</h3>' +
        '<p>把这篇页面上的问题描述复制给 AI；还没装过 AI 的话，看“3 分钟用上免费 AI”。</p>' +
        '<div class="ai-actions"><button class="btn btn-primary" data-action="copy-ai-query" data-query="我遇到了一个电脑使用问题，请一步一步教我。">复制通用提问模板</button>' +
        '<a class="btn btn-ghost" href="#/article/first-ai">我还没有 AI →</a></div></div>';
  }

  /* ---------- 搜索 ---------- */
  var ALIASES = {
    "梯子": ["代理", "vpn", "节点", "翻墙"],
    "翻墙": ["代理", "vpn", "节点"],
    "显卡": ["gpu"],
    "内存": ["ram"],
    "电脑卡": ["卡顿", "清理"],
    "压缩包": ["zip", "rar", "7z", "压缩"],
    "密钥": ["api key", "key"],
    "apikey": ["api key", "密钥"],
    "网盘": ["云盘"],
    "截图": ["截屏", "snipaste"],
    "怎么问": ["提问", "模板", "提示词"],
    "没声音": ["声音", "音频"],
    "广告": ["弹窗"],
    "很卡": ["卡顿"],
    "密码": ["两步验证", "password"],
    "验证码": ["注册", "登录"],
    "解压": ["压缩", "zip"],
    "图片": ["img", "格式"],
    "邮箱": ["email", "gmail", "outlook"],
    "注册": ["账号", "sign up", "忘记密码", "验证码"],
    "咋注册": ["注册", "账号"],
    "怎么注册": ["注册", "账号"],
    "没gmail": ["outlook", "邮箱"],
    "没谷歌": ["outlook", "邮箱", "google"],
    "没网": ["网络", "打不开", "不可达"],
    "没卡": ["免费", "订阅", "国际支付"],
    "未成年": ["年龄", "监护人", "家长"],
    "chatgpt": ["gpt", "openai"],
    "gpt": ["chatgpt", "openai"],
    "gemini": ["google"],
    "claude": ["anthropic"],
    "key": ["api key", "密钥"],
    "dsh": ["deepseek harness"],
    "vps": ["服务器", "ssh"],
    "cmd": ["命令行", "powershell"],
    "python": ["编程"],
    "github": ["建站", "仓库"]
  };
  var searchIndex = null;
  function articleTextForSearch(a) {
    var parts = [a.title, a.summary, (a.keywords || []).join(" "), a.intro, a.result, a.quiz];
    (a.steps || []).forEach(function (s) {
      parts.push(s.title, stripHtml(s.body || ""), stripHtml(s.see || ""), s.template || "");
    });
    (a.stuck || []).forEach(function (x) { parts.push(x); });
    return parts.filter(Boolean).join(" ").toLowerCase();
  }
  function searchArticles(qRaw) {
    var q = (qRaw || "").trim().toLowerCase();
    if (!q) return [];
    if (!searchIndex) {
      searchIndex = Object.values(WB.articles).map(function (a) { return { a: a, hay: articleTextForSearch(a) }; });
    }
    var terms = {};
    terms[q] = 1;
    Object.keys(ALIASES).forEach(function (k) { if (q.indexOf(k) >= 0) ALIASES[k].forEach(function (t) { terms[t.toLowerCase()] = 1; }); });
    q.split(/\s+/).forEach(function (t) { if (t) terms[t] = 1; });
    var results = [];
    searchIndex.forEach(function (item) {
      var score = 0;
      Object.keys(terms).forEach(function (t) { if (item.hay.indexOf(t) >= 0) score += 1; });
      if ((item.a.title || "").toLowerCase().indexOf(q) >= 0) score += 6;
      if ((item.a.keywords || []).join(" ").toLowerCase().indexOf(q) >= 0) score += 4;
      if (score > 0) results.push({ a: item.a, score: score });
    });
    results.sort(function (x, y) { return y.score - x.score; });
    return results.map(function (x) { return x.a; });
  }
  function searchResultHtml(q) {
    var qq = (q || "").trim();
    if (!qq) return '<div class="muted small">输入关键词，或者点上面的常用词。</div>';
    var res = searchArticles(qq);
    if (!res.length) {
      return '<div class="box"><h3>没搜到</h3><p class="small muted">换个词，或者直接去问 AI。</p>' +
        '<div class="ai-actions"><button class="btn btn-primary" data-action="copy-ai-query" data-query="' + esc(qq) + '">复制提问模板去问 AI</button>' +
        '<a class="btn btn-ghost" href="#/article/first-ai">我还没有 AI →</a></div></div>';
    }
    var list = res.map(function (a) {
      var c = chapterOf(a.id);
      return '<a class="search-result" href="#/article/' + a.id + '">' +
        '<div class="sr-title">' + esc(a.title) + "</div>" +
        '<div class="sr-sum">' + esc(a.summary || "") + "</div>" +
        '<div class="sr-meta">' + esc(c ? c.title : "") + " · " + esc(a.time || "") + "</div></a>";
    }).join("");
    return '<p class="small muted">关于“' + esc(qq) + '”的结果：' + res.length + " 条</p>" + list;
  }
  function renderSearch(q) {
    var hot = ["解压", "网盘", "API Key", "没网", "电脑卡", "游戏报错"];
    var hotHtml = hot.map(function (k) {
      return '<a class="chip" href="#/search?q=' + encodeURIComponent(k) + '">' + esc(k) + "</a>";
    }).join("");
    app.innerHTML =
      '<div class="page-head"><h1>搜索</h1><p>搜词、短语都可以，比如“解压”“API”“没网”。边打字边出结果。</p></div>' +
      '<form class="search-form" data-action="search-submit" style="margin:0 0 12px;max-width:none">' +
        '<input id="searchInput" type="search" value="' + esc(q || "") + '" placeholder="输入你想找的内容">' +
        '<button class="btn btn-primary" type="submit">搜索</button></form>' +
      '<div class="hot-links" style="margin-bottom:14px"><span>常用：</span>' + hotHtml + "</div>" +
      '<div id="searchResults">' + searchResultHtml(q) + "</div>";
    var si = document.getElementById("searchInput");
    if (si && si.focus && !q) si.focus();
  }

  /* ---------- 反馈 ---------- */
  function feedbackEndpoint() {
    return (WB.site.feedback && WB.site.feedback.endpoint) || "/api/feedback";
  }
  function feedbackText(p) {
    return "【零基础手册 · 反馈】\n" +
      "类型：" + (p.type || "") + "\n" +
      "页面：" + (p.page || "") + "\n" +
      "情况/建议：" + (p.what || "") + "\n" +
      "联系方式：" + (p.contact || "（未留）") + "\n" +
      "设备：" + (p.ua || detectSystem());
  }
  function feedbackFallbackHtml(p) {
    var text = feedbackText(p);
    return '<div class="box"><h3>反馈内容已生成</h3>' +
      '<p class="small muted">复制下面这段，发给站长。</p>' +
      '<textarea id="fbText" rows="8" style="width:100%;margin-top:8px;border-radius:10px;border:1px solid var(--line);background:var(--panel-2);color:var(--text);padding:10px;font-family:inherit">' + esc(text) + "</textarea>" +
      '<div class="ai-actions" style="margin-top:10px"><button class="btn btn-primary btn-sm" data-action="copy-feedback">复制反馈内容</button></div></div>';
  }
  function renderFeedback(query) {
    var pre = "";
    if (query) { try { pre = new URLSearchParams(query).get("page") || ""; } catch (e) {} }
    var options = '<option value="首页/整体">首页 / 整体</option>' + Object.values(WB.articles).map(function (a) {
      return '<option value="' + esc(a.title) + '"' + (a.title === pre ? " selected" : "") + ">" + esc(a.title) + "</option>";
    }).join("") + '<option value="其他">其他</option>';
    app.innerHTML =
      '<div class="page-head"><h1>反馈</h1><p>内容有错、步骤过时、哪里看不懂、想加什么——都告诉我。</p></div>' +
      '<div class="card">' +
        '<form data-action="feedback-submit">' +
          '<div class="form-field"><label>类型</label><select name="type">' +
            '<option>内容有错</option><option>步骤过时</option><option>看不懂</option><option>链接失效</option><option>想加内容</option><option>其他</option>' +
          "</select></div>" +
          '<div class="form-field"><label>哪一篇</label><select name="page">' + options + "</select></div>" +
          '<div class="form-field"><label>你看到的情况 / 建议</label><textarea name="what" required placeholder="比如：第 3 步里写的按钮，我屏幕上没有；我的是 Windows 10。"></textarea></div>' +
          '<div class="form-field"><label>联系方式（可不填）</label><input name="contact" type="text" placeholder="邮箱 / QQ / 微信，随便留一个"></div>' +
          '<button class="btn btn-primary" type="submit">提交反馈</button>' +
        "</form>" +
        '<div id="feedbackOut" style="margin-top:14px"></div>' +
      "</div>" +
      '<div class="card" style="margin-top:16px">' +
        '<div class="section-title" style="font-size:16px">反馈墙</div>' +
        '<div id="feedbackWall" class="small muted">加载中…</div>' +
        '<div id="fbWallNote" class="small muted" style="margin-top:8px"></div>' +
      "</div>";
    loadFeedbackWall();
  }
  function loadFeedbackWall() {
    var box = document.getElementById("feedbackWall");
    var note = document.getElementById("fbWallNote");
    if (!box) return;
    if (location.protocol !== "http:" && location.protocol !== "https:") {
      box.textContent = "（现在直接双击打开，反馈墙要先运行“启动网站.cmd”，或用本地服务器打开才能看到）";
      if (note) note.textContent = "直接打开也能用：提交后会生成可复制的反馈文本。";
      return;
    }
    fetch(feedbackEndpoint(), { headers: { "Accept": "application/json" } }).then(function (r) {
      if (!r.ok) throw new Error("bad status");
      return r.json();
    }).then(function (data) {
      var list = data.feedback || [];
      if (!list.length) { box.textContent = "还没有反馈。第一条可以是你。"; return; }
      box.innerHTML = list.map(function (f) {
        var d = new Date((f.time || 0) * 1000);
        var when = isNaN(d.getTime()) || !f.time ? "" : d.toLocaleString("zh-CN");
        return '<div class="tool-item" style="margin-top:8px"><div class="t-head"><span class="t-name">[' + esc(f.type || "反馈") + "] " + esc(f.page || "") + '</span><span class="badge todo">' + esc(f.status || "待处理") + '</span></div>' +
          '<div class="t-desc" style="white-space:pre-wrap;color:var(--text)">' + esc(f.what || "") + "</div>" +
          '<div class="t-desc">' + esc(when) + "</div></div>";
      }).join("");
    }).catch(function () {
      box.textContent = "反馈服务没有响应（可能当前是纯静态托管）。";
      if (note) note.textContent = "提交仍可用：会整理成可复制的文本。";
    });
  }
  function handleFeedback(form) {
    var fd = new FormData(form);
    var payload = {
      type: fd.get("type") || "",
      page: fd.get("page") || "",
      what: fd.get("what") || "",
      contact: fd.get("contact") || "",
      ua: detectSystem() + " · " + (navigator.userAgent || "")
    };
    var out = document.getElementById("feedbackOut");
    if (location.protocol !== "http:" && location.protocol !== "https:") {
      out.innerHTML = feedbackFallbackHtml(payload);
      return;
    }
    out.innerHTML = '<div class="muted small">提交中…</div>';
    fetch(feedbackEndpoint(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().then(function (d) { return { ok: r.ok, d: d }; });
    }).then(function (res) {
      if (!res.ok) throw new Error((res.d && res.d.error) || "提交失败");
      var id = res.d && res.d.item ? res.d.item.id : "";
      out.innerHTML = '<div class="box" style="border-color:var(--ok)"><h3 style="color:var(--ok)">反馈已提交</h3>' +
        '<p class="small muted">编号：' + esc(id) + '。它已经出现在下面的反馈墙里，状态：待处理。</p></div>';
      form.reset();
      loadFeedbackWall();
    }).catch(function (err) {
      out.innerHTML = '<div class="muted small">反馈服务未连接（' + esc(err.message || "失败") + '），已改为生成可复制的文本。</div>' + feedbackFallbackHtml(payload);
    });
  }

  /* ---------- 关于 ---------- */
  function renderAbout() {
    app.innerHTML =
      '<div class="page-head"><h1>关于零基础手册</h1><p>零基础电脑教程，以及把 AI 真正用起来的两条路。</p></div>' +
      '<div class="card">' +
        '<p><b>这个站的目标很具体</b>：把零基础的人从电脑开机带到真正用上 AI。这里的“用上 AI”有两个标准：① <b>注册 API Key 并接到工具里</b>（例如 DSH）；② <b>开通月付费订阅</b>（例如 ChatGPT Plus）。两条路都算，两条路都在这里从头教。</p>' +
        '<p style="margin-top:10px"><b>内容怎么排</b>：网上教程很多，但散、默认你会电脑、大多写给成年人和开发者。这里把内容按顺序整理成一条能跟着走的路，每一步写清楚“你屏幕上应该看到什么”，卡住了告诉你去哪查、怎么问 AI。</p>' +
        '<p style="margin-top:10px"><b>免费、开源、共享</b>：全站内容免费，不设付费墙；文章以 Markdown 开源在 GitHub，采用 <b>CC BY-SA 4.0</b> 许可，可自由复制、修改、再分享，署名并同样开放即可。</p>' +
        '<p style="margin-top:10px"><b>内容怎么来</b>：参考官方文档和公开教程整理成大白话；每篇标最后核对日期和状态（已整理 / 草稿）。页面和额度会变，发现问题欢迎反馈。</p>' +
        '<p style="margin-top:10px"><b>漏洞与改进</b>：欢迎在反馈区指出错误、补充内容、参与翻译。</p>' +
        '<p class="small muted" style="margin-top:14px">版本 ' + esc(WB.site.version) + " · 更新于 " + esc(WB.site.updated) + "</p>" +
      "</div>" +
      '<div class="box"><h3>更新日志</h3><ul>' +
        '<li>2026-12-17（v0.3.0）：搜索联想、分类找答案、问题直达、工具箱官网直链、DSH 成稿、软件安装/手机基础/电脑没声音等补充。</li>' +
        '<li>2026-12-17（v0.2.0）：补齐全部章节正文；DSH 文章按官方文档更新；新增本地反馈服务与公开反馈墙；建站路线补全。</li>' +
        '<li>2026-12-17（v0.1.0）：第一版上线。首页、基础文章、路线、词典、工具箱目录和反馈页。</li>' +
      "</ul></div>" +
      '<div class="box" style="margin-top:14px"><h3>本地设置</h3><p class="small muted">学习进度和 3 问题测试的答案只存在这个浏览器里，不上传。</p>' +
        '<p style="margin-top:8px"><button class="btn btn-ghost btn-sm" data-action="reset-progress">清除本机学习进度</button></p></div>' +
      '<p class="center small muted"><a href="#/">回到首页</a></p>';
  }

  /* ---------- AI 入门引导 ---------- */
  function guideRouteTitle(id) { var r = routeById(id); return r ? r.title : id; }
  function guideRecommend(a) {
    var routeId = "starter", notes = [], nextId = null;
    var map = { free: "ai", api: "dsh", monthly: "monthly", basics: "starter", dev: "dev", principles: "ai-deep" };
    var target = map[a.goal] || "ai";
    if (a.base === "none") {
      routeId = "starter";
      if (target !== "starter") nextId = target;
      notes.push("你还没怎么用过电脑：先把开机、文件和压缩走通，再进 AI 会更顺。");
      if (nextId) notes.push("基础走完后，下一站去：" + guideRouteTitle(nextId) + "。");
    } else if (a.goal === "monthly" && a.pay === "none") {
      routeId = "dsh";
      notes.push("你现在没有支付条件：月付费需要父母同意并用他们的卡，或选国内支持支付宝/微信的会员。");
      notes.push("也可以先走 API Key 免费额度路线，不花钱先真正用上 AI。");
      nextId = "monthly";
    } else if (a.goal === "monthly" && a.pay === "parent") {
      routeId = "monthly";
      notes.push("让父母和你一起看官网，用他们的卡开月付；先问清价格、自动续费和取消方式。");
    } else if (a.goal === "api" && a.pay === "none") {
      routeId = "dsh";
      notes.push("先用官方 API 的免费额度，不绑卡也能走通；需要更多再考虑月付或充值。");
    } else {
      routeId = target;
    }
    var reasons = {
      starter: "先把电脑基本操作走通，后面每一步都会顺。",
      ai: "先用免费网页版认识 AI、学会提问，再决定要不要接 API 或开月付。",
      dsh: "注册 API Key 并在 DSH 里接上——这是“真正用上 AI”的标准之一。",
      monthly: "开通月付费订阅——这是“真正用上 AI”的另一条路。",
      dev: "想学编程 / 做开发：从 GitHub、命令行、Git 和 Python 开始。",
      "ai-deep": "把 AI 原理从浅到深讲清楚，适合想弄懂“为什么”的人。"
    };
    return { routeId: routeId, reason: reasons[routeId] || "", notes: notes, nextId: nextId };
  }
  function renderGuide() {
    var g = state.guide || {};
    function opt(name, list) {
      return list.map(function (x) {
        return '<label class="quiz-opt"><input type="radio" name="' + name + '" value="' + x[0] + '"' + (g[name] === x[0] ? " checked" : "") + ">" + x[1] + "</label>";
      }).join("");
    }
    var q1 = [["none", "完全没用过，只会开机"], ["some", "会用一点：上网、打字、文件"], ["good", "挺熟：会装软件、折腾过"]];
    var q2 = [["none", "没银行卡 / 父母暂时不同意 / 先不想花钱"], ["parent", "未成年或学生，父母可以帮我绑卡"], ["self", "成年或自己有卡，能自己付款"]];
    var q3 = [["free", "先能用上免费 AI 聊天"], ["api", "真正用上 AI：注册 API Key 并接上（DSH）"], ["monthly", "真正用上 AI：开通月付费订阅"], ["basics", "学电脑基础 / 解决日常问题"], ["dev", "学编程 / 做开发"], ["principles", "搞懂 AI 原理"]];
    var resultHtml = "";
    if (g.routeId) {
      var rec = routeById(g.routeId);
      if (rec) {
        var firstId = rec.steps[0];
        var firstA = firstId ? article(firstId) : null;
        var nextHtml = g.nextId && routeById(g.nextId) ? '<a class="btn btn-ghost" href="#/route/' + g.nextId + '">下一站：' + esc(guideRouteTitle(g.nextId)) + " →</a>" : "";
        var notesHtml = (g.notes || []).map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("");
        resultHtml = '<div class="box" id="guideResult" style="margin-bottom:16px;border-color:var(--brand)">' +
          "<h3>你的推荐路线</h3>" +
          '<p style="font-size:17px;font-weight:800;margin:6px 0">' + icon(rec.icon) + " " + esc(rec.title) + "</p>" +
          "<p>" + esc(g.reason || "") + "</p>" +
          (notesHtml ? "<ul>" + notesHtml + "</ul>" : "") +
          '<div class="ai-actions" style="margin-top:12px">' +
            (firstA ? '<a class="btn btn-primary" href="#/article/' + firstId + '" data-action="open-article" data-route="' + rec.id + '">开始第一步：' + esc(firstA.title) + " →</a>" : "") +
            '<a class="btn btn-ghost" href="#/route/' + rec.id + '">看整条路线</a>' +
            nextHtml +
          "</div></div>";
      }
    }
    app.innerHTML =
      '<div class="page-head"><h1>AI 入门引导</h1><p>不知道从哪开始？按你的情况回答 3 个问题，我给你一条路线和第一步。</p></div>' +
      resultHtml +
      '<div class="card">' +
        '<div class="quiz-q"><p>1. 你的电脑基础？</p><div class="quiz-opts">' + opt("base", q1) + "</div></div>" +
        '<div class="quiz-q"><p>2. 你的支付条件？</p><div class="quiz-opts">' + opt("pay", q2) + "</div></div>" +
        '<div class="quiz-q"><p>3. 你想达到什么？</p><div class="quiz-opts">' + opt("goal", q3) + "</div></div>" +
        '<button class="btn btn-primary btn-big" data-action="guide-submit">生成我的路线</button>' +
      "</div>" +
      '<p class="small muted" style="margin-top:12px">“用上 AI”的两条标准：注册 API Key 并在工具里接上，或开通月付费订阅。两条路都带你走。</p>';
  }

  /* ---------- 实测清单 ---------- */
  function renderTested() {
    var ts = WB.testSummary || {};
    var tasks = WB.testTasks || [];
    var log = state.testlog || {};
    var doneCount = tasks.filter(function (t) { return log[t.id] && log[t.id].done; }).length;
    var tasksHtml = tasks.map(function (t) {
      var st = log[t.id] || {};
      var status = st.status || "文档已核对";
      var a = article(t.article);
      var v = WB.verify && WB.verify[t.article];
      var pits = v && v.pitfalls ? '<ul class="small" style="margin-top:6px;color:var(--muted)">' + v.pitfalls.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "";
      return '<div class="box" style="margin-top:10px">' +
        '<label class="step-check" style="font-size:14px;color:var(--text);padding:0"><input type="checkbox" class="test-check" data-task="' + t.id + '"' + (st.done ? " checked" : "") + "> " + esc(t.title) + "</label>" +
        pits +
        '<div class="row" style="margin-top:10px;align-items:center;gap:8px;flex-wrap:wrap">' +
          '<select class="test-status" data-task="' + t.id + '" style="max-width:180px">' +
            ["文档已核对", "待测", "通过", "有问题"].map(function (s) { return '<option' + (s === status ? " selected" : "") + ">" + s + "</option>"; }).join("") +
          "</select>" +
          (a ? '<a class="btn btn-ghost btn-sm" href="#/article/' + t.article + '">看对应文章 →</a>' : "") +
        "</div>" +
        '<textarea class="test-note" data-task="' + t.id + '" placeholder="你的结果 / 卡在哪 / 版本号 / 截图位置（只存本机）" style="width:100%;margin-top:8px;min-height:56px;border-radius:10px;border:1px solid var(--line);background:var(--panel-2);color:var(--text);padding:10px;font-family:inherit">' + esc(st.note || "") + "</textarea>" +
        "</div>";
    }).join("");

    app.innerHTML =
      '<div class="page-head"><h1>实测清单</h1><p>这些步骤都已按官方文档核对，并列出常见坑。你亲手走通后，可以把状态改成“通过”；不操作也没关系。</p></div>' +
      '<div class="card">' +
        '<div class="section-title" style="font-size:16px">自动化检查（截至 ' + esc(ts.date || "") + "）</div>" +
        '<ul class="small">' +
          "<li>全部 " + Object.keys(WB.articles).length + " 篇文章、" + WB.chapters.length + " 个分类、" + WB.routes.length + " 条路线的页面渲染：通过</li>" +
          "<li>外链检查：" + (ts.urls || 0) + " 个 URL，其中 " + (ts.urlOk || 0) + " 个可达，" + (ts.auth || 0) + " 个需要登录/鉴权</li>" +
          "<li>本地反馈服务与反馈墙：" + esc(ts.server || "") + "</li>" +
        "</ul>" +
        '<p class="small muted" style="margin-top:8px">' + esc(ts.note || "") + "</p>" +
      "</div>" +
      '<div class="section">' +
        '<div class="section-title" style="font-size:16px">我亲手实测的进度 <span class="muted small">' + doneCount + " / " + tasks.length + "</span></div>" +
        tasksHtml +
      "</div>" +
      '<p class="center small muted"><a href="#/">回到首页</a></p>';
  }

  function notFound() {
    return '<div class="page-head"><h1>这个页面不存在</h1><p>可能是链接写错了。</p></div><p><a class="btn btn-primary" href="#/">回到首页</a></p>';
  }

  /* ---------- 弹窗：3 个问题 ---------- */
  function openQuiz() {
    var saved = state.quiz || {};
    var q1 = [["none", "完全没用过，或只会开机关机"], ["some", "会用一点，但很多不会"], ["good", "挺熟的"]];
    var q2 = [["starter", "先把电脑基本操作学会"], ["ai", "先认识免费网页版 AI"], ["dsh", "API Key 注册并接上（DSH）"], ["monthly", "开通月付费订阅"], ["ai-deep", "搞懂 AI 原理（由浅入深）"], ["build", "建站 / 玩 GitHub"], ["dev", "学编程 / 做开发"]];
    var q3 = [["no", "没有"], ["yes", "有"], ["secret", "不想说"]];
    function opts(name, arr) {
      return arr.map(function (x) {
        return '<label class="quiz-opt"><input type="radio" name="' + name + '" value="' + x[0] + '"' + (saved[name] === x[0] ? " checked" : "") + ">" + x[1] + "</label>";
      }).join("");
    }
    modal.innerHTML = '<div class="modal-card">' +
      '<div class="modal-head"><h3>3 个问题，帮你选条路</h3><button class="modal-close" data-action="close-modal">×</button></div>' +
      '<div class="quiz-q"><p>1. 你用过电脑吗？</p><div class="quiz-opts">' + opts("q1", q1) + "</div></div>" +
      '<div class="quiz-q"><p>2. 你最想先干嘛？</p><div class="quiz-opts">' + opts("q2", q2) + "</div></div>" +
      '<div class="quiz-q"><p>3. 你有银行卡吗？</p><div class="quiz-opts">' + opts("q3", q3) + "</div></div>" +
      '<div id="quizResult"></div>' +
      '<div style="margin-top:14px"><button class="btn btn-primary btn-big" data-action="quiz-submit">看结果</button></div>' +
      "</div>";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function submitQuiz() {
    function val(name) {
      var el = modal.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : "";
    }
    var ans = { q1: val("q1"), q2: val("q2"), q3: val("q3") };
    if (!ans.q1 || !ans.q2) { toast("先把前两个问题选一下"); return; }
    state.quiz = ans;
    saveState();
    var rec = "starter";
    if (ans.q1 === "none") rec = "starter";
    else if (ans.q2 && routeById(ans.q2)) rec = ans.q2;
    var r = routeById(rec);
    var html = '<div class="quiz-result"><div style="font-weight:800">推荐路线：' + icon(r.icon) + " " + esc(r.title) + "</div>" +
      "<div class=\"small muted\" style=\"margin:4px 0 8px\">" + esc(r.desc) + "</div>";
    if (ans.q1 === "none" && rec !== "starter") html += '<div class="small">先走“从零开始”会更稳，因为后面都默认你会开机和看文件夹。</div>';
    if (ans.q3 === "no") html += '<div class="small" style="margin-top:4px">没有银行卡不影响：AI 入门路线全部用免费额度，不用绑卡。</div>';
    if (!r.steps.length) html += '<div class="small" style="margin-top:4px">这条路线还在写，可以先看“从零开始”或“用上免费 AI”。</div>';
    html += '<div style="margin-top:10px"><a class="btn btn-primary" href="#/route/' + r.id + '" data-action="close-modal">去这条路线 →</a></div></div>';
    var box = document.getElementById("quizResult");
    if (box) box.innerHTML = html;
  }

  function closeModal() {
    modal.hidden = true;
    modal.innerHTML = "";
    document.body.style.overflow = "";
  }

  function openAiMenu(aid) {
    var a = aid ? article(aid) : null;
    var sites = [
      ["DeepSeek", "https://chat.deepseek.com"],
      ["Kimi", "https://kimi.moonshot.cn"],
      ["通义", "https://tongyi.aliyun.com"],
      ["豆包", "https://www.doubao.com"]
    ];
    modal.innerHTML = '<div class="modal-card">' +
      '<div class="modal-head"><h3>去问 AI</h3><button class="modal-close" data-action="close-modal">×</button></div>' +
      '<p class="small muted">' + (a ? "先复制问题（会带上这篇的标题和你的设备信息），再点开一家 AI 粘贴发送。" : "随便点开一家（不用绑卡，手机号登录即可）：") + "</p>" +
      (a ? '<div class="ai-actions" style="margin-top:10px"><button class="btn btn-primary" data-action="copy-ai" data-article="' + esc(a.id) + '">复制提问模板</button>' +
        '<button class="btn btn-ghost" data-action="copy-open-ai" data-article="' + esc(a.id) + '" data-url="https://chat.deepseek.com">复制并打开 DeepSeek</button></div>' : "") +
      '<div style="display:flex;flex-direction:column;gap:8px;margin:12px 0">' +
        sites.map(function (s) { return '<a class="btn btn-ghost" href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + " ↗</a>"; }).join("") +
      "</div>" +
      '<p class="small muted">别把密码、身份证、API Key 发给 AI。</p>' +
      "</div>";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  /* ---------- AI 提问模板 ---------- */
  function buildAiPrompt(a) {
    return "我是一名完全新手，我用的是 " + detectSystem() + "。\n" +
      "我想完成：《" + a.title + "》里的事。\n" +
      "我现在看到的问题是：\n[把报错或屏幕上的文字原样贴在这里，或者发截图]\n" +
      "我已经试过：\n[写你刚才点过什么]\n" +
      "请一步一步教我，每一步告诉我应该看到什么；如果我看不到你说的按钮，也请告诉我该点哪里。";
  }
  function buildGenericPrompt(q) {
    return "我是一名完全新手，我用的是 " + detectSystem() + "。\n" +
      "我遇到的问题：" + (q || "请帮我看看下面这个问题") + "\n" +
      "屏幕上显示：\n[把报错或屏幕上的文字原样贴在这里，或者发截图]\n" +
      "我已经试过：\n[写你刚才点过什么]\n" +
      "请一步一步教我，每一步告诉我应该看到什么；如果我看不到你说的按钮，也请告诉我该点哪里。";
  }

  /* ---------- 事件 ---------- */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var action = el.dataset.action;

    if (action === "open-article") {
      if (el.dataset.route) { state.lastRoute = el.dataset.route; saveState(); }
      return;
    }
    if (action === "scroll-goals") {
      e.preventDefault();
      var g = document.getElementById("goals");
      if (g) g.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (action === "guide-submit") {
      e.preventDefault();
      function gval(name) {
        var el = document.querySelector('input[name="' + name + '"]:checked');
        return el ? el.value : "";
      }
      var ans = { base: gval("base"), pay: gval("pay"), goal: gval("goal") };
      if (!ans.base || !ans.pay || !ans.goal) { toast("三个问题都选一下"); return; }
      var rec = guideRecommend(ans);
      state.guide = { base: ans.base, pay: ans.pay, goal: ans.goal, routeId: rec.routeId, reason: rec.reason, notes: rec.notes, nextId: rec.nextId };
      saveState();
      renderGuide();
      var gr = document.getElementById("guideResult");
      if (gr && gr.scrollIntoView) gr.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (action === "open-quiz") { e.preventDefault(); openQuiz(); return; }
    if (action === "close-modal") { e.preventDefault(); closeModal(); return; }
    if (action === "quiz-submit") { e.preventDefault(); submitQuiz(); return; }
    if (action === "copy-template") {
      var a1 = article(el.dataset.article);
      var st = a1 && a1.steps ? a1.steps[+el.dataset.step] : null;
      if (st && st.template) copyText(st.template);
      return;
    }
    if (action === "copy-ai") {
      var a2 = article(el.dataset.article);
      if (a2) copyText(buildAiPrompt(a2));
      return;
    }
    if (action === "copy-link") { e.preventDefault(); copyText(location.href); return; }
    if (action === "reset-progress") {
      e.preventDefault();
      if (typeof confirm === "function" && confirm("确定清除这台电脑上的学习进度和测验答案吗？")) {
        state = Object.assign({}, DEFAULT_STATE, { mode: state.mode, theme: state.theme });
        saveState();
        toast("已清除本机进度");
        render();
      }
      return;
    }
    if (action === "open-ai-menu") { e.preventDefault(); openAiMenu(el.dataset.article); return; }
    if (action === "copy-open-ai") {
      var a3 = article(el.dataset.article);
      if (a3) copyText(buildAiPrompt(a3));
      window.open(el.dataset.url || "https://chat.deepseek.com", "_blank", "noopener");
      return;
    }
    if (action === "copy-ai-query") { e.preventDefault(); copyText(buildGenericPrompt(el.dataset.query || "")); return; }
    if (action === "next-article") { e.preventDefault(); nextArticle(el.dataset.article); return; }
    if (action === "copy-feedback") {
      var ta = document.getElementById("fbText");
      if (ta) copyText(ta.value);
      return;
    }
  });

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (form.matches('[data-action="search-submit"]')) {
      e.preventDefault();
      var input = form.querySelector("input");
      var q = input ? (input.value || "").trim() : "";
      if (q) location.hash = "#/search?q=" + encodeURIComponent(q);
      return;
    }
    if (form.matches('[data-action="feedback-submit"]')) {
      e.preventDefault();
      handleFeedback(form);
      return;
    }
  });

  document.addEventListener("change", function (e) {
    var tc = e.target.closest(".test-check");
    if (tc) {
      state.testlog = state.testlog || {};
      var tid = tc.dataset.task;
      state.testlog[tid] = state.testlog[tid] || {};
      state.testlog[tid].done = tc.checked;
      saveState();
      return;
    }
    var tst = e.target.closest(".test-status");
    if (tst) {
      state.testlog = state.testlog || {};
      var tid2 = tst.dataset.task;
      state.testlog[tid2] = state.testlog[tid2] || {};
      state.testlog[tid2].status = tst.value;
      saveState();
      return;
    }
    var cb = e.target.closest(".step-checkbox");
    if (!cb) return;
    var aid = cb.dataset.article;
    var idx = +cb.dataset.step;
    var a = article(aid);
    if (!a) return;
    var arr = state.steps[aid] || [];
    arr[idx] = cb.checked;
    state.steps[aid] = arr;
    var all = (a.steps || []).every(function (_, i) { return arr[i]; });
    if (all) state.done[aid] = true;
    saveState();
    var card = cb.closest(".step-card");
    if (card) card.classList.toggle("done", cb.checked);
    var num = card ? card.querySelector(".step-num") : null;
    if (num) num.textContent = cb.checked ? "✓" : (idx + 1);
    refreshArticleProgress(aid);
    if (cb.checked && all) toast("这一篇完成！");
  });

  document.addEventListener("input", function (e) {
    if (e.target.classList && e.target.classList.contains("test-note")) {
      state.testlog = state.testlog || {};
      var ntid = e.target.dataset.task;
      state.testlog[ntid] = state.testlog[ntid] || {};
      state.testlog[ntid].note = e.target.value;
      saveState();
      return;
    }
    if (e.target.id === "homeSearch") {
      var qh = (e.target.value || "").trim();
      var box = document.getElementById("homeSuggest");
      if (!box) return;
      if (!qh) { box.innerHTML = ""; box.style.display = "none"; return; }
      var res = searchArticles(qh).slice(0, 6);
      box.style.display = "block";
      if (!res.length) {
        box.innerHTML = '<div class="suggest-empty">没找到。按回车看搜索页，或者用“我卡住了”去问 AI。</div>';
        return;
      }
      box.innerHTML = res.map(function (a) {
        return '<a class="suggest-item" href="#/article/' + a.id + '"><span>' + esc(a.title) + "</span><small>" + esc(a.summary || "") + "</small></a>";
      }).join("");
      return;
    }
    if (e.target.id === "searchInput") {
      var sbox = document.getElementById("searchResults");
      if (sbox) sbox.innerHTML = searchResultHtml(e.target.value || "");
      return;
    }
    if (e.target.id === "toolsSearch") {
      var tq = (e.target.value || "").trim().toLowerCase();
      document.querySelectorAll(".tool-item").forEach(function (it) {
        var ok = !tq || (it.dataset.search || "").indexOf(tq) >= 0;
        it.style.display = ok ? "" : "none";
      });
      document.querySelectorAll(".tool-group").forEach(function (g) {
        var any = false;
        g.querySelectorAll(".tool-item").forEach(function (it) { if (it.style.display !== "none") any = true; });
        g.style.display = any ? "" : "none";
      });
      return;
    }
    if (e.target.id !== "glossSearch") return;
    var q = (e.target.value || "").trim().toLowerCase();
    var items = document.querySelectorAll(".glossary-item");
    var shown = 0;
    items.forEach(function (it) {
      var ok = !q || (it.dataset.term || "").indexOf(q) >= 0;
      it.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    var empty = document.getElementById("glossEmpty");
    if (empty) empty.hidden = shown > 0;
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  document.getElementById("modeToggle").addEventListener("click", function () {
    state.mode = state.mode === "simple" ? "full" : "simple";
    saveState();
    renderHeader();
    render();
  });
  document.getElementById("themeToggle").addEventListener("click", function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    renderHeader();
  });

  /* ---------- 路由 ---------- */
  function parseHash() {
    var h = location.hash || "#/";
    if (h.indexOf("#/") !== 0) h = "#/" + h.replace(/^#/, "");
    var qIdx = h.indexOf("?");
    var path = qIdx >= 0 ? h.slice(2, qIdx) : h.slice(2);
    var query = "";
    if (qIdx >= 0) {
      var params = new URLSearchParams(h.slice(qIdx + 1));
      query = params.get("q") || "";
    }
    return { path: path.replace(/^\/+/, "").replace(/\/+$/, ""), query: query };
  }

  function setPageTitle(page, segs, query) {
    var t = "零基础手册 · 从零开始，一步一步";
    if (page === "article") { var a = article(segs[1]); if (a) t = a.title + " · 零基础手册"; }
    else if (page === "route") { var r = routeById(segs[1]); if (r) t = r.title + " · 零基础手册"; }
    else if (page === "chapter") { var c = WB.chapters.find(function (x) { return x.id === segs[1]; }); if (c) t = c.title + " · 零基础手册"; }
    else if (page === "catalog") t = "分类找答案 · 零基础手册";
    else if (page === "tools") t = "工具箱 · 零基础手册";
    else if (page === "glossary") t = "词典 · 零基础手册";
    else if (page === "stuck") t = "我卡住了 · 零基础手册";
    else if (page === "search") t = (query ? "搜索：" + query : "搜索") + " · 零基础手册";
    else if (page === "guide") t = "AI 入门引导 · 零基础手册";
    else if (page === "tested") t = "实测清单 · 零基础手册";
    else if (page === "feedback") t = "反馈 · 零基础手册";
    else if (page === "about") t = "关于 · 零基础手册";
    document.title = t;
  }

  function render() {
    var parsed = parseHash();
    var segs = parsed.path ? parsed.path.split("/") : [];
    var page = segs[0] || "home";

    renderHeader();
    if (page === "home") renderHome();
    else if (page === "route") renderRoute(segs[1]);
    else if (page === "article") renderArticle(segs[1]);
    else if (page === "catalog") renderCatalog();
    else if (page === "chapter") renderChapter(segs[1]);
    else if (page === "tools") renderTools();
    else if (page === "glossary") renderGlossary();
    else if (page === "stuck") renderStuck();
    else if (page === "search") renderSearch(parsed.query);
    else if (page === "guide") renderGuide();
    else if (page === "tested") renderTested();
    else if (page === "feedback") renderFeedback(parsed.query);
    else if (page === "about") renderAbout();
    else app.innerHTML = notFound();

    setPageTitle(page, segs, parsed.query);
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);

  applyTheme();
  render();
})();
