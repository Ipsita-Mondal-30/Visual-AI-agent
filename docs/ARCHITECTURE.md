# Architecture Documentation

## System Overview

Visual AI Agent is a full-stack browser activity monitoring system with three main layers:

1. **Client Layer** (Chrome Extension)
2. **API Layer** (Express Backend)
3. **Data Layer** (PostgreSQL + AI Services)

## Component Architecture

### Chrome Extension

```
┌─────────────────────────────────────────┐
│         Chrome Extension                │
├─────────────────────────────────────────┤
│                                         │
│  ┌───────────────────────────────┐    │
│  │     Content Script            │    │
│  │  - DOM event listeners        │    │
│  │  - Activity capture           │    │
│  │  - Sensitive field filtering  │    │
│  │  - Event batching (5s)        │    │
│  └───────────────────────────────┘    │
│              ↓                          │
│  ┌───────────────────────────────┐    │
│  │   Background Service Worker   │    │
│  │  - Event aggregation          │    │
│  │  - API communication          │    │
│  │  - Screenshot capture         │    │
│  │  - Tab monitoring             │    │
│  └───────────────────────────────┘    │
│              ↓                          │
│  ┌───────────────────────────────┐    │
│  │      Popup UI (React)         │    │
│  │  - Status display             │    │
│  │  - Settings management        │    │
│  │  - Dashboard view             │    │
│  └───────────────────────────────┘    │
│                                         │
└─────────────────────────────────────────┘
```

### Backend API

```
┌─────────────────────────────────────────┐
│          Express Server                 │
├─────────────────────────────────────────┤
│                                         │
│  ┌───────────────────────────────┐    │
│  │         Routes                │    │
│  │  - /api/events               │    │
│  │  - /api/screenshots          │    │
│  │  - /api/activity             │    │
│  │  - /api/summary              │    │
│  └───────────────────────────────┘    │
│              ↓                          │
│  ┌───────────────────────────────┐    │
│  │       Controllers             │    │
│  │  - Request validation         │    │
│  │  - Business logic             │    │
│  │  - Response formatting        │    │
│  └───────────────────────────────┘    │
│              ↓                          │
│  ┌───────────────────────────────┐    │
│  │        Services               │    │
│  │  - AI analysis                │    │
│  │  - Data processing            │    │
│  │  - File storage               │    │
│  └───────────────────────────────┘    │
│              ↓                          │
│  ┌───────────────────────────────┐    │
│  │      Prisma ORM               │    │
│  │  - Type-safe queries          │    │
│  │  - Migrations                 │    │
│  │  - Schema management          │    │
│  └───────────────────────────────┘    │
│                                         │
└─────────────────────────────────────────┘
```

## Data Flow

### Activity Tracking Flow

```
User Action (click, scroll, etc.)
    ↓
Content Script captures event
    ↓
Filter sensitive fields
    ↓
Add to batch buffer
    ↓
Every 5 seconds OR 50 events
    ↓
Send batch to Service Worker
    ↓
Service Worker validates tracking enabled
    ↓
Send to Backend API (/api/events)
    ↓
Controller validates request
    ↓
Create/Get User
    ↓
Store activities in database
    ↓
Return success response
```

### Screenshot Analysis Flow

```
User clicks "Capture Screenshot"
    ↓
Service Worker captures visible tab
    ↓
Send to Backend API (/api/screenshots)
    ↓
Controller receives data
    ↓
Save image to disk
    ↓
Send to Gemini Vision API
    ↓
Receive AI description
    ↓
Store metadata + description in database
    ↓
Return success + AI description
```

### AI Summary Generation Flow

```
User requests summary
    ↓
GET /api/summary?userId=X&days=7
    ↓
Query activities from last N days
    ↓
Query screenshots with descriptions
    ↓
Aggregate and format data
    ↓
Send to Gemini API with prompt
    ↓
Receive generated summary
    ↓
Return to user
```

## Database Schema

