# UI Testing POC - TypeScript & Playwright

A comprehensive Proof of Concept for UI testing using TypeScript and Playwright, demonstrating various testing patterns and best practices.

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Running Tests](#running-tests)
- [Test Examples](#test-examples)
- [Configuration](#configuration)
- [Best Practices](#best-practices)
- [Resources](#resources)

## ✨ Features

- **TypeScript Support**: Full TypeScript integration with type safety
- **Multi-Browser Testing**: Test across Chromium, Firefox, and WebKit
- **Mobile Testing**: Test mobile viewports (iOS Safari, Android Chrome)
- **API Testing**: REST API testing capabilities
- **Advanced Patterns**: Screenshots, network interception, offline mode, and more
- **Parallel Execution**: Run tests in parallel for faster execution
- **Rich Reporting**: HTML reports with screenshots and videos
- **CI/CD Ready**: Configured for continuous integration

## 🔧 Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

## 📦 Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Install Playwright browsers:**

```bash
npx playwright install
```

This will download Chromium, Firefox, and WebKit browsers needed for testing.

## 📁 Project Structure

```
UI_POC/
├── tests/
│   ├── example.spec.ts      # Basic Playwright examples
│   ├── forms.spec.ts         # Form interaction tests
│   ├── api.spec.ts           # API testing examples
│   └── advanced.spec.ts      # Advanced patterns and features
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies and scripts
└── README.md               # This file
```

## 🚀 Running Tests

### Basic Commands

```bash
# Run all tests (headless)
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests in UI mode (interactive)
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Run specific browser tests
npm run test:chromium
npm run test:firefox
npm run test:webkit

# View HTML report
npm run report

# Generate test code using codegen
npm run codegen
```

### Run Specific Test Files

```bash
# Run a specific test file
npx playwright test tests/example.spec.ts

# Run tests matching a pattern
npx playwright test tests/forms

# Run a specific test by name
npx playwright test -g "has title"
```

### Advanced Options

```bash
# Run in specific browser
npx playwright test --project=chromium

# Run with multiple workers
npx playwright test --workers=4

# Run with trace enabled
npx playwright test --trace=on

# Update snapshots
npx playwright test --update-snapshots
```

## 📝 Test Examples

### 1. Basic Tests (`example.spec.ts`)
- Page navigation
- Title verification
- Link clicking
- Search functionality

### 2. Form Tests (`forms.spec.ts`)
- Input field interactions
- Checkbox operations
- Todo list management
- Element deletion

### 3. API Tests (`api.spec.ts`)
- GET requests
- POST requests
- PUT requests
- DELETE requests
- Header validation

### 4. Advanced Tests (`advanced.spec.ts`)
- Screenshot capture
- Network response handling
- Multiple pages/tabs
- Custom viewport sizes
- Geolocation testing
- Network interception
- Offline mode simulation
- Authentication handling

## ⚙️ Configuration

### Playwright Configuration (`playwright.config.ts`)

Key configuration options:

- **Test Directory**: `./tests`
- **Parallel Execution**: Enabled
- **Retries**: 2 retries on CI, 0 locally
- **Reporters**: HTML, List, and JSON
- **Screenshots**: On failure
- **Videos**: Retained on failure
- **Trace**: On first retry

### Browser Projects

The configuration includes:
- Desktop: Chromium, Firefox, WebKit
- Mobile: Pixel 5 (Chrome), iPhone 12 (Safari)

You can enable/disable projects in `playwright.config.ts`.

### TypeScript Configuration (`tsconfig.json`)

- Target: ES2022
- Strict mode enabled
- Types: Node.js and Playwright
- Module resolution: Node

## 🎯 Best Practices

1. **Use Descriptive Test Names**: Make test names clear and self-documenting
2. **Page Object Model**: Consider implementing POM for larger projects
3. **Wait Strategies**: Use Playwright's auto-waiting instead of hardcoded timeouts
4. **Selectors**: Prefer user-facing attributes (role, label, text) over CSS/XPath
5. **Test Isolation**: Each test should be independent
6. **Test Data**: Use factories or fixtures for test data
7. **Cleanup**: Clean up test data after tests
8. **Screenshots**: Use screenshots for debugging failures
9. **Traces**: Enable traces for CI/CD debugging

## 📚 Writing Your Own Tests

### Basic Test Structure

```typescript
import { test, expect } from '@playwright/test';

test.describe('My Feature', () => {
  test('should do something', async ({ page }) => {
    // Navigate to page
    await page.goto('https://example.com');
    
    // Interact with elements
    await page.click('button');
    
    // Make assertions
    await expect(page.locator('.result')).toHaveText('Expected');
  });
});
```

### Common Locator Strategies

```typescript
// By role (recommended)
page.getByRole('button', { name: 'Submit' })

// By label
page.getByLabel('Email')

// By placeholder
page.getByPlaceholder('Enter your name')

// By text
page.getByText('Click me')

// By test ID
page.getByTestId('submit-button')

// CSS selector
page.locator('.my-class')
```

## 🔍 Debugging Tests

### Visual Debugging

```bash
# Open Playwright Inspector
npx playwright test --debug

# Run in headed mode
npx playwright test --headed

# Use UI mode
npx playwright test --ui
```

### Trace Viewer

When tests fail with traces enabled:

```bash
npx playwright show-trace trace.zip
```

### Console Output

Add console logs in tests:

```typescript
test('debug test', async ({ page }) => {
  console.log('Current URL:', page.url());
});
```

## 🌐 Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Selectors Guide](https://playwright.dev/docs/selectors)
- [TypeScript with Playwright](https://playwright.dev/docs/test-typescript)

## 🤝 Contributing

Feel free to extend this POC with:
- Additional test examples
- Custom fixtures
- Page Object Models
- Visual regression testing
- Accessibility testing
- Performance testing

## 👤 Author

**Lohit K**

## 📄 License

MIT License - feel free to use this POC for learning and reference.

---

**Happy Testing! 🎭**

