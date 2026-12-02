# Host Pre-Bootstrap Runbook (Chris's Eyes Only)

Your brothers never need to see this file. This gets both Windows PCs from zero to fully wired (Antigravity + Google AI + GitHub + Netlify + Firewall) in ~5 minutes per PC.

---

## Day 0: Before Your Flight (On Your Mac — 2 Minutes)
1. Push `game-jam-starter/` to a **GitHub repo** under your account:
   ```bash
   cd /Users/christopherblodgett/Work/CML/game-jam-starter
   gh repo create game-jam-starter --public --source=. --push
   ```
   *(Making the starter template **public** lets you run a single 1-line setup command on their PCs. Their actual game repos will be created **private**.)*
2. Open `https://github.com/<YOUR_USERNAME>/game-jam-starter/settings` and check **"Template repository"**.

---

## Day 1: On-Site Setup (Per Windows PC — ~5 Minutes Each)

### Step 1: Install Antigravity & Sign In (2 mins)
1. Download and install **Antigravity** on the PC.
2. Sign in with your **Google AI Ultra** account and select **Gemini 4 Neon**.

### Step 2: Run the Automated PC Setup Script (3 mins)
1. Open **PowerShell** (Start Menu → type `PowerShell` → Enter).
2. Paste this 1-liner (replace `<YOUR_USERNAME>` with your GitHub username):
   ```powershell
   irm https://raw.githubusercontent.com/<YOUR_USERNAME>/game-jam-starter/main/setup-windows.ps1 | iex
   ```
   *(If you kept the starter repo private, just copy `setup-windows.ps1` from a USB stick and run `powershell -ExecutionPolicy Bypass -File .\setup-windows.ps1`.)*
3. Follow the 3 quick prompts as the script runs:
   * **GitHub login:** Browser opens → sign into your GitHub account.
   * **Netlify login:** Browser opens → sign into your Netlify account.
   * **Template & Repo name:** Enter `<YOUR_USERNAME>/game-jam-starter` and a name like `jam-bro1` (creates a **private** repo under your account and clones it to `Desktop\GameJam\jam-bro1`).
4. **Firewall check (IMPORTANT):** At the end, the script starts `npm run dev`. When **Windows Defender Firewall** pops up, check **Private networks** and click **Allow access**. Then press `Ctrl+C` to close PowerShell.

### Step 3: Hand Off to Your Brother
1. Open `Desktop\GameJam\jam-bro1` in **Antigravity**.
2. Help him kick off the session with:
   > `/grill-me Read BOOTSTRAP.md and let's start`
   *(or just `Read BOOTSTRAP.md and let's start` if not using `/grill-me`)*
3. Walk back to your Mac and build your own game alongside them!

---

## After the Weekend: Pushing a Winner to the App Store
Because each PC is linked to a private repo on your GitHub and auto-pushes milestones:
1. On your Mac: `git clone https://github.com/<YOUR_USERNAME>/jam-bro1.git`
2. Wrap with Capacitor / Xcode under your Apple Developer account and ship to TestFlight / App Store.
