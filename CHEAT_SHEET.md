# Playwright Cheat Sheet

Quick reference for common Playwright operations and patterns.

## 🎯 Locators

### Recommended (User-facing)
```typescript
// By role (best for accessibility)
page.getByRole('button', { name: 'Submit' })
page.getByRole('heading', { name: 'Welcome' })
page.getByRole('link', { name: 'About' })
page.getByRole('textbox', { name: 'Email' })

// By label (forms)
page.getByLabel('Email address')
page.getByLabel('Password')

// By placeholder
page.getByPlaceholder('Enter your email')

// By text content
page.getByText('Click me')
page.getByText(/Welcome/i) // Case insensitive

// By test ID
page.getByTestId('submit-button')
```

### CSS/XPath (when needed)
```typescript
page.locator('button.primary')
page.locator('#username')
page.locator('//button[text()="Submit"]')
```

## 🖱️ Actions

### Navigation
```typescript
await page.goto('https://example.com')
await page.goBack()
await page.goForward()
await page.reload()
```

### Clicks
```typescript
await page.click('button')
await page.dblclick('button')
await page.locator('button').click()
await page.locator('button').click({ force: true }) // Bypass checks
await page.locator('button').click({ button: 'right' }) // Right-click
```

### Input
```typescript
// Fill input (clears first)
await page.fill('#email', 'test@example.com')

// Type (simulates typing)
await page.type('#email', 'test@example.com')

// Press keys
await page.press('#email', 'Enter')
await page.keyboard.press('Control+A')
```

### Select
```typescript
// Select dropdown option
await page.selectOption('select#country', 'USA')
await page.selectOption('select', { label: 'United States' })
await page.selectOption('select', { value: 'us' })
await page.selectOption('select', { index: 0 })
```

### Checkboxes & Radio
```typescript
await page.check('input[type="checkbox"]')
await page.uncheck('input[type="checkbox"]')
await page.setChecked('input[type="checkbox"]', true)
```

### Upload Files
```typescript
await page.setInputFiles('input[type="file"]', 'path/to/file.pdf')
await page.setInputFiles('input[type="file"]', [
  'file1.pdf',
  'file2.pdf'
])
```

### Hover
```typescript
await page.hover('button')
```

### Scroll
```typescript
// Scroll element into view
await page.locator('footer').scrollIntoViewIfNeeded()

// Manual scroll
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
```

## ✅ Assertions

### Visibility
```typescript
await expect(page.locator('.success')).toBeVisible()
await expect(page.locator('.error')).toBeHidden()
await expect(page.locator('.loading')).not.toBeVisible()
```

### Text Content
```typescript
await expect(page.locator('h1')).toHaveText('Welcome')
await expect(page.locator('h1')).toContainText('Welcome')
await expect(page.locator('.items')).toHaveText(['Item 1', 'Item 2'])
```

### Attributes
```typescript
await expect(page.locator('button')).toHaveAttribute('disabled')
await expect(page.locator('a')).toHaveAttribute('href', '/about')
await expect(page.locator('input')).toHaveValue('test@example.com')
```

### Page
```typescript
await expect(page).toHaveTitle('Home Page')
await expect(page).toHaveTitle(/Home/)
await expect(page).toHaveURL('https://example.com')
await expect(page).toHaveURL(/example\.com/)
```

### Count
```typescript
await expect(page.locator('li')).toHaveCount(5)
```

### CSS/Classes
```typescript
await expect(page.locator('button')).toHaveClass('active')
await expect(page.locator('button')).toHaveClass(/active/)
```

### Checkbox/Radio
```typescript
await expect(page.locator('input')).toBeChecked()
await expect(page.locator('input')).not.toBeChecked()
```

### Disabled/Enabled
```typescript
await expect(page.locator('button')).toBeDisabled()
await expect(page.locator('button')).toBeEnabled()
```

## ⏱️ Waits

### Wait for Elements
```typescript
// Auto-waiting (built-in)
await page.click('button') // Waits automatically

// Explicit waits
await page.waitForSelector('.item')
await page.waitForSelector('.item', { state: 'visible' })
await page.waitForSelector('.item', { state: 'hidden' })
await page.waitForSelector('.item', { state: 'attached' })
```

### Wait for Navigation
```typescript
await page.waitForLoadState('networkidle')
await page.waitForLoadState('domcontentloaded')
await page.waitForLoadState('load')
```

### Wait for Response
```typescript
const responsePromise = page.waitForResponse('**/api/data')
await page.click('button')
const response = await responsePromise
```

