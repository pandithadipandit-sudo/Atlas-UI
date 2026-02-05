# Atlas UI

A production-ready React component library built with TypeScript, featuring accessible, composable, and fully-typed components.

[![CI](https://github.com/your-org/atlas-ui/workflows/CI/badge.svg)](https://github.com/your-org/atlas-ui/actions)
[![npm version](https://badge.fury.io/js/%40atlas-ui%2Fcore.svg)](https://www.npmjs.com/package/@atlas-ui/core)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

## Features

✨ **TypeScript First** - Fully typed components with no `any` types  
🎨 **Storybook Integration** - Living documentation for all components  
♿ **Accessibility** - WCAG 2.1 compliant with proper ARIA attributes  
🧪 **Fully Tested** - Comprehensive test coverage with Vitest and Testing Library  
📦 **Tree-shakeable** - Import only what you need  
🎯 **Zero Dependencies** - No external dependencies (peer dependencies only)  
🔧 **Customizable** - Flexible styling with CSS variables support  
📱 **Responsive** - Mobile-first design with responsive utilities  

## Installation

```bash
npm install @atlas-ui/core
```

### Peer Dependencies

Atlas UI requires React 18 or higher:

```bash
npm install react react-dom
```

## Quick Start

```tsx
import { Button, Card, Input } from '@atlas-ui/core';
import '@atlas-ui/core/dist/styles.css';

function App() {
  return (
    <Card variant="elevated">
      <Card.Header>
        <h2>Welcome to Atlas UI</h2>
      </Card.Header>
      <Card.Body>
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          required
        />
      </Card.Body>
      <Card.Footer>
        <Button variant="primary" size="large">
          Get Started
        </Button>
      </Card.Footer>
    </Card>
  );
}
```

## Components

### Button

A versatile button component with multiple variants, sizes, and states.

```tsx
import { Button } from '@atlas-ui/core';

// Basic usage
<Button variant="primary" onClick={handleClick}>
  Click me
</Button>

// With icons
<Button
  variant="outline"
  leftIcon={<SearchIcon />}
  rightIcon={<ChevronIcon />}
>
  Search
</Button>

// Loading state
<Button isLoading>Processing...</Button>

// Sizes
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>
```

**Props:**
- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'`
- `size`: `'small' | 'medium' | 'large'`
- `isLoading`: boolean
- `fullWidth`: boolean
- `leftIcon`, `rightIcon`: ReactNode
- All standard HTML button attributes

### Card

A flexible container component with compound component pattern support.

```tsx
import { Card } from '@atlas-ui/core';

// Basic card
<Card variant="elevated">
  <Card.Header>
    <h3>Card Title</h3>
  </Card.Header>
  <Card.Body>
    <p>Card content goes here</p>
  </Card.Body>
  <Card.Footer>
    <Button>Action</Button>
  </Card.Footer>
</Card>

// Interactive card
<Card interactive onClick={handleClick}>
  <Card.Body>Clickable card content</Card.Body>
</Card>
```

**Props:**
- `variant`: `'elevated' | 'outlined' | 'filled'`
- `interactive`: boolean - adds hover effects
- `padding`: `'none' | 'small' | 'medium' | 'large'`
- All standard HTML div attributes

### Input

A comprehensive form input with label, validation, and icon support.

```tsx
import { Input } from '@atlas-ui/core';

// Basic input
<Input
  label="Username"
  placeholder="Enter username"
  required
/>

// With validation
<Input
  label="Email"
  type="email"
  error="Please enter a valid email"
/>

// With icons
<Input
  label="Search"
  leftElement={<SearchIcon />}
  rightElement={<ClearIcon />}
/>

// Success state
<Input
  label="Password"
  variant="success"
  helperText="Strong password!"
/>
```

**Props:**
- `size`: `'small' | 'medium' | 'large'`
- `variant`: `'default' | 'error' | 'success'`
- `label`: string
- `helperText`: string
- `error`: string - overrides variant
- `leftElement`, `rightElement`: ReactNode
- `fullWidth`: boolean
- `required`: boolean
- All standard HTML input attributes

## Hooks

### useToggle

A hook for managing boolean state with convenient helper functions.

```tsx
import { useToggle } from '@atlas-ui/core';

function Component() {
  const { value, toggle, setTrue, setFalse, setValue } = useToggle(false);

  return (
    <div>
      <p>Status: {value ? 'On' : 'Off'}</p>
      <button onClick={toggle}>Toggle</button>
      <button onClick={setTrue}>Turn On</button>
      <button onClick={setFalse}>Turn Off</button>
    </div>
  );
}
```

**Returns:**
- `value`: boolean - current state
- `toggle`: () => void - toggles value
- `setTrue`: () => void - sets to true
- `setFalse`: () => void - sets to false
- `setValue`: (value: boolean) => void - sets specific value

### useMediaQuery

A hook for detecting media query matches with predefined breakpoints.

```tsx
import { useMediaQuery, BREAKPOINTS } from '@atlas-ui/core';

function ResponsiveComponent() {
  const isMobile = useMediaQuery('mobile');
  const isDesktop = useMediaQuery('desktop');
  const isDarkMode = useMediaQuery('darkMode');
  const prefersReducedMotion = useMediaQuery('reducedMotion');
  
  // Custom query
  const isCustomSize = useMediaQuery('(min-width: 1500px)');

  return (
    <div>
      {isMobile ? <MobileNav /> : <DesktopNav />}
    </div>
  );
}
```

**Predefined Breakpoints:**
- `xs`, `sm`, `md`, `lg`, `xl` - Size breakpoints
- `mobile`, `tablet`, `desktop` - Device categories
- `portrait`, `landscape` - Orientation
- `touch`, `mouse` - Input method
- `darkMode`, `lightMode` - Color scheme preference
- `reducedMotion` - Accessibility preference

## Architecture & Design Decisions

### Component Structure

Each component follows a consistent folder structure:
```
Component/
├── Component.tsx       # Main component implementation
├── Component.css       # Component styles
├── Component.stories.tsx  # Storybook stories
├── Component.test.tsx  # Unit tests
├── types.ts           # TypeScript type definitions
└── index.ts          # Public API exports
```

**Rationale:**
- **Separation of concerns** - Logic, styles, tests, and types are clearly separated
- **Maintainability** - Easy to locate and modify specific aspects
- **Team collaboration** - Multiple developers can work on different aspects simultaneously
- **Testing** - Clear test organization next to implementation

### Type Safety

All components are strongly typed with no `any` types:

- **Props interfaces** extend native HTML element attributes for full compatibility
- **Discriminated unions** for variant types ensure type safety
- **Generic constraints** where needed for reusable patterns
- **Exported types** for consumer type inference

**Rationale:**
- Catch errors at compile time, not runtime
- Better IDE autocomplete and documentation
- Self-documenting code through types
- Refactoring safety across large codebases

### Styling Strategy

CSS Modules approach with vanilla CSS:

- **No inline styles** - Separation of concerns
- **BEM-like naming** - `.atlas-[component]__[element]--[modifier]`
- **CSS custom properties** - Easy theming in future
- **Minimal specificity** - Easy to override when needed

**Rationale:**
- **No build-time dependencies** for styles (no Sass/Less)
- **Predictable specificity** - No CSS-in-JS runtime overhead
- **Easy debugging** - Standard CSS developer tools work
- **Performance** - No runtime style injection

### Accessibility

All components follow WCAG 2.1 AA guidelines:

- Proper semantic HTML elements
- ARIA attributes where needed
- Keyboard navigation support
- Focus management
- Screen reader optimization
- Color contrast compliance

**Rationale:**
- Inclusive design benefits all users
- Legal compliance requirements
- Better SEO and discoverability
- Improved keyboard-only navigation

### Testing Strategy

Comprehensive test coverage with focus on user behavior:

- **Unit tests** for all components and hooks
- **Integration tests** for compound components
- **Accessibility tests** using Testing Library best practices
- **User interaction tests** with user-event library
- **Edge case coverage** for error states and boundaries

**Rationale:**
- Tests document expected behavior
- Refactoring confidence
- Regression prevention
- Living documentation of component contracts

### Compound Components

Components like Card use the compound component pattern:

```tsx
<Card>
  <Card.Header>...</Card.Header>
  <Card.Body>...</Card.Body>
  <Card.Footer>...</Card.Footer>
</Card>
```

**Rationale:**
- **Flexible composition** - Users can mix and match sections
- **Clear hierarchy** - Visual structure matches code structure
- **Implicit context** - No prop drilling needed
- **Extensibility** - Easy to add new sections

## Development

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Setup

```bash
# Clone the repository
git clone https://github.com/your-org/atlas-ui.git
cd atlas-ui

# Install dependencies
npm install
```

### Available Scripts

```bash
# Start development with Vite
npm run dev

# Run Storybook for component development
npm run storybook

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Type check
npm run type-check

# Build library for production
npm run build

# Build Storybook
npm run build-storybook
```

### Project Structure

```
atlas-ui/
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actions CI workflow
├── .storybook/             # Storybook configuration
├── src/
│   ├── components/         # All UI components
│   │   ├── Button/
│   │   ├── Card/
│   │   └── Input/
│   ├── hooks/             # Reusable React hooks
│   ├── styles/            # Global styles
│   └── index.ts           # Main entry point
├── tests/
│   └── setup.ts           # Test setup and configuration
├── package.json
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite build configuration
└── vitest.config.ts       # Test configuration
```

## Testing

We use Vitest and React Testing Library for testing:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

Tests are co-located with components:
- `Button.test.tsx` - Component tests
- `useToggle.test.ts` - Hook tests

## Continuous Integration

The project uses GitHub Actions for CI/CD:

- **Linting** - ESLint checks on every push/PR
- **Type checking** - TypeScript compilation checks
- **Testing** - Full test suite with coverage
- **Build verification** - Ensures library builds successfully
- **Storybook build** - Verifies documentation builds

## Publishing

The library is configured for npm publishing:

```bash
# Update version
npm version patch|minor|major

# Publish to npm (runs prepublishOnly script automatically)
npm publish
```

The `prepublishOnly` script ensures:
1. Code passes linting
2. Types are valid
3. All tests pass
4. Build is successful

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Contributing

We welcome contributions! Please see our contributing guidelines for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Coding Standards

- Follow the existing code style
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass
- Follow TypeScript best practices
- No `any` types allowed

## License

MIT © Atlas UI Team

## Roadmap

### Version 1.1
- [ ] Form component
- [ ] Modal/Dialog component
- [ ] Tooltip component
- [ ] useDebounce hook
- [ ] useClickOutside hook

### Version 1.2
- [ ] Toast/Notification system
- [ ] Dropdown/Select component
- [ ] Tabs component
- [ ] Theme customization system

### Version 2.0
- [ ] Advanced form validation
- [ ] Animation system
- [ ] Data table component
- [ ] Chart components

## Support

- 📖 [Documentation](https://your-storybook-url.com)
- 💬 [Discussions](https://github.com/your-org/atlas-ui/discussions)
- 🐛 [Issue Tracker](https://github.com/your-org/atlas-ui/issues)

## Acknowledgments

Built with:
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Vitest](https://vitest.dev/)
- [Storybook](https://storybook.js.org/)
- [Testing Library](https://testing-library.com/)

---

Made with ❤️ by the Atlas UI Team
# Atlas-UI
