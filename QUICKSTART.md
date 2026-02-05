# Quick Start Guide - Atlas UI

## Installation

```bash
# Navigate to your project
cd "Atlas UI"

# Install all dependencies
npm install
```

## Development Commands

### 1. Start Storybook (Recommended for Component Development)
```bash
npm run storybook
```
This opens Storybook at `http://localhost:6006` where you can:
- Browse all components
- View interactive examples
- Test different props and states
- Read component documentation

### 2. Run Tests
```bash
# Run all tests once
npm test

# Run tests in watch mode (recommended during development)
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### 3. Lint and Type Check
```bash
# Run linter
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Type check without building
npm run type-check
```

### 4. Build the Library
```bash
# Build for production
npm run build

# Output will be in /dist folder
```

## Project Structure Overview

```
Atlas UI/
├── src/
│   ├── components/          # All UI components
│   │   ├── Button/         # Button component
│   │   │   ├── Button.tsx          # Component implementation
│   │   │   ├── Button.css          # Component styles
│   │   │   ├── Button.test.tsx     # Unit tests
│   │   │   ├── Button.stories.tsx  # Storybook stories
│   │   │   ├── types.ts            # TypeScript types
│   │   │   └── index.ts            # Public exports
│   │   ├── Card/           # Card component (same structure)
│   │   └── Input/          # Input component (same structure)
│   │
│   ├── hooks/              # Custom React hooks
│   │   ├── useToggle.ts
│   │   ├── useMediaQuery.ts
│   │   └── tests for each hook
│   │
│   ├── styles/             # Global styles
│   │   └── global.css
│   │
│   ├── index.ts            # Main entry point (public API)
│   └── Demo.tsx            # Demo application
│
├── .storybook/             # Storybook configuration
├── .github/workflows/      # CI/CD pipelines
└── tests/                  # Test setup and utilities
```

## Using Components

### Import components in your project:

```tsx
import { Button, Card, Input } from './src/index';
import './src/styles/global.css';

function App() {
  return (
    <Card>
      <Card.Header>
        <h2>My App</h2>
      </Card.Header>
      <Card.Body>
        <Input label="Email" type="email" />
      </Card.Body>
      <Card.Footer>
        <Button variant="primary">Submit</Button>
      </Card.Footer>
    </Card>
  );
}
```

## Next Steps

1. **Explore Storybook** - Run `npm run storybook` to see all components
2. **Read the README** - Check `README.md` for detailed documentation
3. **Run Tests** - Execute `npm test` to see the test suite
4. **Build the Library** - Try `npm run build` to create production bundle

## Common Tasks

### Adding a New Component

1. Create folder: `src/components/YourComponent/`
2. Add these files:
   - `YourComponent.tsx` - Implementation
   - `YourComponent.css` - Styles
   - `YourComponent.test.tsx` - Tests
   - `YourComponent.stories.tsx` - Storybook stories
   - `types.ts` - TypeScript interfaces
   - `index.ts` - Exports
3. Export from `src/components/index.ts`
4. Export from `src/index.ts` (main entry)

### Running CI Checks Locally

Before pushing, run these commands to ensure CI will pass:

```bash
npm run lint        # Check code style
npm run type-check  # Check TypeScript types
npm test            # Run test suite
npm run build       # Verify build works
```

## Troubleshooting

### Dependencies Not Installing?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tests Failing?
```bash
# Clear test cache
npm run test -- --clearCache
npm test
```

### Build Errors?
```bash
# Clean build and retry
rm -rf dist
npm run build
```

## Resources

- 📖 Full README: `README.md`
- 🤝 Contributing Guide: `CONTRIBUTING.md`
- 📝 Changelog: `CHANGELOG.md`
- 📜 License: `LICENSE`

## Getting Help

If you encounter issues:
1. Check the README.md for detailed documentation
2. Look at existing component implementations for patterns
3. Review test files for usage examples
4. Open an issue on GitHub

---

Happy coding! 🚀
