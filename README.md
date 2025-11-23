# Pets static site

This is a tiny static site that reads `pets.json` (placed at the root) and renders the list.

How to use:
1. Unzip and open `index.html` locally (or serve it with a static server).
2. To deploy to Vercel:
   - Create a new Git repo and push the files.
   - On vercel.com, import the Git repo (or run `vercel` with Vercel CLI).
   - Vercel will serve the static files; `pets.json` will be available at `https://<your-deploy>/pets.json`.

Files included:
- index.html
- styles.css
- script.js
- pets.json
