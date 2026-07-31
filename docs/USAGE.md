# Usage Guide

Detailed guide on how to use Visual AI Agent effectively.

## Table of Contents

1. [Basic Usage](#basic-usage)
2. [Extension Features](#extension-features)
3. [API Usage](#api-usage)
4. [Dashboard](#dashboard)
5. [Tips & Best Practices](#tips--best-practices)
6. [Use Cases](#use-cases)

## Basic Usage

### Starting Activity Tracking

1. **Click the extension icon** in your Chrome toolbar
2. **Verify status** - Should show "● Active" in green
3. **Browse normally** - Activities are captured automatically
4. **Monitor the counter** - Watch "Events Captured" increase

### Pausing Tracking

1. Click the extension icon
2. Click "Pause" button
3. Status changes to "● Paused" in red
4. No activities will be captured until resumed

### Capturing Screenshots

**Manual Capture:**
1. Navigate to interesting page
2. Click extension icon
3. Click "📸 Capture Screenshot" button
4. Wait for confirmation
5. AI will analyze the screenshot automatically

**What Gets Captured:**
- Visible portion of current tab
- Full page width
- Scrolled position
- Page metadata (URL, title)

### Configuring Backend Connection

1. Click extension icon
2. Click settings ⚙️ icon
3. Configure:
   - **Backend API URL**: Your backend server
   - **Enable Backend Sync**: Toggle ON to start sending data
4. Click "Save"

## Extension Features

### Activity Tracking

#### What's Tracked

**Page Navigation:**
```javascript
{
  type: "page_load",
  url: "https://github.com",
  title: "GitHub: Where the world builds software",
  timestamp: "2026-07-31T10:30:00Z"
}
```

**Tab Changes:**
```javascript
{
  type: "tab_change",
  url: "https://stackoverflow.com",
  title: "Stack Overflow - Where Developers Learn",
  timestamp: "2026-07-31T10:31:00Z"
}
```

**Click Events:**
```javascript
{
  type: "click",
  url: "https://example.com",
  element: "button#submit-btn.primary",
  timestamp: "2026-07-31T10:32:00Z",
  metadata: {
    tagName: "BUTTON",
    className: "primary",
    id: "submit-btn"
  }
}
```

**Scroll Events:**
```javascript
{
  type: "scroll",
  url: "https://example.com/article",
  timestamp: "2026-07-31T10:33:00Z",
  metadata: {
    scrollY: 1250,
    scrollPercentage: 45.2
  }
}
```

**Keyboard Events:**
```javascript
{
  type: "keyboard",
  url: "https://example.com/search",
  timestamp: "2026-07-31T10:34:00Z",
  metadata: {
    key: "Enter",
    isInput: true
  }
}
```

#### What's NOT Tracked

🔒 **Protected Information:**
- Password field inputs
- Credit card numbers
- CVV codes
- Social Security Numbers
- Email addresses in forms
- Phone numbers in forms
- Any field with sensitive autocomplete

### Screenshot Features

**AI Analysis Output Example:**
```
"The user is viewing the React documentation homepage. 
The page displays React's logo, a 'Get Started' call-to-action button, 
and features highlighting React's component-based architecture. 
The user appears to be learning about React fundamentals."
```

**Use Cases:**
- Capture interesting articles
- Document research
- Track learning progress
- Monitor work activities
- Review browsing history visually

### Dashboard

The dashboard provides analytics on your browsing:

**Statistics Shown:**
- Total events captured all-time
- Events captured today
- Events this week
- Number of unique sites visited

**Top Sites:**
- Most frequently visited domains
- Visit count for each
- Ranked by frequency

**Activity Breakdown:**
- Events by type (click, scroll, etc.)
- Count for each category
- Percentage distribution

**AI Summary:**
- Generated from recent activity
- Analyzes browsing patterns
- Identifies interests and topics
- Provides productivity insights

**Recent Activity:**
- Last 10 activities
- Timestamp for each
- Quick overview of recent browsing

## API Usage

### Authentication

Currently, no authentication required. Future versions will use JWT:

```bash
# Future: Include token
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/activity
```

### Send Events

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-123",
    "events": [
      {
        "type": "click",
        "url": "https://example.com",
        "element": "button.submit",
        "timestamp": "2026-07-31T10:30:00Z"
      }
    ]
  }'
```

**Response:**
```json
{
  "success": true,
  "userId": "user-123",
  "count": 1
}
```

### Upload Screenshot

```bash
curl -X POST http://localhost:3000/api/screenshots \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-123",
    "url": "https://example.com",
    "title": "Example Site",
    "dataUrl": "data:image/png;base64,iVBOR...",
    "timestamp": "2026-07-31T10:30:00Z"
  }'
```

**Response:**
```json
{
  "success": true,
  "userId": "user-123",
  "screenshotId": "screenshot-456",
  "aiDescription": "AI-generated description here"
}
```

### Get Activity

```bash
# Get last 50 activities
curl "http://localhost:3000/api/activity?userId=user-123&limit=50"

# Get activities with offset (pagination)
curl "http://localhost:3000/api/activity?userId=user-123&limit=50&offset=50"
```

**Response:**
```json
{
  "activities": [
    {
      "id": "activity-789",
      "type": "page_load",
      "url": "https://github.com",
      "title": "GitHub",
      "createdAt": "2026-07-31T10:30:00Z"
    }
  ]
}
```

### Get Statistics

```bash
curl "http://localhost:3000/api/activity/stats?userId=user-123"
```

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

### Get AI Summary

```bash
# Last 7 days
curl "http://localhost:3000/api/summary?userId=user-123&days=7"

# Last 30 days
curl "http://localhost:3000/api/summary?userId=user-123&days=30"
```

**Response:**
```json
{
  "summary": "Over the past 7 days, you've been primarily focused on software development, spending significant time on GitHub, Stack Overflow, and various documentation sites. Your browsing patterns suggest active learning in React and TypeScript, with frequent visits to tutorials and API references. You've also engaged with several project management tools, indicating collaborative work. Overall, your activity reflects productive development work with consistent learning and problem-solving behaviors."
}
```

## Tips & Best Practices

### Maximize Value

1. **Let it run for a while** - The longer it tracks, the better insights
2. **Capture screenshots strategically** - Focus on key moments
3. **Review weekly summaries** - Identify patterns and improve
4. **Use dashboard regularly** - Stay aware of your browsing habits

### Privacy Management

1. **Pause during sensitive tasks** - Banking, medical, personal
2. **Clear data periodically** - Use Prisma Studio to delete old data
3. **Review tracked sites** - Ensure nothing sensitive is captured
4. **Disable when not needed** - Complete privacy when paused

### Performance Tips

1. **Don't track too many tabs** - Close unused tabs
2. **Clear old data** - Delete activities older than 30 days
3. **Limit screenshot frequency** - Don't spam the capture button
4. **Monitor storage** - Check disk usage for screenshots

### Development Tips

1. **Use Prisma Studio** - Visual database management
2. **Check logs** - Backend console shows all activity
3. **Monitor performance** - Watch for slowdowns
4. **Test API endpoints** - Use curl or Postman

## Use Cases

### 1. Personal Productivity Tracking

**Goal:** Understand how you spend time online

**Setup:**
- Enable tracking during work hours
- Capture screenshots of key tasks
- Review weekly summaries

**Benefits:**
- Identify time wasters
- Optimize browsing habits
- Improve focus

### 2. Research Documentation

**Goal:** Track research activities and sources

**Setup:**
- Enable tracking when researching
- Capture screenshots of important findings
- Use AI summaries to review

**Benefits:**
- Never lose research sources
- Visual history of exploration
- AI-generated research summary

### 3. Learning Progress Tracking

**Goal:** Monitor learning journey

**Setup:**
- Track tutorial and documentation visits
- Screenshot completed lessons
- Review activity patterns

**Benefits:**
- See learning progress visually
- Identify knowledge gaps
- Track time investment

### 4. Work Activity Logging

**Goal:** Document work activities

**Setup:**
- Enable during work hours only
- Regular screenshot captures
- Export weekly reports

**Benefits:**
- Time tracking
- Activity proof for remote work
- Project time allocation

### 5. Digital Wellbeing

**Goal:** Monitor screen time and habits

**Setup:**
- Track all browsing
- Review daily statistics
- Set personal goals

**Benefits:**
- Awareness of usage patterns
- Identify addictive behaviors
- Make informed changes

## Advanced Usage

### Database Queries

Connect to database directly:

```bash
cd backend
npm run prisma:studio
```

**Custom Queries:**
```sql
-- Activities in last hour
SELECT * FROM activities 
WHERE created_at > NOW() - INTERVAL '1 hour'
ORDER BY created_at DESC;

-- Most active times
SELECT 
  EXTRACT(HOUR FROM created_at) as hour,
  COUNT(*) as count
FROM activities
GROUP BY hour
ORDER BY count DESC;

-- Domain frequency
SELECT 
  url,
  COUNT(*) as visits
FROM activities
WHERE type IN ('page_load', 'tab_change')
GROUP BY url
ORDER BY visits DESC
LIMIT 20;
```

### Exporting Data

**Via API:**
```bash
# Export all activities as JSON
curl "http://localhost:3000/api/activity?userId=USER_ID&limit=10000" > activities.json
```

**Via Database:**
```bash
# Export to CSV
psql -d visual_ai_agent -c "COPY (SELECT * FROM activities) TO STDOUT CSV HEADER" > activities.csv
```

### Integration Ideas

**Notion Integration:**
- Export daily summaries
- Create automated logs
- Track learning progress

**Slack Bot:**
- Post weekly summaries
- Alert on productivity drops
- Share insights with team

**Personal Dashboard:**
- Build custom web interface
- Real-time activity graphs
- Historical trend analysis

## Troubleshooting Common Issues

### No Activities Captured

1. Check tracking is enabled (green ● Active)
2. Verify backend is running
3. Check "Enable Backend Sync" is ON
4. Look for errors in console

### Screenshots Not Analyzing

1. Verify GEMINI_API_KEY is set
2. Check API quota hasn't been exceeded
3. Look for errors in backend logs
4. Try capturing again

### Dashboard Not Loading

1. Ensure backend is running
2. Check userId exists in storage
3. Verify database has data
4. Check browser console for errors

## Getting Help

- 📖 [Main README](../README.md)
- 🔧 [Setup Guide](../SETUP.md)
- 🚀 [Quick Start](../QUICKSTART.md)
- 🏗️ [Architecture](ARCHITECTURE.md)
- 🐛 [Report Issues](https://github.com/Ipsita-Mondal-30/Visual-AI-agent/issues)

Happy tracking! 📊
