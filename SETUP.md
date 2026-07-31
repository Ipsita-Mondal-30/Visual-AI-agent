# Setup Guide

Complete setup instructions for Visual AI Agent.

## Quick Start

### 1. Database Setup

#### Install PostgreSQL

**macOS:**
```bash
brew install postgresql@14
brew services start postgresql@14
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Windows:**
Download from https://www.postgresql.org/download/windows/

#### Create Database

```bash
# Access PostgreSQL
psql postgres

# Create database and user
CREATE DATABASE visual_ai_agent;
CREATE USER visual_user WITH ENCRYPTED PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE visual_ai_agent TO visual_user;
\q
```

### 2. Get Gemini API Key

1. Visit https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the generated key

### 3. Backend Configuration

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=3000
NODE_ENV=development
DATABASE_URL="postgresql://visual_user:your_password@localhost:5432/visual_ai_agent?schema=public"
JWT_SECRET=$(openssl rand -base64 32)
GEMINI_API_KEY=your_gemini_api_key_here
AI_PROVIDER=gemini
UPLOAD_DIR=./uploads
EOF

# Setup database
npm run prisma:generate
npm run prisma:migrate

# Start server
npm run dev
```

### 4. Extension Setup

```bash
cd ../extension

# Install dependencies
npm install

# Build extension
npm run build
```

### 5. Load Extension in Chrome

1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select `extension/dist` folder
5. Pin the extension to toolbar

### 6. Configure Extension

1. Click extension icon
2. Click settings gear icon
3. Enable "Backend Sync"
4. Save settings

## Troubleshooting

### Database Connection Issues

```bash
# Check PostgreSQL is running
pg_isready

# Test connection
psql -U visual_user -d visual_ai_agent

# Check connection in backend
cd backend
npm run prisma:studio
```

### Backend Not Starting

```bash
# Check Node version (must be 20+)
node --version

# Clean install
rm -rf node_modules package-lock.json
npm install

# Check for port conflicts
lsof -i :3000
```

### Extension Not Loading

1. Check for errors in `chrome://extensions/`
2. Rebuild extension: `npm run build`
3. Click "Reload" in extensions page
4. Check console for errors: Right-click extension → Inspect popup

### API Key Issues

- Verify key is correct in `.env`
- Check API quota: https://makersuite.google.com/app/apikey
- Restart backend after changing `.env`

## Development Tips

### Hot Reload

**Backend:**
```bash
npm run dev  # Auto-reloads on file changes
```

**Extension:**
```bash
npm run dev  # Auto-rebuilds on changes
# Still need to click "Reload" in chrome://extensions/
```

### Database GUI

```bash
cd backend
npm run prisma:studio
# Opens at http://localhost:5555
```

### Debugging

**Backend logs:**
```bash
cd backend
npm run dev
# Watch console for errors
```

**Extension logs:**
- Service worker: `chrome://extensions/` → Click "service worker"
- Content script: Open DevTools on any webpage → Console
- Popup: Right-click extension icon → Inspect popup

## Production Deployment

### Backend

```bash
cd backend
npm run build
NODE_ENV=production npm start
```

### Database Migration

```bash
# Production migration
DATABASE_URL="your_prod_db_url" npm run prisma:migrate
```

### Extension

```bash
cd extension
npm run build
# Package extension/dist folder for Chrome Web Store
```

## Environment Variables Reference

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment | `development` or `production` |
| `DATABASE_URL` | PostgreSQL connection | `postgresql://user:pass@host:5432/db` |
| `JWT_SECRET` | JWT signing key | `random_32_char_string` |
| `GEMINI_API_KEY` | Gemini API key | `AIza...` |
| `AI_PROVIDER` | AI provider | `gemini` or `openai` |
| `UPLOAD_DIR` | Screenshot storage | `./uploads` |

## Security Checklist

- [ ] Change default PostgreSQL password
- [ ] Generate strong JWT secret
- [ ] Keep API keys secure
- [ ] Don't commit `.env` file
- [ ] Use HTTPS in production
- [ ] Enable CORS only for trusted origins
- [ ] Regularly update dependencies
- [ ] Review permissions in manifest.json

## Next Steps

After setup:
1. Test activity tracking on a few websites
2. Capture a test screenshot
3. Check database in Prisma Studio
4. View activity statistics via API
5. Generate an AI summary

## Support

For issues or questions:
- Check [README.md](README.md) for general info
- Review [API Documentation](README.md#api-documentation)
- Open an issue on GitHub
