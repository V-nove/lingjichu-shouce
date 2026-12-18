# 零基础手册

零基础电脑教程，以及真正用上 AI 的两条路：注册 API Key 并接进工具，或开通月付费订阅。

## 怎么打开

- **最简单**：双击 `index.html`（纯静态，直接可用）
- **带反馈服务（推荐本地预览）**：双击 `启动网站.cmd`，或运行：

```powershell
python server.py --port 8000
# 浏览器打开 http://127.0.0.1:8000/
```

`server.py` 会同时提供网站和 `/api/feedback` 反馈接口（数据存在 `data/feedback.json`）。

## 现在有什么

- 20 章、67 篇成稿内容（每篇含：适合谁 / 目标 / 步骤 / 你现在应该看到 / 卡住了 / 小测）
- 4 条路线：纯新手从零开始、先用上免费 AI、DSH 与 API Key、建站与 GitHub
- 首页：大按钮、搜索、目标卡片、3 个问题选路线、继续上次
- 小白模式 / 完整模式；深浅色；手机适配
- 教程内进度：每一步勾选、文章完成状态、自动保存在浏览器 localStorage
- 每篇底部“复制提问模板去问 AI”和国内免费 AI 入口
- 全部目录、工具箱、词典、我卡住了
- 反馈页：提交到本地 /api/feedback 并显示在公开反馈墙；直接打开文件时退化为生成可复制文本
- 首页每篇头部带“最后核对日期”和“已整理 / 草稿”标记

## 内容结构

```
dianzi-wenmang/
  index.html
  css/style.css
  js/data.js            # 基础数据：站点、路线、章节、原始文章、词典、症状、工具
  js/articles-part1.js  # ch2 - ch7 内容
  js/articles-part2.js  # ch8 - ch12 内容（含 DSH 成稿）
  js/articles-part3.js  # ch14 - ch18 内容
  js/patches.js         # 目录文章归属、路线步骤、版本、反馈接口地址
  js/app.js             # 路由、渲染、搜索、进度、弹窗、反馈
  server.py             # 本地静态服务 + 反馈 API
  启动网站.cmd
  data/feedback.json    # 运行时生成，反馈数据
  tests/                # 校验与渲染测试脚本
  README.md
  LICENSE.md
```

## 怎么加内容

1. 在 `js/data.js` 的 `articles` 里加对象（或写到 `js/articles-part*.js` 里用 `A(id, {...})`）
2. 在 `js/patches.js` 的 `lists` 里把文章加到对应章节
3. 要进主线就改 `routes[].steps`
4. 新文章字段参考已有文章：`chapter / title / summary / time / status / intro / result / keywords / steps[] / stuck[] / quiz`
5. `steps[].body` 支持 HTML；`see` 是“你现在应该看到”；`template` 是提问模板

## 反馈与贡献

- 站内反馈当前写入 `data/feedback.json`，反馈墙只显示类型、页面、内容、时间、状态，不显示联系方式
- 正式上线后把 `js/patches.js` 的 `WB.site.feedback.endpoint` 换成真实接口；GitHub Issue 与邮箱地址可加在 `WB.site.feedback` 里
- 开源许可：内容 CC BY-SA 4.0（可自由复制、修改、分享，署名并同样开放）

## 测试

在站目录运行：

```powershell
node tests/_check.js        # 数据引用校验
node tests/_domtest.js      # 全部页面渲染测试（DOM 桩）
python tests/_servertest.py # 本地服务与反馈接口测试
```

## 部署

纯静态可部署到 GitHub Pages / Cloudflare Pages。反馈接口需要把 `server.py` 的 API 逻辑迁到对应平台函数，或接入第三方表单服务；静态托管下反馈页自动退化为“生成可复制文本”。
