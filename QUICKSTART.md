# Quick Start Guide

Get Visual AI Agent running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js (need 20+)
node --version

# Check PostgreSQL
psql --version

# Check npm
npm --version
```

Don't have them? Install:
- **Node.js**: https://nodejs.org/ (download LTS version)
- **PostgreSQL**: 
  - macOS: `brew install postgresql@14`
  - Ubuntu: `sudo apt install postgresql`
  - Windows: https://www.postgresql.org/download/windows/

## 1. Clone & Setup

```bash
# Clone repository
git clone https://github.com/Ipsita-Mondal-30/Visual-AI-agent.git
cd Visual-AI-agent

# Quick setup (uses automated script)
npm run setup
```

The setup script will:
- ✅ Install all dependencies
- ✅ Generate Prisma client
- ✅ Run database migrations
- ✅ Build the extension

## 2. Get API Key

1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key

## 3. Configure Backend

Edit `backend/.env`:

```bash
# Minimum required config
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/visual_ai_agent?schema=public"
GEMINI_API_KEY="your-api-key-here"
JWT_SECRET="any-random-secure-string"
```

**Quick database setup:**
```bash
# Create database
createdb visual_ai_agent

# Or via psql
psql postgres
CREATE DATABASE visual_ai_agent;
\q
```

## 4. Start Backend

```bash
cd backend
npm run dev
```

You should see:
```
🚀 Visual AI Agent Backend running on port 3000
📊 Environment: development
🤖 AI Provider: gemini
```

## 5. Load Extension

1. Open Chrome
2. Go to `chrome://extensions/`
3. Enable "Developer mode" (top right toggle)
4. Click "Load unpacked"
5. Navigate to `Visual-AI-agent/extension/dist`
6. Click "Select"

## 6. Configure Extension

1. Click the extension icon in toolbar
2. Click the settings ⚙️ icon
3. Toggle "Enable Backend Sync" ON
4. Verify URL is `http://localhost:3000/api`
5. Click "Save"

## 7. Test It!

1. Click "Start" in the extension popup
2. Browse a few websites
3. Click "Capture Screenshot"
4. Click "View Dashboard" to see your data

## Verify Everything Works

### Check Backend
```bash
curl http://localhost:3000/health
# Should return: {"status":"ok","timestamp":"..."}
```

### Check Database
```bash
cd backend
npm run prisma:studio
# Opens GUI at http://localhost:5555
```

### Check Extension
1. Open any webpage
2. Right-click → Inspect
3. Console tab → Should see "Visual AI Agent: Content script loaded"

## Common Issues

### Port 3000 Already in Use
```bash
# Find what's using it
lsof -i :3000

# Kill it
kill -9 <PID>

# Or use different port in backend/.env
PORT=3001
```

### Database Connection Failed
```bash
# Check PostgreSQL is running
pg_isready

# macOS - start PostgreSQL
brew services start postgresql@14

# Ubuntu - start PostgreSQL
sudo systemctl start postgresql

# Test connection
psql -U postgres -c "SELECT version();"
```

### Extension Not Capturing Events
1. Check backend is running
2. Check "Enable Backend Sync" is ON
3. Check API URL is correct
4. Open browser console for errors
5. Check service worker logs: `chrome://extensions/` → "service worker"

### AI Analysis Not Working
1. Verify GEMINI_API_KEY in `.env`
2. Check API quota: https://makersuite.google.com/app/apikey
3. Look for errors in backend logs

## Next Steps

✅ **You're all set!** Now try:

1. **Browse naturally** - Let it track for a few hours
2. **Capture screenshots** - Test AI analysis
3. **View dashboard** - See your patterns
4. **Check API** - Try the endpoints:
   ```bash
   # Get your userId from extension storage
   # Then try:
   curl "http://localhost:3000/api/activity?userId=YOUR_ID&limit=10"
   ```

## Development Mode

Want to develop? Start both services with one command:

```bash
npm run dev
```

This starts:
- Backend server with auto-reload
- Extension build watcher

## Stop Services

```bash
# Stop backend
# Press Ctrl+C in terminal

# Unload extension
# chrome://extensions/ → Click "Remove"
```

## Getting Help

- 📖 Full docs: [README.md](README.md)
- 🔧 Detailed setup: [SETUP.md](SETUP.md)
- 🏗️ Architecture: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- 🐛 Issues: https://github.com/Ipsita-Mondal-30/Visual-AI-agent/issues

## What's Next?

Check out:
- [API Documentation](README.md#api-documentation)
- [Security & Privacy](README.md#security--privacy)
- [Contributing Guide](CONTRIBUTING.md)
- [Future Improvements](README.md#future-improvements)

Happy tracking! 🚀
