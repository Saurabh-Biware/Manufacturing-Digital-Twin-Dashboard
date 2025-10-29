# 🚀 Quick Netlify Deployment Guide

## Method 1: Netlify CLI (Fastest)

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build and deploy in one command
netlify deploy --prod --build
```

## Method 2: GitHub + Netlify (Recommended)

```bash
# 1. Initialize git (if not already)
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Manufacturing Digital Twin Dashboard"

# 4. Create GitHub repo and push
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

Then:
1. Go to https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub and select your repository
4. Settings auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"

## Method 3: Drag & Drop (Simplest)

```bash
# Build locally
npm install
npm run build
```

Then drag the `dist` folder to: https://app.netlify.com/drop

## Post-Deployment

Your dashboard will be live at: `https://YOUR_SITE_NAME.netlify.app`

### Custom Domain (Optional)
1. Go to Site settings → Domain management
2. Add custom domain
3. Configure DNS records

### Environment Variables (If needed)
1. Go to Site settings → Environment variables
2. Add any required variables

## Notes

- The dashboard works standalone without the WebSocket server
- For real-time data, deploy `server/` separately (Heroku/Railway/Render)
- Update WebSocket URL in `src/utils/websocketClient.js` if using external server
