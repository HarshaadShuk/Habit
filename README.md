# HabitFlow 🌿

A full-featured, dark-themed habit tracking web app. No backend required — runs entirely in the browser using localStorage.

## Features
- ✅ User accounts (signup / login)
- ✅ Add, edit, delete habits with custom colors & emoji
- ✅ Daily check-ins with streak tracking
- ✅ Annual heatmap (GitHub-style, per habit or combined)
- ✅ Statistics — 7d / 30d / 90d / 1y breakdowns
- ✅ Public profile & share link
- ✅ View friends' profiles

---

## Deploy to GitHub Pages (free, 5 minutes)

### Step 1 — Create a GitHub repo
1. Go to [github.com](https://github.com) and sign in
2. Click **+** → **New repository**
3. Name it `habitflow` (or anything you like)
4. Set it to **Public**
5. Click **Create repository**

### Step 2 — Upload the files
**Option A — drag & drop (easiest):**
1. Open your repo on GitHub
2. Click **Add file** → **Upload files**
3. Drag the entire `habitflow` folder contents in
4. Click **Commit changes**

**Option B — via Git:**
```bash
cd habitflow
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/habitflow.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. In your repo, go to **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. The workflow in `.github/workflows/deploy.yml` will run automatically
4. After ~1 minute, your site is live at:
   `https://YOUR_USERNAME.github.io/habitflow/`

---

## Run locally
Just open `index.html` in any browser. No server needed.

```bash
# Or use a simple local server:
npx serve .
# Then open http://localhost:3000
```

---

## Project structure
```
habitflow/
├── index.html              # Landing page
├── css/
│   ├── main.css            # Core design system
│   └── auth.css            # Landing & auth styles
├── js/
│   └── auth.js             # HF global — auth, data, utils
├── pages/
│   ├── login.html
│   ├── signup.html
│   ├── dashboard.html      # Today's habits + quick stats
│   ├── habits.html         # Manage habits
│   ├── annual.html         # Full-year heatmap
│   ├── stats.html          # Per-habit statistics
│   ├── social.html         # Share & view friends
│   └── settings.html       # Account settings
└── .github/
    └── workflows/
        └── deploy.yml      # Auto-deploy to GitHub Pages
```

---

## Notes
- All data is stored in **localStorage** — no server or database needed
- Passwords are base64-encoded (not for production security, suitable for personal use)
- For a production app with real auth, consider adding Supabase or Firebase as a backend
