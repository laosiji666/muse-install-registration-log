#!/usr/bin/env bash
# Install & Registration Log — one-script installer.
#
# Run it straight from GitHub (no clone needed):
#   curl -fsSL https://raw.githubusercontent.com/laosiji666/muse-install-registration-log/main/install.sh | bash
#
# Or from a local checkout:
#   ./install.sh
#
# What it does:
#   1. Gets the app into $INSTALL_DIR (default ~/.local/share/muse-install-registration-log)
#      — clones it with git if available, otherwise downloads the tarball.
#      (If you run it from a checkout that already has src/index.html,
#      it just serves that checkout.)
#   2. Serves it on http://localhost:$PORT (default 8080) with python3, node, or bun.
#   3. Prints the URL. Re-running it is safe: it updates the copy (when git
#      is present) and only starts a server if one is not already running.
#
# The app needs no environment variables, no build step, and no dependencies.
# Your data stays in your browser (localStorage). No passwords, keys, or
# tokens are ever stored by this app.
#
# Options (environment variables):
#   INSTALL_DIR   where the app lives (default ~/.local/share/muse-install-registration-log)
#   PORT          port to serve on (default 8080; the next free port is used if busy)
#   BRANCH        git branch / tarball branch (default main)
set -euo pipefail

REPO="laosiji666/muse-install-registration-log"
BRANCH="${BRANCH:-main}"
INSTALL_DIR="${INSTALL_DIR:-$HOME/.local/share/muse-install-registration-log}"
PORT="${PORT:-8080}"

log() { printf '%s\n' "$*"; }
die() { printf 'error: %s\n' "$*" >&2; exit 1; }

command_exists() { command -v "$1" >/dev/null 2>&1; }

# Returns 0 when nothing is listening on the port, 1 when it is in use.
port_free() {
  local p="$1"
  if (exec 3<>/dev/tcp/127.0.0.1/"$p") 2>/dev/null; then
    exec 3<&- 3>&- 2>/dev/null || true
    return 1
  fi
  return 0
}

pick_port() {
  local p="$PORT" i=0
  while ! port_free "$p"; do
    p=$((p + 1)); i=$((i + 1))
    [ "$i" -gt 50 ] && die "no free port near $PORT"
  done
  printf '%s' "$p"
}

# --- Get the app -------------------------------------------------------------
if [ -f "./src/index.html" ]; then
  # Running from a local checkout: serve this directory as-is.
  APP_DIR="$(pwd)"
  log "Using local checkout at $APP_DIR"
elif [ -f "$INSTALL_DIR/src/index.html" ]; then
  APP_DIR="$INSTALL_DIR"
  if [ -d "$APP_DIR/.git" ] && command_exists git; then
    log "Updating $APP_DIR ..."
    git -C "$APP_DIR" pull --ff-only >/dev/null 2>&1 || log "(update skipped — keeping current copy)"
  else
    log "Using existing copy at $APP_DIR"
  fi
else
  mkdir -p "$(dirname "$INSTALL_DIR")"
  if command_exists git; then
    log "Cloning https://github.com/$REPO ..."
    git clone --depth 1 --branch "$BRANCH" "https://github.com/$REPO.git" "$INSTALL_DIR"
  elif command_exists curl; then
    log "Downloading tarball ..."
    tmp="$(mktemp -d)"
    curl -fsSL "https://codeload.github.com/$REPO/tar.gz/refs/heads/$BRANCH" -o "$tmp/app.tar.gz"
    tar -xzf "$tmp/app.tar.gz" -C "$tmp"
    mv "$tmp/$REPO-$BRANCH" "$INSTALL_DIR"
    rm -rf "$tmp"
  else
    die "need git or curl to fetch the app"
  fi
  APP_DIR="$INSTALL_DIR"
fi

[ -f "$APP_DIR/src/index.html" ] || die "src/index.html not found in $APP_DIR"

# The PID file lives next to the app actually being served.
PID_FILE="$APP_DIR/.muse-install-registration-log.pid"

# Is our server already running? If so, print its URL and exit.
if [ -f "$PID_FILE" ]; then
  old_pid="$(cat "$PID_FILE" 2>/dev/null || true)"
  if [ -n "$old_pid" ] && kill -0 "$old_pid" 2>/dev/null; then
    old_port="$(tr '\0' ' ' < "/proc/$old_pid/cmdline" 2>/dev/null | grep -oE '(^| )([0-9]{4,5})( |$)' | tr -d ' ' | head -n 1 || true)"
    [ -z "$old_port" ] && old_port="$PORT"
    log "Install & Registration Log is already running."
    log "Open http://localhost:${old_port}/  (PID $old_pid)"
    log "Stop it with: kill $old_pid"
    exit 0
  fi
  rm -f "$PID_FILE"
fi

# --- Serve it ----------------------------------------------------------------
SERVE_PORT="$(pick_port)"
log "Serving $APP_DIR on port $SERVE_PORT ..."

if command_exists python3; then
  nohup python3 -m http.server "$SERVE_PORT" --directory "$APP_DIR/src" >/dev/null 2>&1 &
elif command_exists python; then
  nohup python -m http.server "$SERVE_PORT" --directory "$APP_DIR/src" >/dev/null 2>&1 &
elif command_exists node; then
  # Minimal static file server, no dependencies.
  NODE_APP="$APP_DIR/src"
  nohup node -e '
    const http = require("http"), fs = require("fs"), path = require("path");
    const root = process.argv[1], port = Number(process.argv[2]);
    const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
    http.createServer((req, res) => {
      const p = path.join(root, decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "") || "index.html");
      const f = fs.existsSync(p) && fs.statSync(p).isDirectory() ? path.join(p, "index.html") : p;
      if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end("not found"); }
      res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
    }).listen(port);
  ' "$NODE_APP" "$SERVE_PORT" >/dev/null 2>&1 &
elif command_exists bun; then
  nohup bun -e '
    const root = process.argv[1], port = Number(process.argv[2]);
    const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json" };
    Bun.serve({
      port,
      async fetch(req) {
        const url = new URL(req.url);
        let p = root + decodeURIComponent(url.pathname);
        if (p.endsWith("/")) p += "index.html";
        const f = Bun.file(p);
        if (!(await f.exists())) return new Response("not found", { status: 404 });
        return new Response(f, { headers: { "content-type": types[p.slice(p.lastIndexOf("."))] || "application/octet-stream" } });
      },
    });
  ' "$APP_DIR/src" "$SERVE_PORT" >/dev/null 2>&1 &
else
  die "need one of python3, python, node, or bun to serve the app"
fi

echo "$!" > "$PID_FILE"
sleep 1
if ! kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
  rm -f "$PID_FILE"
  die "server failed to start on port $SERVE_PORT"
fi

log ""
log "Install & Registration Log is running."
log "Open http://localhost:${SERVE_PORT}/"
log ""
log "Stop it with: kill $(cat "$PID_FILE")"
log "Run this script again any time to update and restart it."
