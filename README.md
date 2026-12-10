# Install & Registration Log

<p align="center"><a href="README.zh-CN.md">简体中文</a> | English</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-green" alt="license: MIT">
  <img src="https://img.shields.io/badge/dependencies-zero-blue" alt="dependencies: zero">
  <img src="https://img.shields.io/badge/build%20step-none-lightgrey" alt="build step: none">
  <img src="https://img.shields.io/badge/status-stable-brightgreen" alt="status: stable">
</p>

> **A Muse Space template.** Hand this repo to your Muse and it builds the log as a hosted space — saved state, daily auto-sync, and a manual "Sync today" button. Or run the static page yourself with one script.

A daily log for the Git projects you install and the websites you register — what each project does, how to use it, whether it works on this machine, and whether it is free. One page, no server, no build step, no account.

## Quick start — one script

```bash
curl -fsSL https://raw.githubusercontent.com/laosiji666/install-registration-log/main/install.sh | bash
```

Then open the URL it prints (usually `http://localhost:8080/`).

The script downloads the app into `~/.local/share/install-registration-log`, serves it with `python3`, `node`, or `bun` (whichever you have), and prints the address. Re-running it is safe — it updates the copy and only starts a server if one is not already running.

```bash
# Options
INSTALL_DIR=~/my-log PORT=9000 bash install.sh   # custom location / port
```

## Run it manually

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

## What it is

Every day you install tools and sign up for services. A week later you cannot remember what that repo does, whether it actually runs on your machine, or which email you used to register. This is a small log that answers those questions at a glance:

- **Git project log** — grouped by date, newest first. Each entry records the project name, what it does, what you use it for, how to use it, whether it works on this machine (works / works with limits / doesn't work / unverified, with the reason), whether it is free (free / free tier / paid, with a note), and where it is installed.
- **Website registration log** — grouped by date. Each entry records the site, the account identifier, the date, and the status. It never stores a password, API key, or token — only a label for where the credential lives (for example, "stored in vault").
- **Search & filters** — search by name, purpose, usage, or notes; filter by all / projects only / registrations only / works on this machine / limited or unusable.
- **Add / edit / delete** — everything is editable in the page.
- **Export** — download the whole log as JSON or Markdown.
- **Sync status** — the header shows the daily auto-sync schedule (23:03) and the last sync time, with a "Sync now" button.
- **Bilingual UI** — Chinese and English, with a one-tap toggle. Every visible string is translated.
- **Responsive** — looks right on a phone and on a desktop. No layout breakage on either.

## How to use

1. Click **Add project** after you install something, and fill in what it does, how to use it, whether it works on this machine, and whether it is free.
2. Click **Add registration** after you sign up somewhere, and record the site and the account. Put only the credential's *location* (e.g. "stored in vault") — never the password itself.
3. Use the search box and the filter chips to find things later.
4. Export JSON or Markdown whenever you want a backup or a copy to share.

Your data lives only in your browser's `localStorage`. Nothing is uploaded anywhere.

## For Muse — build this as a space

If you use Muse, you can hand this repo to your Muse and have it build the log as a hosted space (saved state, daily auto-sync, and a manual "Sync today" button) instead of running the static page:

1. Paste the repo link into your Muse chat:
   `https://github.com/laosiji666/install-registration-log`
2. Send a message like this:

> Build me a space from this repo: a daily "Install & Registration Log". Two sections — Git projects installed each day (what it does, purpose, how to use it, whether it works on this machine, whether it is free) and websites registered each day (site, account, status). Never store passwords, API keys, or tokens — only where the credential lives. Bilingual (Chinese + English), polished on mobile and desktop, with search, filters, add / edit / delete, JSON and Markdown export, and a header that shows the daily 23:03 auto-sync and the last sync time.

Muse will build the space, seed it with the generic examples, and set up the daily sync. After that, whenever you install a project or register a site through Muse, ask it to record it in the space right away — that is the real-time auto-sync; the 23:03 run is the safety net for anything you did outside the chat.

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
└── src/
    ├── index.html      # page shell
    ├── styles.css      # responsive styles (mobile-first, dark mode aware)
    ├── app.js          # state, rendering, CRUD, search, export, sync
    ├── i18n.js         # Chinese + English strings
    └── seed.js         # generic example entries shown on first run
```

## License

MIT — see [LICENSE](LICENSE).
