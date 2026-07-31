# Contributing to Visual AI Agent

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/Visual-AI-agent.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Follow the setup instructions in [SETUP.md](SETUP.md)

## Development Workflow

### Making Changes

1. Make your changes in your feature branch
2. Write clear, concise commit messages
3. Test your changes thoroughly
4. Update documentation if needed

### Commit Message Format

Use descriptive commit messages:

```
feat: Add activity filtering by date range
fix: Resolve screenshot capture timeout issue
docs: Update API documentation
refactor: Improve event batching logic
test: Add unit tests for API client
```

### Code Style

#### TypeScript/JavaScript
- Use TypeScript for all new code
- Follow existing code style
- Use meaningful variable names
- Add comments for complex logic
- Prefer `const` over `let`

#### React Components
- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use TypeScript interfaces for props

#### Backend
- Follow RESTful API conventions
- Add input validation
- Handle errors properly
- Use async/await for promises

### Testing

Before submitting:
- Test the extension in Chrome
- Test API endpoints
- Verify database operations
- Check for console errors

## Pull Request Process

1. Update documentation for any changed functionality
2. Ensure your code follows the project style
3. Test thoroughly
4. Update the README if needed
5. Submit your pull request with:
   - Clear description of changes
   - Link to any related issues
   - Screenshots (if UI changes)

### PR Title Format

```
[Type] Brief description

Types: Feature, Fix, Docs, Refactor, Test, Chore
```

Examples:
- `[Feature] Add export activity data functionality`
- `[Fix] Resolve memory leak in content script`
- `[Docs] Add deployment guide`

## Areas for Contribution

### High Priority
- [ ] User authentication system
- [ ] Dashboard web application
- [ ] Activity visualization charts
- [ ] Export functionality
- [ ] Firefox extension support

### Medium Priority
- [ ] Unit and integration tests
- [ ] Performance optimizations
- [ ] Better error handling
- [ ] Internationalization (i18n)
- [ ] Dark/light theme toggle

### Low Priority
- [ ] Additional AI providers (OpenAI, Anthropic)
- [ ] Custom tracking rules
- [ ] Browser session analytics
- [ ] Mobile companion app

## Bug Reports

When reporting bugs, please include:

1. **Description**: Clear description of the issue
2. **Steps to reproduce**: How to trigger the bug
3. **Expected behavior**: What should happen
4. **Actual behavior**: What actually happens
5. **Environment**:
   - OS and version
   - Chrome version
   - Extension version
   - Backend version
6. **Screenshots**: If applicable
7. **Logs**: Console errors or backend logs

## Feature Requests

For feature requests, please include:

1. **Use case**: Why is this feature needed?
2. **Proposed solution**: How should it work?
3. **Alternatives considered**: Other approaches
4. **Additional context**: Screenshots, mockups, etc.

## Code Review

All submissions require review. We'll:
- Check code quality
- Verify functionality
- Ensure documentation is updated
- Test in different scenarios
- Provide constructive feedback

## Security

If you discover a security vulnerability:
- **DO NOT** open a public issue
- Email the maintainers directly
- Provide details and reproduction steps
- Allow time for a fix before disclosure

## Questions?

- Check existing issues and discussions
- Review documentation
- Ask in GitHub Discussions
- Open an issue with the "question" label

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing! 🎉
