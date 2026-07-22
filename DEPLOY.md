# Terminal Commands Reference — Firebase Hosting

## What's in `public/`

| File | Purpose |
|---|---|
| `index.html` | Full single-page app |
| `commands.json` | Canonical source dataset |
| `data/*.json` | Category files in `{ meta, commands }` format |

## Deploy to Firebase Hosting

### 1. Install Firebase CLI (once)
```bash
npm install -g firebase-tools
```

### 2. Login
```bash
firebase login
```

### 3. Set your project ID
Edit [.firebaserc](.firebaserc) and replace `YOUR_FIREBASE_PROJECT_ID` with your real project ID, or run:
```bash
firebase use --add
```

### 4. Deploy
```bash
firebase deploy --only hosting
```

Your site goes live at `https://YOUR_PROJECT_ID.web.app`

---

## Update commands data

Edit `public/commands.json`, regenerate category files, then re-deploy:
```bash
node scripts/split-command-data.mjs
firebase deploy --only hosting
```

If you want the UI to load commands from a GitHub raw URL, set `window.COMMANDS_DATA_BASE_URL`
to the hosted `data/` root before the app boots. The default is `./data/`, which works for Firebase Hosting.

For GitHub raw URLs, JSON files are auto-discovered in that `data/` folder through GitHub's API,
so you can add a new category file without editing a separate manifest.

To publish the split files into another repo or public folder, use:
```bash
node scripts/publish-command-data.mjs --target-dir /path/to/public/data
# or
node scripts/publish-command-data.mjs --repo git@github.com:you/command-data.git --branch main --push
```

---

## Local preview
```bash
firebase serve --only hosting
```
