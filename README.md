# 🏭 Manufacturing Digital Twin Dashboard

A modern, interactive 3D manufacturing monitoring system with real-time sensor data visualization.

## Features

- **9 Equipment Types**: CNC machines, robotic arms, assembly stations, quality check, packaging, conveyors, shipping dock
- **Real-Time Sensors**: Temperature, vibration, speed, power consumption monitoring
- **Animated Models**: Rotating CNC spindles, moving robotic arms, flowing conveyors
- **6 Animated Workers**: Factory floor personnel with realistic movements
- **Product Flow**: 3 products moving through complete manufacturing pipeline
- **Shipping Dock**: 2 delivery trucks with loading area
- **Live Alerts**: Automatic threshold-based notifications
- **Scenario Controls**: Inject faults, toggle machines, simulate anomalies

## Tech Stack

React 18 • Three.js • React Three Fiber • Zustand • GSAP • Tailwind CSS • Vite

## Deployment on Netlify

### Option 1: Deploy via Netlify CLI

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build the project**
```bash
npm install
npm run build
```

3. **Deploy**
```bash
netlify deploy --prod
```

### Option 2: Deploy via Netlify Dashboard

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Connect to Netlify**
- Go to [netlify.com](https://netlify.com)
- Click "Add new site" → "Import an existing project"
- Connect your GitHub repository
- Build settings are auto-detected from `netlify.toml`
- Click "Deploy site"

### Option 3: Manual Deploy

1. **Build locally**
```bash
npm install
npm run build
```

2. **Drag & Drop**
- Go to [netlify.com/drop](https://app.netlify.com/drop)
- Drag the `dist` folder to deploy

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Optional: Start WebSocket server for real-time data
cd server
npm install
npm start
```

## Note on WebSocket Server

The WebSocket server (`server/`) is for local development only. For production:
- The dashboard works standalone with generated data
- To enable real-time streaming, deploy the server separately (e.g., Heroku, Railway, Render)
- Update WebSocket URL in `src/utils/websocketClient.js`

## License

MIT
