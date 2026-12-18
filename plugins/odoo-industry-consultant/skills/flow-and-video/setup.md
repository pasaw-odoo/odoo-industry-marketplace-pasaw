# Setup

Ask the user for their working directory path if not already provided in this conversation. Run everything from there.

Checks:

- `ls -d community enterprise industry`: all three are listed. If not, tell the user which ones to clone there, and stop.
- `google-chrome --version`
- `ffmpeg -version`
- `psql -d postgres -Atc "select 1"`: prints `1`
- `curl --version`
- `espeak-ng --version`
- `python3 -c "import ensurepip"`
- `node -v`: v20 or newer
- `npm -v`
- `npm ls --prefix .claude/data playwright`: playwright@1.65.2
- `ls .claude/data/ms-playwright/ffmpeg-*/ffmpeg-linux`
- `.venv/bin/python -c "import kokoro, soundfile, numpy"`

All pass: go on.

If any system dependency is missing or not working, tell the user all the problems in one message and stop. They run the commands in their own terminal (Ctrl+Alt+T), not with !. Install missing project dependencies yourself.

When you tell the user something is missing or not working, keep it short: say what is missing, then the steps to fix it, one per line, in simple words. Nothing extra.

curl and Python venv:

```bash
sudo apt install -y curl python3-venv
```

Node.js and npm:

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo bash
sudo apt install -y nodejs
```

After this, the user runs `/mcp` in Claude and reconnects `plugin:odoo-industry-consultant:playwright`.

PostgreSQL:

```bash
sudo apt install -y postgresql postgresql-client
sudo -u postgres createuser --createdb $USER
```

espeak-ng:

```bash
sudo apt install -y espeak-ng
```

Google Chrome and ffmpeg:

```bash
curl -fLO https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
sudo apt install -y ./google-chrome-stable_current_amd64.deb ffmpeg
rm google-chrome-stable_current_amd64.deb
```

Install these yourself:

- Playwright 1.65.2 in `.claude/data`, and its ffmpeg in `.claude/data/ms-playwright`.
- The venv (only for the voice):

```bash
python3 -m venv .venv
.venv/bin/pip install "kokoro>=0.9.4" soundfile numpy
```
Recheck all failed checks after installation. Continue only when all checks pass.

The Odoo server runs with python3, not the voice venv. If it fails with ModuleNotFoundError, check community/requirements.txt and install the required packages using a method supported by the system Python

If the user has a problem in any step, read the error and help them fix it.
