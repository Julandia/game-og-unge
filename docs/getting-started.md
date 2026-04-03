# Getting Started — From Zero to Running the Project

This guide walks you through setting up everything you need to work on the **Gaming og Unge** website. No prior coding experience required. Works on both **Windows** and **Mac**.

---

## Before You Begin — Create These Accounts

You need these free accounts before starting. Sign up in your browser:

| Account | Sign up link | What it's for |
|---------|-------------|---------------|
| **GitHub** | https://github.com/join | Store your code online |
| **Cloudflare** | https://dash.cloudflare.com/sign-up | Host the live website |
| **Anthropic** | https://console.anthropic.com/ | Use Claude Code AI assistant |
| **Figma** | https://www.figma.com/ | Design pages visually |

---

## How Everything Fits Together

```mermaid
graph LR
    DEV["Developer (VS Code)"]
    CLAUDE["Claude Code Extension"]
    FIGMA["Figma Designs"]
    GIT["Git"]
    GITHUB["GitHub Repository"]
    VITE["Vite Dev Server"]
    BROWSER["Browser (localhost)"]
    WRANGLER["Wrangler CLI"]
    CF["Cloudflare Workers"]
    USERS["Live Website Users"]

    DEV -->|"writes code"| GIT
    DEV -->|"asks for help"| CLAUDE
    CLAUDE -->|"reads designs via MCP"| FIGMA
    CLAUDE -->|"generates code"| DEV
    GIT -->|"git push"| GITHUB
    GITHUB -->|"git clone / pull"| GIT
    DEV -->|"npm run dev"| VITE
    VITE -->|"serves locally"| BROWSER
    DEV -->|"npm run build + deploy"| WRANGLER
    WRANGLER -->|"deploys to"| CF
    CF -->|"serves website"| USERS
```

> This diagram renders on GitHub. If viewing locally, install a Mermaid preview extension in VS Code.

---

## Tools You Will Install

1. Git
2. Node.js (includes npm)
3. VS Code
4. Claude Code extension for VS Code
5. Figma MCP (so Claude can work with Figma designs)
6. GitHub CLI (optional, but handy)

---

## Step 1 — Install Git

Git tracks changes to your code and lets you push/pull from GitHub.

**Windows:**

1. Download Git from https://git-scm.com/download/win
2. Run the installer — the default settings are fine, just keep clicking **Next**
3. Open a terminal (search "Terminal" in the Start menu) and verify:

**Mac:**

1. Open **Terminal** (search "Terminal" in Spotlight, or find it in Applications > Utilities)
2. Run the following — it will prompt you to install Command Line Tools if Git is not already installed:

```bash
git --version
```

You should see something like `git version 2.x.x`. If Mac prompts you to install, follow the on-screen instructions and run `git --version` again.

### Configure Git with your name and email

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Use the same email as your GitHub account.

---

## Step 2 — Install Node.js

Node.js runs JavaScript on your computer. npm (the package manager) comes bundled with it.

1. Download the **LTS** version from https://nodejs.org/
2. Run the installer — default settings are fine on both Windows and Mac
3. Restart your terminal, then verify:

```bash
node --version
npm --version
```

You need Node.js v18 or higher.

---

## Step 3 — Install VS Code

VS Code is the code editor you will use to view and edit the project.

1. Download from https://code.visualstudio.com/ (pick Windows or Mac)
2. Run the installer
3. Open VS Code after installation

**Mac extra step:** Open VS Code, press `Cmd+Shift+P`, type "Shell Command: Install 'code' command in PATH" and select it. This lets you open projects from the terminal with `code .`.

---

## Step 4 — Install Claude Code Extension

Claude Code is an AI assistant that lives inside VS Code. It can help you write code, fix bugs, and even build pages from Figma designs.

1. Open VS Code
2. Click the **Extensions** icon on the left sidebar (it looks like four squares)
3. Search for **"Claude Code"**
4. Click **Install** on the one by **Anthropic**
5. After installing, you will see a Claude icon in the left sidebar
6. Click it and follow the sign-in instructions to connect your Anthropic account

---

## Step 5 — Clone the Project

Now let's get the code onto your computer.

1. Open a terminal in VS Code (menu: **Terminal > New Terminal**)
2. Navigate to where you want the project (e.g., your home folder):

```bash
cd ~
```

3. Clone the repository:

```bash
git clone https://github.com/Julandia/game-og-unge.git
```

4. Open the project in VS Code:

```bash
cd game-og-unge
code .
```

VS Code will reopen with the project loaded.

---

