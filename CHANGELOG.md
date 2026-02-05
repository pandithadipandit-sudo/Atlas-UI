# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-01-22

### Added

#### Components
- **Button** - Versatile button component with 5 variants (primary, secondary, outline, ghost, danger)
  - Three size options (small, medium, large)
  - Loading state with spinner animation
  - Left and right icon support
  - Full keyboard accessibility
  - Comprehensive test coverage

- **Card** - Flexible container component with compound component pattern
  - Three visual variants (elevated, outlined, filled)
  - Interactive mode with hover effects
  - Subcomponents: Card.Header, Card.Body, Card.Footer
  - Flexible padding options
  - Fully accessible and responsive

- **Input** - Form input component with full validation support
  - Multiple size options
  - Visual state variants (default, error, success)
  - Label and helper text support
  - Left and right element slots for icons
  - Built-in error handling
  - WCAG 2.1 compliant

#### Hooks
- **useToggle** - Boolean state management hook
  - Convenient toggle, setTrue, setFalse functions
  - Memoized callbacks for performance
  - Full TypeScript support

- **useMediaQuery** - Media query detection hook
  - Predefined breakpoints for common use cases
  - Custom query support
  - SSR-safe implementation
  - Browser compatibility fallbacks

#### Infrastructure
- TypeScript configuration with strict mode
- Vite build system for library bundling
- Vitest and React Testing Library setup
- Storybook 7 for component documentation
- ESLint with TypeScript rules
- GitHub Actions CI/CD pipeline
- Comprehensive test coverage

### Documentation
- Detailed README with usage examples
- Contributing guidelines
- Component API documentation
- Architecture decision documentation
- Storybook stories for all components

## [Unreleased]

### Planned
- Form component
- Modal/Dialog component
- Tooltip component
- Additional hooks (useDebounce, useClickOutside)
- Theme customization system