### Wait for Function
```typescript
await page.waitForFunction(() => window.innerWidth < 768)
await page.waitForFunction(() => document.querySelectorAll('.item').length > 5)
```

### Wait for Timeout
```typescript
await page.waitForTimeout(1000) // Not recommended, use sparingly
```

## 🌐 Network

### Intercept & Mock
```typescript
// Mock API response
await page.route('**/api/users', route => {
  route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ users: [] })
  })
})

// Block requests
await page.route('**/*.{png,jpg,jpeg}', route => route.abort())

// Modify request
await page.route('**/api/**', route => {
  route.continue({
    headers: {
      ...route.request().headers(),
      'Authorization': 'Bearer token'
    }
  })
})
```

### API Testing
```typescript
const response = await page.request.get('https://api.example.com/users')
expect(response.ok()).toBeTruthy()
const data = await response.json()

await page.request.post('https://api.example.com/users', {
  data: { name: 'John' }
})
```

## 📸 Screenshots & Videos

```typescript
// Page screenshot
await page.screenshot({ path: 'screenshot.png' })
await page.screenshot({ path: 'screenshot.png', fullPage: true })

// Element screenshot
await page.locator('header').screenshot({ path: 'header.png' })

// Videos are configured in playwright.config.ts
```

## 🎭 Multiple Contexts

### Multiple Pages/Tabs
```typescript
const context = await browser.newContext()
const page1 = await context.newPage()
const page2 = await context.newPage()

// Switch between pages
await page1.bringToFront()
```

### Handle Popups
```typescript
const [popup] = await Promise.all([
  page.waitForEvent('popup'),
  page.click('a[target="_blank"]')
])
await popup.waitForLoadState()
```

## 🍪 Storage

### Cookies
```typescript
// Get cookies
const cookies = await page.context().cookies()

// Set cookie
await page.context().addCookies([{
  name: 'session',
  value: 'abc123',
  domain: 'example.com',
  path: '/'
}])

// Clear cookies
await page.context().clearCookies()
```

### Local Storage
```typescript
// Get
const value = await page.evaluate(() => localStorage.getItem('key'))

// Set
await page.evaluate(() => localStorage.setItem('key', 'value'))

// Clear
await page.evaluate(() => localStorage.clear())
```

## 🔧 Page Configuration

### Viewport
```typescript
await page.setViewportSize({ width: 1280, height: 720 })
```

### Geolocation
```typescript
await context.grantPermissions(['geolocation'])
await context.setGeolocation({ latitude: 37.7749, longitude: -122.4194 })
```

### Offline Mode
```typescript
await context.setOffline(true)
await context.setOffline(false)
```

### Timezone
```typescript
const context = await browser.newContext({
  timezoneId: 'America/New_York'
})
```

### Locale
```typescript
const context = await browser.newContext({
  locale: 'de-DE'
})
```

## 🎨 Test Organization

### Describe & Test
```typescript
test.describe('Feature', () => {
  test('should work', async ({ page }) => {
    // test code
  })
})
```

### Hooks
```typescript
test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test.afterEach(async ({ page }) => {
  // cleanup
})

test.beforeAll(async () => {
  // setup once
})

test.afterAll(async () => {
  // cleanup once
})
```

### Skip/Only
```typescript
test.skip('not ready yet', async ({ page }) => {})
test.only('focus on this', async ({ page }) => {})

test.skip(condition, 'reason')
```

### Tags
```typescript
test('@smoke should login', async ({ page }) => {})
test('@regression should checkout', async ({ page }) => {})

// Run: npx playwright test --grep @smoke
```

## 🐛 Debugging

```typescript
// Pause execution
await page.pause()

// Console output
console.log(await page.title())
console.log(await page.locator('h1').textContent())

// Slow down execution
test.use({ launchOptions: { slowMo: 1000 } })
```

## 📝 Run Commands

```bash
# Run all tests
npx playwright test

# Specific file
npx playwright test example.spec.ts

# Specific test
npx playwright test -g "test name"

# Debug mode
npx playwright test --debug

# UI mode
npx playwright test --ui

# Headed mode
npx playwright test --headed

# Specific browser
npx playwright test --project=chromium

# Update snapshots
npx playwright test --update-snapshots

# Show report
npx playwright show-report

# Code generator
npx playwright codegen https://example.com
```

---

**📚 For more details, see [Playwright Documentation](https://playwright.dev)**

