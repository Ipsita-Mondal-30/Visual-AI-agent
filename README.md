# Visual AI Agent 

A Chrome browser extension that monitors browser activity (with user permission), captures browser interactions, sends activity data to a backend API, stores it in a database, and provides AI-based summaries of user activity.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)
![Node.js](https://img.shields.io/badge/Node.js-20+-green)

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Security & Privacy](#security--privacy)
- [Development](#development)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)
- [License](#license)

##  Overview

Visual AI Agent is a comprehensive browser activity monitoring system that uses artificial intelligence to analyze and summarize your browsing patterns. It captures interactions, takes periodic screenshots, and generates intelligent insights about your browsing behavior.

### Key Components

1. **Chrome Extension** - Monitors and tracks browser activity in real-time
2. **Backend API** - Processes, stores, and manages activity data
3. **AI Analysis** - Generates intelligent summaries using Gemini Vision API
4. **Database** - Stores user activities and screenshots with metadata

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Chrome Extension                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Content    │  │  Background  │  │    Popup     │    │
│  │   Script     │→│    Service   │→│      UI      │    │
│  │              │  │    Worker    │  │              │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
└─────────────────────────────────────────────────────────────┘
                          ↓
                     [HTTPS/API]
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                     Backend Server                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Express    │→│   Prisma     │→│  PostgreSQL  │    │
│  │     API      │  │     ORM      │  │   Database   │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│         ↓                                                   │
│  ┌──────────────┐                                          │
│  │   Gemini AI  │  (Screenshot & Activity Analysis)       │
│  │   Service    │                                          │
│  └──────────────┘                                          │
└─────────────────────────────────────────────────────────────┘
```

##  Features

### Activity Tracking
-  Detects active browser tab changes
-  Tracks visited URLs and page titles
-  Monitors mouse clicks (non-sensitive elements only)
-  Tracks scrolling behavior
-  Records keyboard interactions (special keys only)
-  Batch processing every 5 seconds for efficiency

### Screenshot Capture
-  Captures visible tab screenshots on-demand
- Stores screenshots securely
- AI-powered screenshot analysis
-  Automatic description generation

### AI Analysis
-  Gemini Vision API integration
-  Screenshot content analysis
-  Activity pattern recognition
-  Intelligent browsing summaries
-  Privacy-focused insights

### Privacy & Security
-  Never captures passwords or credit card information
-  Filters sensitive input fields automatically
-  JWT authentication for API
-  CORS protection
-  Input validation and sanitization

##  Tech Stack

### Frontend (Chrome Extension)
- **Manifest V3** - Latest Chrome extension standard
- **TypeScript** - Type-safe development
- **React** - UI components
- **Tailwind CSS** - Modern styling
- **Webpack** - Module bundling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe backend
- **Prisma ORM** - Database management
- **PostgreSQL** - Relational database

### AI
- **Google Gemini Vision API** - Image and activity analysis
- Alternative: **OpenAI Vision API**

## Project Structure

```
visual-ai-agent/
├── extension/                  # Chrome Extension
│   ├── manifest.json          # Extension manifest
│   ├── src/
│   │   ├── background/        # Service worker
│   │   ├── content/           # Content scripts
│   │   ├── popup/             # React popup UI
│   │   └── utils/             # Shared utilities
│   ├── package.json
│   ├── tsconfig.json
│   └── webpack.config.js
│
├── backend/                   # Backend API
│   ├── src/
│   │   ├── server.ts         # Express server
│   │   ├── routes/           # API routes
│   │   ├── controllers/      # Request handlers
│   │   ├── services/         # Business logic
│   │   └── ai/               # AI integration
│   ├── prisma/
│   │   └── schema.prisma     # Database schema
│   ├── package.json
│   └── tsconfig.json
│
└── README.md                 # This file
```

## Installation

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL 14+
- Chrome browser
- Gemini API key (or OpenAI API key)

### Step 1: Clone Repository

```bash
git clone https://github.com/Ipsita-Mondal-30/Visual-AI-agent.git
cd Visual-AI-agent
```

### Step 2: Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your credentials:
# - DATABASE_URL (PostgreSQL connection string)
# - GEMINI_API_KEY (Get from: https://makersuite.google.com/app/apikey)
# - JWT_SECRET (Random secure string)

# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Start development server
npm run dev
```

The backend should now be running on `http://localhost:3000`

### Step 3: Setup Extension

```bash
cd extension

# Install dependencies
npm install

# Build extension
npm run build
```

### Step 4: Load Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `extension/dist` folder
5. The extension icon should appear in your toolbar

### Step 5: Configure Extension

1. Click the extension icon
2. Click the settings (⚙️) icon
3. Enable "Backend Sync"
4. Ensure API URL is `http://localhost:3000/api`
5. Click "Save"

## 📖 Usage

### Starting Activity Tracking

1. Click the extension icon to open the popup
2. Click "Start" to begin tracking
3. Browse normally - activities are captured automatically
4. Click "Capture Screenshot" to take a manual screenshot

### Viewing Statistics

The popup displays:
- Current tracking status
- Total events captured
- Backend connection status

### Managing Data

All data is stored in your PostgreSQL database and can be accessed via the API endpoints.

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### POST `/events`
Receive browser activity events

**Request Body:**
```json
{
  "userId": "optional-user-id",
  "events": [
    {
      "type": "click",
      "url": "https://example.com",
      "element": "button",
      "timestamp": "2026-07-31T10:30:00Z"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "userId": "generated-or-existing-id",
  "count": 1
}
```

#### POST `/screenshots`
Upload a screenshot for analysis

**Request Body:**
```json
{
  "userId": "user-id",
  "url": "https://example.com",
  "title": "Page Title",
  "dataUrl": "data:image/png;base64,...",
  "timestamp": "2026-07-31T10:30:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "userId": "user-id",
  "screenshotId": "screenshot-id",
  "aiDescription": "AI-generated description of the screenshot"
}
```

#### GET `/activity?userId={userId}&limit=100&offset=0`
Retrieve user activity history

**Response:**
```json
{
  "activities": [
    {
      "id": "activity-id",
      "type": "click",
      "url": "https://example.com",
      "title": "Example Site",
      "createdAt": "2026-07-31T10:30:00Z"
    }
  ]
}
```

#### GET `/activity/stats?userId={userId}`
Get activity statistics

**Response:**
```json
{
  "totalEvents": 1523,
  "eventsToday": 234,
  "eventsThisWeek": 892,
  "topSites": [
    { "domain": "github.com", "count": 145 },
    { "domain": "stackoverflow.com", "count": 89 }
  ],
  "activityByType": [
    { "type": "click", "count": 456 },
    { "type": "scroll", "count": 678 }
  ]
}
```

#### GET `/summary?userId={userId}&days=7`
Get AI-generated activity summary

**Response:**
```json
{
  "summary": "Over the past 7 days, you've been primarily focused on software development..."
}
```

##  Security & Privacy

### What We Track
- Page URLs and titles
- Non-sensitive mouse clicks
- Scroll depth and patterns
- Special keyboard keys (Enter, Tab, etc.)
- Screenshots (only when requested)

### What We NEVER Track
- Passwords or password fields
- Credit card numbers
- Email addresses in input fields
- Phone numbers
- Social Security Numbers
- Any field marked as sensitive

### Security Measures
- Input type checking for sensitive fields
- Name attribute filtering
- Autocomplete attribute validation
- Base64 encoding for screenshots
- JWT authentication (ready for implementation)
- CORS protection
- Input sanitization

## 💻 Development

### Running in Development Mode

**Backend:**
```bash
cd backend
npm run dev  # Runs with nodemon for auto-reload
```

**Extension:**
```bash
cd extension
npm run dev  # Watches for changes and rebuilds
```

### Database Management

```bash
# Open Prisma Studio (GUI for database)
npm run prisma:studio

# Create a new migration
npm run prisma:migrate

# Reset database
npx prisma migrate reset
```

### Building for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Extension:**
```bash
cd extension
npm run build
# Output in extension/dist/
```

##  Limitations

1. **Chrome Only**: Currently only supports Chrome/Chromium browsers
2. **Local Backend**: Requires running backend server locally
3. **API Costs**: Gemini API usage may incur costs for large volumes
4. **Screenshot Size**: Large screenshots increase storage requirements
5. **Real-time Analysis**: Screenshot analysis happens asynchronously
6. **No Multi-User Auth**: Basic user system, no login/signup UI yet

##  Future Improvements

### Planned Features
- [ ] Firefox extension support
- [ ] Dashboard web application
- [ ] User authentication UI
- [ ] Activity visualizations and charts
- [ ] Export data functionality
- [ ] Customizable tracking rules
- [ ] Browser session analytics
- [ ] Time tracking per website
- [ ] Productivity scoring
- [ ] Category classification
- [ ] Cloud deployment support
- [ ] Mobile companion app

### Technical Improvements
- [ ] WebSocket for real-time updates
- [ ] Redis caching layer
- [ ] Better error handling
- [ ] Unit and integration tests
- [ ] CI/CD pipeline
- [ ] Docker containerization
- [ ] Kubernetes deployment configs

##  License

MIT License - feel free to use this project for personal or commercial purposes.

##  Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Contact

For questions or feedback, please open an issue on GitHub.

