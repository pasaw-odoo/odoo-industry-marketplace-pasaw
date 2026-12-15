# Setup

Run every command from the working directory. Do the steps in order. When you tell the user something, use simple words.

## Step 1: Odoo folders

```bash
ls -d community enterprise industry
```

All three must be listed. If one is missing, tell the user which one, ask them to start Claude again in the folder that has `community/`, `enterprise/` and `industry/`, and stop.

## Step 2: System tools (the user installs these)

```bash
google-chrome --version                        # must print a version
ffmpeg -version                                # must print a version
psql --version                                 # must print a version
curl --version                                 # must print a version (step 3 needs it)
espeak-ng --version                            # must print a version (the voice needs it)
```

These need sudo, and there is no sudo in the sandbox. If anything fails, tell the user **everything** missing in one message, with these commands to run outside the sandbox. Ask them to start Claude again after installing, and stop.

| Missing | Command |
|---|---|
| Google Chrome | `wget https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb && sudo apt install -y ./google-chrome-stable_current_amd64.deb` |
| ffmpeg | `sudo apt install -y ffmpeg` |
| PostgreSQL | `sudo apt install -y postgresql postgresql-client && sudo -u postgres createuser --createdb $USER` |
| curl | `sudo apt install -y curl` |
| espeak-ng | `sudo apt install -y espeak-ng` |

## Step 3: nvm, Node.js and npm (you install these)

nvm goes in `.claude/data/nvm`, inside the project. The sandbox deletes everything outside the project folder when it restarts, so `~/.nvm` would not last.

Each command you run starts in a new shell, so begin every command that uses `nvm`, `node`, `npm` or `npx` with this line:

```bash
export NVM_DIR="$PWD/.claude/data/nvm"; [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
```

Check:

```bash
export NVM_DIR="$PWD/.claude/data/nvm"; [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
nvm --version    # must print a version
node -v          # must be v20 or newer
npm -v           # must print a version
```

If any check fails, install:

```bash
# 1. Install nvm into the project. PROFILE=/dev/null stops it from editing ~/.bashrc
export NVM_DIR="$PWD/.claude/data/nvm"; mkdir -p "$NVM_DIR"
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | PROFILE=/dev/null bash

# 2. Load nvm, install Node.js (npm comes with it), and check
. "$NVM_DIR/nvm.sh"
nvm install --lts
node -v
npm -v
```

## Step 4: Playwright (you install it)

Playwright stays at version 1.65.2: `record.js` is tested with it, and its ffmpeg build must match.

Check:

```bash
export NVM_DIR="$PWD/.claude/data/nvm"; . "$NVM_DIR/nvm.sh"
npm ls --prefix .claude/data playwright              # must show playwright@1.65.2
ls .claude/data/ms-playwright/ffmpeg-*/ffmpeg-linux  # must exist
```

If either check fails, install:

```bash
export NVM_DIR="$PWD/.claude/data/nvm"; . "$NVM_DIR/nvm.sh"
mkdir -p .claude/data
npm install --prefix .claude/data playwright@1.65.2
(cd .claude/data && PLAYWRIGHT_BROWSERS_PATH=$PWD/ms-playwright npx playwright install ffmpeg)
```

Don't download Playwright's browsers. The recording uses the real Google Chrome.

## Step 5: Python venv (you install it)

Make the venv if it is missing or broken, then install the packages. This is quick if everything is already installed:

```bash
[ -x .venv/bin/python ] || python3 -m venv .venv
.venv/bin/pip install -r community/requirements.txt
.venv/bin/pip install "kokoro>=0.9.4" soundfile numpy
```

If making the venv or pip fails because a system package or the compiler is missing, the error says which. Tell the user the exact install command to run outside the sandbox, ask them to start Claude again, and stop.

The first time the voice runs, Kokoro downloads its model (about 300 MB), so the first video takes longer.

## Step 6: Check everything again

Run the checks from steps 1–5 again.
- If something still fails, show the user the error and stop.
- If you installed Node in step 3 and the Playwright MCP is not connected, ask the user to run `/mcp` and reconnect `plugin:odoo-industry-consultant:playwright` (or start Claude again).
- If everything passes, go on with the user's request.
