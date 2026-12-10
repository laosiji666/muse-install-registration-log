# Muse 安装与注册日志

<p align="center">简体中文 | <a href="README.md">English</a></p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-green" alt="license: MIT">
  <img src="https://img.shields.io/badge/dependencies-zero-blue" alt="dependencies: zero">
  <img src="https://img.shields.io/badge/build%20step-none-lightgrey" alt="build step: none">
  <img src="https://img.shields.io/badge/status-stable-brightgreen" alt="status: stable">
</p>

> **Muse 空间模板。**把这个仓库交给 Muse，它就能帮你建成一个托管的日志空间——自动保存、每天同步，不用你跑服务器。不想用空间？一条命令，自己把页面跑起来。

## 预览

<p align="center">
  <img src="docs/screenshot-overview.jpg" width="300" alt="空间总览——页头、同步状态和统计">
  <img src="docs/screenshot-projects.jpg" width="300" alt="项目卡片">
</p>

## 这是什么

每天装工具、注册网站，过一周就忘了：那个仓库是干嘛的、本机到底能不能跑、注册用的是哪个邮箱。

这个小本子就是用来一眼回答这些问题的。它记两件事：

- **装过的 Git 项目**——它是干什么的、你拿它来做什么、怎么用、本机能不能用、免不免费、装在哪里。
- **注册过的网站**——网站、账号、日期、状态。密码不记，只记密码放哪儿（比如“已存保管库”）。

## 用 Muse 建成空间（推荐）

这个仓库是给 Muse 用的空间模板，不用你自己跑任何东西：

1. 把仓库链接粘贴到 Muse 对话里：
   `https://github.com/laosiji666/install-registration-log`
2. 让 Muse 按这个仓库建一个日志空间——它会把页面、保存状态、每天 23:03 自动同步和“同步今天”按钮都配好。
3. 让 Muse 把这条记成固定规则：以后凡是经它装的项目、注册的网站，装完立刻写进这个空间，不用等每天同步。这样你就不用每次都提醒它，日志自己就能跟上。
4. 之后凡是经 Muse 装的项目、注册的网站，都会立刻进空间，这就是实时同步；23:03 那次是兜底，负责你在外面自己装的、没经过它的。

## 自己跑起来

不用构建、不用依赖、不用注册账号。一条命令：

```bash
curl -fsSL https://raw.githubusercontent.com/laosiji666/install-registration-log/main/install.sh | bash
```

然后打开它打印出来的地址（一般是 `http://localhost:8080/`）。

这个脚本会把应用放到 `~/.local/share/install-registration-log`，用你机器上有的 `python3`、`node` 或 `bun` 把它跑起来，再把地址打印出来。重复跑也没事：有更新就更新，没跑服务才启动。

```bash
# 选项
INSTALL_DIR=~/my-log PORT=9000 bash install.sh   # 自定义位置 / 端口
```

也可以自己跑 `src/` 文件夹：

```bash
python3 -m http.server 8080 --directory src
# 或者：npx --yes serve src
```

然后打开 `http://localhost:8080/`。也可以直接在浏览器里打开 `src/index.html`，`file://` 也能用。

## 怎么用

1. **装好一个项目**后，点 **记一个项目**，填上它是干什么的、怎么用、本机能不能用、免不免费。
2. **注册完一个网站**后，点 **记一次注册**，记下网站和账号。密码只写存放位置（比如“已存保管库”），永远不要写密码本身。
3. **以后找东西**，用搜索框和筛选。想备份或者分享，就导出 JSON 或 Markdown。

数据只存在你浏览器的 `localStorage` 里，不会上传到任何地方。

## 功能

- **按日期分组**——新的在前，项目和注册放一起。
- **搜索和筛选**——按名字、用途、用法、备注搜；按全部 / 只看项目 / 只看注册 / 本机能用 / 受限或用不了筛选。
- **新增 / 编辑 / 删除**——页面里都能改。
- **导出**——一键把整本日志导出成 JSON 或 Markdown。
- **同步状态**——页头显示每天 23:03 自动同步和上次同步时间，还有“立即同步”按钮。
- **中英双语**——中文、英文一键切换，所有看得见的文字都有翻译。
- **手机电脑都好看**——响应式布局，手机和桌面端都没有布局问题。

## 数据与隐私

- **绝不存密码、API Key、Token。**注册记录只记凭证存放在哪里，永远不记凭证本身。
- **不需要环境变量。**`.env.example` 只是个注明了“不需要”的占位文件。
- **没有追踪、没有账号、没有服务器。**就是一个静态页面。清掉浏览器数据日志就没了，想留就先导出。

## 目录结构

```
install-registration-log/
├── install.sh          # 一键安装脚本（下载 + 启动服务）
├── README.md           # 英文版
├── README.zh-CN.md     # 中文版（本文件）
├── LICENSE             # MIT
├── .gitignore
├── .env.example        # 占位文件 — 不需要任何环境变量
├── docs/
│   ├── screenshot-overview.jpg   # 空间总览（页头、同步、统计）
│   └── screenshot-projects.jpg   # 项目卡片
└── src/
    ├── index.html      # 页面结构
    ├── styles.css      # 响应式样式（手机优先，支持深色模式）
    ├── app.js          # 状态、渲染、增删改、搜索、导出、同步
    ├── i18n.js         # 中英文字典
    └── seed.js         # 首次打开时显示的通用示例
```

## 开源协议

MIT，见 [LICENSE](LICENSE)。
