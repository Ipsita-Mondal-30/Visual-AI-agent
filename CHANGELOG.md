# Changelog

All notable changes to Visual AI Agent will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-07-31

### Added

#### Chrome Extension
- Chrome Extension Manifest V3 implementation
- TypeScript support with strict type checking
- React-based popup UI with Tailwind CSS
- Background service worker for event handling
- Content script for activity tracking
- Activity tracking features:
  - Tab change detection
  - URL and page title tracking
  - Mouse click monitoring (non-sensitive)
  - Scroll behavior tracking
  - Keyboard interaction monitoring (filtered)
  - Event batching (5-second intervals)
- Screenshot capture functionality
  - On-demand capture via button
  - Visible tab capture API integration
- Settings panel with:
  - Backend API URL configuration
  - Enable/disable backend sync toggle
  - Real-time sync status
- Dashboard view displaying:
  - Total events captured
  - Events today and this week
  - Top visited sites
  - Activity breakdown by type
  - AI-generated summaries
  - Recent activity timeline
- Privacy features:
  - Sensitive field filtering (passwords, credit cards)
  - Input type validation
  - Name attribute checking
  - Autocomplete attribute validation

#### Backend API
- Express.js server with TypeScript
- RESTful API endpoints:
  - `POST /api/events` - Receive activity events
  - `POST /api/screenshots` - Upload screenshots
  - `GET /api/activity` - Retrieve activity history
  - `GET /api/activity/stats` - Activity statistics
  - `GET /api/summary` - AI-generated summary
- CORS configuration for Chrome extension
- Request validation and error handling
- File upload handling for screenshots
- User management system
- Activity controller with filtering and pagination
- Screenshot processing and storage

#### Database
- PostgreSQL database integration
- Prisma ORM setup with:
  - Type-safe queries
  - Migration system
  - Schema generation
- Database models:
  - Users table
  - Activities table with JSONB metadata
  - Screenshots table with AI descriptions
- Indexed queries for performance
- Cascade delete relationships

#### AI Integration
- Google Gemini Vision API integration
- Screenshot analysis and description generation
- Activity pattern analysis
- Intelligent browsing summaries
- Context-aware AI prompts
- Error handling for AI API failures

#### Documentation
- Comprehensive README with:
  - Project overview
  - Architecture diagrams
  - Feature descriptions
  - Tech stack details
  - Installation instructions
  - API documentation
  - Security guidelines
- SETUP.md with detailed setup instructions
- QUICKSTART.md for rapid deployment
- ARCHITECTURE.md with system design details
- CONTRIBUTING.md with contribution guidelines
- API endpoint documentation
- Environment variable reference

#### Development Tools
- Automated setup script (`scripts/setup.sh`)
- Development script for parallel services (`scripts/dev.sh`)
- Root package.json with convenience scripts
- Webpack configuration for extension bundling
- Nodemon for backend hot-reload
- TypeScript configurations for both frontend and backend
- Tailwind CSS setup with custom theme

#### Security
- Input validation on all endpoints
- Sensitive data filtering in content script
- CORS protection
- JWT secret configuration (ready for implementation)
- Environment variable management
- .gitignore for sensitive files

### Project Structure
```
visual-ai-agent/
├── extension/          # Chrome Extension
├── backend/           # Express Backend
├── docs/              # Documentation
├── scripts/           # Setup & Dev scripts
├── README.md          # Main documentation
├── SETUP.md           # Setup guide
├── QUICKSTART.md      # Quick start guide
├── CONTRIBUTING.md    # Contribution guidelines
├── CHANGELOG.md       # This file
└── LICENSE            # MIT License
```

### Technical Details

**Frontend Technologies:**
- Chrome Extension Manifest V3
- TypeScript 5.4+
- React 18.2+
- Tailwind CSS 3.4+
- Webpack 5

**Backend Technologies:**
- Node.js 20+
- Express.js 4.19+
- TypeScript 5.4+
- Prisma ORM 5.13+
- PostgreSQL 14+

**AI Integration:**
- Google Gemini Vision API
- Vision model: gemini-1.5-flash

**Development Tools:**
- ts-node for TypeScript execution
- nodemon for hot reload
- Prisma Studio for database GUI
- ESLint ready (future)
- Jest ready (future)

## [Unreleased]

### Planned Features
- User authentication UI
- Dashboard web application
- Activity visualization charts
- Export functionality (CSV, JSON)
- Firefox extension support
- WebSocket real-time updates
- Redis caching layer
- Unit and integration tests
- CI/CD pipeline
- Docker support
- Kubernetes deployment configs

### Known Issues
- No user authentication UI (backend ready)
- No automated tests
- Local-only deployment
- Screenshots stored on disk (not cloud)
- Synchronous AI processing

### Future Improvements
- Multi-user support with login
- Cloud storage for screenshots
- Async AI processing queue
- Activity categories and tagging
- Custom tracking rules
- Time tracking per website
- Productivity scoring
- Browser session analytics
- Mobile companion app
- Slack/Discord notifications
- API rate limiting
- Monitoring and analytics dashboard

---

## Version History

- **1.0.0** (2026-07-31) - Initial release with core functionality

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to contribute to this project.

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.
