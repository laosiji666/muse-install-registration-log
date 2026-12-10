# Install & Registration Log · 安装与注册日志

A daily log for the Git projects you install and the websites you register — with what each project does, how to use it, whether it works on this machine, and whether it is free. One page, no server, no build step, no account.

每天装了什么 Git 项目、注册了什么网站，都记在这里：项目是干什么的、怎么用、本机能不能用、免不免费，一页写清。不用服务器，不用构建，不用注册账号。

---

## English

### What it is

Every day you install tools and sign up for services. A week later you cannot remember what that repo does, whether it actually runs on your machine, or which email you used to register. This is a small log that answers those questions at a glance:

- **Git project log** — grouped by date, newest first. Each entry records the project name, what it does, what you use it for, how to use it, whether it works on this machine (works / works with limits / doesn't work / unverified, with the reason), whether it is free (free / free tier / paid, with a note), and where it is installed.
- **Website registration log** — grouped by date. Each entry records the site, the account identifier, the date, and the status. It never stores a password, API key, or token — only a label for where the credential lives (for example, "stored in vault").
- **Search & filters** — search by name, purpose, usage, or notes; filter by all / projects only / registrations only / works on this machine / limited or unusable.
- **Add / edit / delete** — everything is editable in the page.
- **Export** — download the whole log as JSON or Markdown.
- **Sync status** — the header shows the daily auto-sync schedule (23:03) and the last sync time, with a "Sync now" button.
- **Bilingual UI** — Chinese and English, with a one-tap toggle. Every visible string is translated.
- **Responsive** — looks right on a phone and on a desktop. No layout breakage on either.

### Quick start — one script

```bash
curl -fsSL https://raw.githubusercontent.com/laosiji666/install-registration-log/main/install.sh | bash
```

Then open the URL it prints (usually `http://localhost:8080/`).

The script downloads the app into `~/.local/share/install-registration-log`, serves it with `python3`, `node`, or `bun` (whichever you have), and prints the address. Re-running it is safe — it updates the copy and only starts a server if one is not already running.

```bash
# Options
INSTALL_DIR=~/my-log PORT=9000 bash install.sh   # custom location / port
```

### Run it manually

No build step, no dependencies. Just serve the `src/` folder with anything that serves static files:

```bash
# Python
python3 -m http.server 8080 --directory src

# Node
npx --yes serve src

# Bun
bun --bun ./src   # or any static server you like
```

Then open `http://localhost:8080/`. Or just open `src/index.html` directly in a browser — it works from `file://` too.

### How to use

1. Click **Add project** after you install something, and fill in what it does, how to use it, whether it works on this machine, and whether it is free.
2. Click **Add registration** after you sign up somewhere, and record the site and the account. Put only the credential's *location* (e.g. "stored in vault") — never the password itself.
3. Use the search box and the filter chips to find things later.
4. Export JSON or Markdown whenever you want a backup or a copy to share.

Your data lives only in your browser's `localStorage`. Nothing is uploaded anywhere.

### Data & privacy

- **No passwords, API keys, or tokens — ever.** Registration records store only where a credential lives, never the credential itself.
- **No environment variables.** The app needs none. `.env.example` exists only as a documented placeholder.
- **No tracking, no account, no server.** It is a static page. Delete your browser data and the log is gone; export first if you want to keep it.

### Project structure

```
install-registration-log/
├── install.sh          # one-script installer (clone/download + serve)
├── README.md           # this file (English + Chinese)
├── LICENSE             # MIT
├── .gitignore
├── .env.example        # placeholder only — no variables are required
└── src/
    ├── index.html      # page shell
    ├── styles.css      # responsive styles (mobile-first, dark mode aware)
    ├── app.js          # state, rendering, CRUD, search, export, sync
    ├── i18n.js         # Chinese + English strings
    └── seed.js         # generic example entries shown on first run
```

### For Muse — build this as a space

If you use Muse, you can hand this repo to your Muse and have it build the log as a hosted space (saved state, daily auto-sync, and a manual "Sync today" button) instead of running the static page:

1. Paste the repo link into your Muse chat:
   `https://github.com/laosiji666/install-registration-log`
2. Send a message like this:

> Build me a space from this repo: a daily "Install & Registration Log". Two sections — Git projects installed each day (what it does, purpose, how to use it, whether it works on this machine, whether it is free) and websites registered each day (site, account, status). Never store passwords, API keys, or tokens — only where the credential lives. Bilingual (Chinese + English), polished on mobile and desktop, with search, filters, add / edit / delete, JSON and Markdown export, and a header that shows the daily 23:03 auto-sync and the last sync time.

Muse will build the space, seed it with the generic examples, and set up the daily sync. After that, whenever you install a project or register a site through Muse, ask it to record it in the space right away — that is the real-time auto-sync; the 23:03 run is the safety net for anything you did outside the chat.

---

## 中文

### 这是什么

每天装工具、注册网站，过一周就忘了：那个仓库是干嘛的、本机到底能不能跑、注册用的是哪个邮箱。这个小本子就是用来一眼回答这些问题的：

- **Git 项目日志** — 按日期分组，新的在前。每条记：项目名、它是干什么的、你拿它来做什么、怎么用、本机能不能用（能用 / 能用但受限 / 用不了 / 未验证，并写原因）、免不免费（免费 / 免费版 / 付费，并写说明）、装在哪里。
- **网站注册日志** — 按日期分组。每条记：网站、账号、日期、状态。绝不存密码、API Key、Token，只记凭证存放在哪里（比如“已存保管库”）。
- **搜索和筛选** — 按名字、用途、用法、备注搜；按全部 / 只看项目 / 只看注册 / 本机能用 / 受限或用不了筛选。
- **新增 / 编辑 / 删除** — 页面里都能改。
- **导出** — 一键把整本日志导出成 JSON 或 Markdown。
- **同步状态** — 页头显示每天 23:03 自动同步和上次同步时间，还有“立即同步”按钮。
- **中英双语** — 中文、英文一键切换，所有看得见的文字都有翻译。
- **手机电脑都好看** — 响应式布局，手机和桌面端都没有布局问题。

### 快速开始 — 一个脚本

```bash
curl -fsSL https://raw.githubusercontent.com/laosiji666/install-registration-log/main/install.sh | bash
```

然后打开它打印出来的地址（一般是 `http://localhost:8080/`）。

这个脚本会把应用放到 `~/.local/share/install-registration-log`，用你机器上有的 `python3`、`node` 或 `bun` 把它跑起来，再把地址打印出来。重复跑也没事：有更新就更新，没跑服务才启动。

```bash
# 选项
INSTALL_DIR=~/my-log PORT=9000 bash install.sh   # 自定义位置 / 端口
```

### 手动运行

不用构建、不用依赖。拿任何能托管静态文件的东西跑起 `src/` 文件夹就行：

```bash
# Python
python3 -m http.server 8080 --directory src

# Node
npx --yes serve src
```

然后打开 `http://localhost:8080/`。也可以直接在浏览器里打开 `src/index.html`，`file://` 也能用。

### 怎么用

1. 装好一个项目后点 **记一个项目**，填上它是干什么的、怎么用、本机能不能用、免不免费。
2. 注册完一个网站点 **记一次注册**，记下网站和账号。密码只写存放位置（比如“已存保管库”），永远不要写密码本身。
3. 以后用搜索框和筛选找东西。
4. 想备份或者分享，就导出 JSON 或 Markdown。

数据只存在你浏览器的 `localStorage` 里，不会上传到任何地方。

### 数据与隐私

- **绝不存密码、API Key、Token。** 注册记录只记凭证存放在哪里，永远不记凭证本身。
- **不需要环境变量。** `.env.example` 只是个注明了“不需要”的占位文件。
- **没有追踪、没有账号、没有服务器。** 就是一个静态页面。清掉浏览器数据日志就没了，想留就先导出。

### 目录结构

```
install-registration-log/
├── install.sh          # 一键安装脚本（下载 + 启动服务）
├── README.md           # 本文件（中英双语）
├── LICENSE             # MIT
├── .gitignore
├── .env.example        # 占位文件 — 不需要任何环境变量
└── src/
    ├── index.html      # 页面结构
    ├── styles.css      # 响应式样式（手机优先，支持深色模式）
    ├── app.js          # 状态、渲染、增删改、搜索、导出、同步
    ├── i18n.js         # 中英文字典
    └── seed.js         # 首次打开时显示的通用示例
```

### 给 Muse 用 — 建成一个空间

如果你用 Muse，可以把这个仓库链接丢给你的 Muse，让它把这本日志建成一个托管空间（带保存状态、每天自动同步，还有“同步今天”按钮），不用自己跑静态页面：

1. 把仓库链接粘贴到 Muse 对话里：
   `https://github.com/laosiji666/install-registration-log`
2. 发一句话，比如：

> 按这个仓库给我建一个空间：每天的“安装与注册日志”。分两块——每天装的 Git 项目（作用、用途、用法、本机能不能用、是否免费）和每天注册的网站（网站、账号、状态）。密码、API Key、Token 一律不存，只记凭证存放在哪里。中英双语，手机和电脑都要精美，带搜索、筛选、新增 / 编辑 / 删除、JSON 和 Markdown 导出，页头显示每天 23:03 自动同步和上次同步时间。

Muse 会把空间建好，用通用示例打底，并配好每天同步。之后凡是经 Muse 装的项目、注册的网站，让它装完立刻写进空间里——这就是真正的实时自动同步；23:03 那次是兜底，负责你在外面自己装的、没经过它的。

---

## License / 开源协议

MIT — see [LICENSE](LICENSE). / MIT，见 [LICENSE](LICENSE)。
