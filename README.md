# Muse Install & Registration Log

<p align="center"><a href="README.zh-CN.md">简体中文</a> | English</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-green" alt="license: MIT">
  <img src="https://img.shields.io/badge/dependencies-zero-blue" alt="dependencies: zero">
  <img src="https://img.shields.io/badge/build%20step-none-lightgrey" alt="build step: none">
  <img src="https://img.shields.io/badge/status-stable-brightgreen" alt="status: stable">
</p>

> **A Muse Space template.** Give this repo to Muse and it builds you a hosted log — saved, synced daily, no server to run. Prefer to run it yourself? One command and the page is up on your machine.

## Screenshots

<p align="center">
  <img src="docs/screenshot-overview.jpg" width="300" alt="Space overview — header, sync status and stats">
  <img src="docs/screenshot-projects.jpg" width="300" alt="Project entries">
</p>

## What it is

You install tools and sign up for services every day. A week later you can't remember what that repo does, whether it runs on your machine, or which email you used to register.

This is a small log that answers those questions at a glance. It tracks two things:

- **Git projects you install** — what each one does, what you use it for, how to run it, whether it works on this machine, whether it's free, and where it lives.
- **Websites you register** — the site, the account, the date, and the status. Passwords are never stored; only where the credential lives (for example, "stored in vault").

## Use it with Muse (recommended)

This repo is a template for a Muse Space. You don't run anything yourself:

1. Paste this repo link into your Muse chat:
   `https://github.com/laosiji666/install-registration-log`
2. Ask Muse to build the log as a space — it sets up the page, the saved state, a daily auto-sync at 23:03, and a manual "Sync today" button.
3. Ask Muse to make this a standing rule: whenever it installs a Git project or registers a website for you, it records it in this space immediately — don't wait for the daily sync. That is what keeps the log current without you having to ask each time.
4. After that, whenever you install a project or register a site through Muse, it goes into the space right away. That is the real-time sync; the 23:03 run is the safety net for anything you did outside the chat.

## Run it yourself

No build step, no dependencies, no account. One command:

```bash
curl -fsSL https://raw.githubusercontent.com/laosiji666/install-registration-log/main/install.sh | bash
```

Then open the URL it prints (usually `http://localhost:8080/`).

The script downloads the app into `~/.local/share/install-registration-log`, serves it with `python3`, `node`, or `bun` (whichever you have), and prints the address. Re-running it is safe — it updates the copy and only starts a server if one is not already running.

```bash
# Options
INSTALL_DIR=~/my-log PORT=9000 bash install.sh   # custom location / port
```

Or serve the `src/` folder yourself:

```bash
python3 -m http.server 8080 --directory src
# or: npx --yes serve src
```

Then open `http://localhost:8080/`. You can also open `src/index.html` directly in a browser — it works from `file://` too.

## How to use it

1. **After you install something**, click **Add project** and fill in what it does, how to use it, whether it works on this machine, and whether it is free.
2. **After you sign up somewhere**, click **Add registration** and record the site and the account. Put only the credential's *location* (e.g. "stored in vault") — never the password itself.
3. **Later**, use the search box and the filter chips to find things. Export JSON or Markdown whenever you want a backup or a copy to share.

Your data lives only in your browser's `localStorage`. Nothing is uploaded anywhere.

## Features

- **Date-grouped log** — newest first, projects and registrations side by side.
- **Search & filters** — search by name, purpose, usage, or notes; filter by all / projects only / registrations only / works on this machine / limited or unusable.
- **Add / edit / delete** — everything is editable in the page.
- **Export** — download the whole log as JSON or Markdown.
- **Sync status** — the header shows the daily auto-sync schedule (23:03) and the last sync time, with a "Sync now" button.
- **Bilingual UI** — Chinese and English, with a one-tap toggle. Every visible string is translated.
- **Responsive** — looks right on a phone and on a desktop.

## Data & privacy

- **No passwords, API keys, or tokens — ever.** Registration records store only where a credential lives, never the credential itself.
- **No environment variables.** The app needs none. `.env.example` exists only as a documented placeholder.
- **No tracking, no account, no server.** It is a static page. Delete your browser data and the log is gone; export first if you want to keep it.

## Project structure

```
install-registration-log/
├── install.sh          # one-script installer (clone/download + serve)
├── README.md           # this file (English)
├── README.zh-CN.md     # Chinese version
├── LICENSE             # MIT
├── .gitignore
├── .env.example        # placeholder only — no variables are required
├── docs/
│   ├── screenshot-overview.jpg   # space overview (header, sync, stats)
│   └── screenshot-projects.jpg   # project entries
└── src/
    ├── index.html      # page shell
    ├── styles.css      # responsive styles (mobile-first, dark mode aware)
    ├── app.js          # state, rendering, CRUD, search, export, sync
    ├── i18n.js         # Chinese + English strings
    └── seed.js         # generic example entries shown on first run
```

## License

MIT — see [LICENSE](LICENSE).
