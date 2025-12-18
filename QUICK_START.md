# Quick Start Guide

Get up and running with the UI Testing POC in minutes!

## 🚀 Quick Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Install Playwright Browsers

```bash
npx playwright install
```

### Step 3: Run Your First Test

```bash
npm test
```

## 🎯 What's Included

Your POC includes:

### Test Files
- `tests/example.spec.ts` - Basic navigation, clicking, searching
- `tests/forms.spec.ts` - Form interactions, checkboxes, input fields
- `tests/api.spec.ts` - REST API testing (GET, POST, PUT, DELETE)
- `tests/advanced.spec.ts` - Screenshots, network mocking, offline mode
- `tests/example-with-helpers.spec.ts` - Using helper functions

### Helper Utilities
- `tests/helpers/test-helpers.ts` - Reusable helper functions
- `tests/fixtures/test-fixtures.ts` - Custom test fixtures

## 📊 View Test Results

After running tests, view the HTML report:

```bash
npm run report
```

## 🎭 Interactive Testing

### UI Mode (Recommended for Beginners)

```bash
npm run test:ui
```

This opens an interactive UI where you can:
- See all your tests
- Run tests with one click
- Watch tests execute
- Debug failures

### Debug Mode

```bash
npm run test:debug
```

Pauses test execution and opens Playwright Inspector for step-by-step debugging.

## 💡 Try These Commands

```bash
# See the browser while tests run
npm run test:headed

# Run only one test file
npx playwright test tests/example.spec.ts

# Run a specific test by name
npx playwright test -g "has title"

# Run tests in Chrome only
npm run test:chromium
```

## 🔧 Common Workflows

### 1. Writing a New Test

Create a new file in the `tests/` folder:

```typescript
import { test, expect } from '@playwright/test';

test('my new test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

### 2. Recording a Test (Code Generator)

```bash
npm run codegen https://example.com
```

This opens a browser and records your actions as test code!

### 3. Debugging a Failing Test

```bash
npx playwright test tests/example.spec.ts --debug
```

## 📚 Next Steps

1. ✅ Run `npm install` and `npx playwright install`
2. ✅ Run `npm test` to see tests in action
3. ✅ Run `npm run test:ui` to explore tests interactively
4. ✅ Try `npm run codegen` to record your own test
5. ✅ Read the full README.md for detailed documentation

## ❓ Troubleshooting

### Tests fail to run?
- Make sure you ran `npx playwright install`
- Check that you have Node.js v18 or higher: `node --version`

### Browsers not installing?
Try installing specific browsers:
```bash
npx playwright install chromium
```

### Need help?
Check the [Playwright Documentation](https://playwright.dev)

---

**Happy Testing! 🎭**