```sql
-- Users table
users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Activities table
activities (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  type VARCHAR,              -- click, scroll, keyboard, etc.
  url TEXT,
  title VARCHAR,
  element VARCHAR,
  metadata JSONB,            -- Flexible JSON storage
  created_at TIMESTAMP,
  
  INDEX (user_id),
  INDEX (created_at),
  INDEX (type)
)

-- Screenshots table
screenshots (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  url TEXT,
  title VARCHAR,
  image_url VARCHAR,         -- Path to stored image
  ai_description TEXT,       -- AI-generated analysis
  metadata JSONB,
  created_at TIMESTAMP,
  
  INDEX (user_id),
  INDEX (created_at)
)
```

## Security Architecture

### Data Privacy

1. **Input Filtering**
   - Check input type (password, email, etc.)
   - Check name attribute (password, credit, etc.)
   - Check autocomplete attribute
   - Skip sensitive form fields

2. **Data Sanitization**
   - Remove PII before storage
   - Hash sensitive URLs if needed
   - Validate all inputs

3. **Access Control**
   - User-scoped data queries
   - JWT authentication (ready)
   - CORS configuration

### API Security

```
Request
  ↓
CORS Check
  ↓
Content-Type validation
  ↓
Request size limit (50MB)
  ↓
[Future: JWT validation]
  ↓
Input validation
  ↓
Controller logic
  ↓
Response
```

## AI Integration

### Gemini Vision API

**Screenshot Analysis:**
```typescript
Input: Base64 image + context
Prompt: Analyze screenshot, describe activity
Output: 2-3 sentence description
```

**Activity Summary:**
```typescript
Input: Activity data + screenshot descriptions
Prompt: Generate comprehensive summary
Output: 3-4 paragraph analysis
```

## Performance Considerations

### Extension Performance

- Event batching (5 seconds)
- Debounced scroll tracking
- Efficient DOM queries
- Minimal storage usage

### Backend Performance

- Database indexing on common queries
- Connection pooling (Prisma)
- Async/await for non-blocking I/O
- Image compression for screenshots

### Scalability

**Current Limits:**
- Single server deployment
- File-based image storage
- Synchronous AI calls

**Future Improvements:**
- Load balancing
- S3/Cloud storage for images
- Queue-based AI processing
- Redis caching
- Horizontal scaling

## Technology Decisions

### Why Manifest V3?
- Future-proof (V2 deprecated)
- Better security model
- Service workers for background

### Why Prisma?
- Type-safe database queries
- Easy migrations
- Great developer experience

### Why PostgreSQL?
- JSONB support for flexible data
- Strong relational model
- Mature and reliable

### Why Gemini?
- Vision API for screenshots
- Cost-effective
- Good performance

## Deployment Architecture

```
┌─────────────────────────────────────────┐
│         Chrome Web Store                │
│      (Extension Distribution)           │
└─────────────────────────────────────────┘
              ↓ HTTPS
┌─────────────────────────────────────────┐
│          Load Balancer                  │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│       Backend Servers (Node.js)         │
│           (Multiple instances)          │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│      PostgreSQL Database                │
│        (Primary + Replicas)             │
└─────────────────────────────────────────┘
              +
┌─────────────────────────────────────────┐
│       Cloud Storage (S3/GCS)            │
│        (Screenshot storage)             │
└─────────────────────────────────────────┘
              +
┌─────────────────────────────────────────┐
│         Gemini API                      │
│       (AI Analysis)                     │
└─────────────────────────────────────────┘
```

## Error Handling

### Extension
- Graceful degradation if backend unavailable
- Retry logic for failed API calls
- Local storage fallback

### Backend
- Try-catch on all async operations
- Detailed error logging
- User-friendly error messages
- HTTP status codes

## Monitoring & Logging

### What to Monitor
- API response times
- Error rates
- Database query performance
- AI API usage and costs
- Extension install/uninstall rates

### Logging Strategy
- Development: Verbose console logs
- Production: Structured JSON logs
- Error tracking (Sentry, etc.)
- Usage analytics

## Future Architecture Considerations

1. **Microservices**: Split into separate services
2. **GraphQL**: Replace REST API
3. **WebSockets**: Real-time updates
4. **Edge Computing**: Process data closer to users
5. **Federated Learning**: Privacy-preserving AI