## Step 6 — Install Project Dependencies

In the VS Code terminal, run:

```bash
npm install
```

This downloads all the libraries the project needs (React, TypeScript, Vite, etc.). It may take a minute.

---

## Step 7 — Set Up Figma MCP

The project uses Figma MCP so Claude Code can read Figma designs and generate code from them. The config file is not included in the repo, so you need to create it manually.

1. In the project root folder, create a file called `.mcp.json` with this content:

```json
{
  "mcpServers": {
    "figma": {
      "url": "https://mcp.figma.com/mcp",
      "type": "http"
    }
  }
}
```

You can do this in VS Code: right-click in the file explorer sidebar, choose **New File**, name it `.mcp.json`, and paste the content above.

2. Restart VS Code (or reload the window):
   - **Windows:** press `Ctrl+Shift+P`, type "Reload Window", press Enter
   - **Mac:** press `Cmd+Shift+P`, type "Reload Window", press Enter
3. When Claude Code tries to use Figma for the first time, it will ask you to log in to your Figma account in the browser

---

## Step 8 — Run the Project Locally

In the VS Code terminal, run:

```bash
npm run dev
```

Open your browser and go to `http://localhost:5173/`. You should see the Gaming og Unge website.

Press `Ctrl+C` (`Cmd+C` on Mac) in the terminal to stop the server.

---

## Step 9 — Deploy to Cloudflare Workers

Wrangler is the tool that deploys the website to Cloudflare Workers. It was already installed when you ran `npm install`. Verify with:

```bash
npx wrangler --version
```

### Log in to Cloudflare

```bash
npx wrangler login
```

This opens your browser to authenticate with your Cloudflare account.

### Build and deploy

```bash
npm run build
npx wrangler deploy
```

Your site will be live at `https://gaming-og-unge.<your-subdomain>.workers.dev/`.

---

## Step 10 — Install GitHub CLI (Optional)

GitHub CLI lets you create repos, pull requests, and more from the terminal.

**Windows:**

```bash
winget install GitHub.cli
```

**Mac:**

```bash
brew install gh
```

> If you don't have Homebrew, install it first: https://brew.sh/

After installing, restart the terminal, then log in:

```bash
gh auth login
```

Follow the prompts to authenticate via your browser.

---

## Day-to-Day Workflow

Once everything is set up, your daily workflow looks like this:

### Making changes

1. Open the project in VS Code
2. Run `npm run dev` to start the local server
3. Edit files in the `src/` folder — the browser refreshes automatically
4. When happy with your changes, save and stop the server (`Ctrl+C` / `Cmd+C`)

### Saving your changes to GitHub

```bash
git add .
git commit -m "Describe what you changed"
git push
```

### Deploying to the live website

```bash
npm run build
npx wrangler deploy
```

### Using Claude Code to help

- Open the Claude Code panel in VS Code (click the Claude icon in the sidebar)
- Ask Claude to help you edit pages, fix errors, or build new features
- You can paste Figma URLs and ask Claude to generate code from the design

---

## Optional — Set Up Commit Signing

Signed commits show a "Verified" badge on GitHub. The easiest method is SSH signing.

1. Generate an SSH key (press Enter at every prompt to accept defaults):

```bash
ssh-keygen -t ed25519 -C "your-email@example.com"
```

2. Add the key to GitHub:
   - Copy your public key:
     - **Windows:** `cat ~/.ssh/id_ed25519.pub | clip`
     - **Mac:** `pbcopy < ~/.ssh/id_ed25519.pub`
   - Go to https://github.com/settings/keys
   - Click **New SSH key**, give it a name, set type to **Authentication Key**, and paste the key
   - Click **New SSH key** again, set type to **Signing Key**, and paste the same key

3. Tell Git to sign commits with your SSH key:

```bash
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
```

Now all your commits will be signed and show as "Verified" on GitHub.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `node: command not found` | Restart your terminal after installing Node.js |
| `git: command not found` | **Windows:** restart terminal. **Mac:** install Command Line Tools when prompted |
| `npm install` fails | Make sure you are inside the `game-og-unge` folder |
| Site doesn't load on localhost | Make sure `npm run dev` is running |
| `wrangler deploy` fails | Run `npx wrangler login` first |
| Figma MCP not working | Make sure `.mcp.json` exists in the project root and restart VS Code |
| `code .` not working on Mac | Open VS Code, press `Cmd+Shift+P`, run "Shell Command: Install 'code' command in PATH" |
| `brew: command not found` on Mac | Install Homebrew first: https://brew.sh/ |
