# Contributing to Atlas UI

Thank you for your interest in contributing to Atlas UI! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and constructive in all interactions. We're building a welcoming community.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/atlas-ui.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Workflow

### Running the Project

```bash
# Start Storybook for component development
npm run storybook

# Run tests in watch mode
npm run test:watch

# Run linter
npm run lint
```

### Making Changes

1. **Write Tests First** - Follow TDD principles when possible
2. **Update Types** - Ensure TypeScript types are accurate
3. **Add Stories** - Create Storybook stories for new components
4. **Update Docs** - Document new features in README

### Component Checklist

When creating a new component, ensure:

- [ ] Component implementation in `Component.tsx`
- [ ] TypeScript types in `types.ts`
- [ ] Styles in `Component.css` (no inline styles)
- [ ] Unit tests in `Component.test.tsx`
- [ ] Storybook stories in `Component.stories.tsx`
- [ ] Index file with exports
- [ ] Accessibility (ARIA, keyboard nav)
- [ ] Responsive design
- [ ] Documentation in README

### Code Style

- Use TypeScript strict mode
- No `any` types
- Follow existing naming conventions
- Use functional components with hooks
- Prefer named exports
- Add JSDoc comments for public APIs

### Commit Messages

Follow conventional commits:

```
feat: add new Button variant
fix: correct Input focus behavior
docs: update README with examples
test: add tests for Card component
refactor: simplify useToggle implementation
```

## Testing

- Write tests using Vitest and Testing Library
- Focus on user behavior, not implementation details
- Aim for high coverage
- Test accessibility features

```bash
# Run tests
npm test

# Generate coverage
npm run test:coverage
```

## Pull Request Process

1. Update documentation
2. Ensure all tests pass
3. Run linter and fix issues
4. Update CHANGELOG.md
5. Create PR with clear description
6. Link related issues

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing performed
- [ ] Storybook stories added/updated

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings
```

## Questions?

Open a discussion or issue if you need help!
