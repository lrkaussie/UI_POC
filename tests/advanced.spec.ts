import { test, expect } from '@playwright/test';

/**
 * Advanced Playwright features and patterns
 */

test.describe('Advanced Testing Patterns', () => {
  
  test('take screenshot on test', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    // Take a full page screenshot
    await page.screenshot({ path: 'test-results/screenshot.png', fullPage: true });
    
    // Take a screenshot of a specific element
    const header = page.locator('header');
    await header.screenshot({ path: 'test-results/header.png' });
  });

  test('wait for network response', async ({ page }) => {
    // Wait for a specific API response
    const responsePromise = page.waitForResponse(
      response => response.url().includes('api') && response.status() === 200
    );
    
    await page.goto('https://demo.playwright.dev/api-mocking');
    
    // Wait for the response
    const response = await responsePromise;
    expect(response.ok()).toBeTruthy();
  });

  test('handle multiple pages/tabs', async ({ context }) => {
    // Create a new page
    const page1 = await context.newPage();
    await page1.goto('https://playwright.dev/');
    
    // Create another page
    const page2 = await context.newPage();
    await page2.goto('https://github.com/microsoft/playwright');
    
    // Verify both pages
    await expect(page1).toHaveTitle(/Playwright/);
    await expect(page2).toHaveTitle(/GitHub/);
    
    // Close pages
    await page1.close();
    await page2.close();
  });

  test('test with custom viewport', async ({ page }) => {
    // Set custom viewport size
    await page.setViewportSize({ width: 1280, height: 720 });
    
    await page.goto('https://playwright.dev/');
    
    // Verify page loaded
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('test with geolocation', async ({ context, page }) => {
    // Grant geolocation permissions
    await context.grantPermissions(['geolocation']);
    
    // Set geolocation
    await context.setGeolocation({ latitude: 37.7749, longitude: -122.4194 });
    
    await page.goto('https://www.openstreetmap.org/');
    
    // Your assertions here
    expect(page.url()).toContain('openstreetmap');
  });

  test('intercept and modify network requests', async ({ page }) => {
    // Intercept and block image requests
    await page.route('**/*.{png,jpg,jpeg}', route => route.abort());
    
    await page.goto('https://playwright.dev/');
    
    // Page should load even without images
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('emulate offline mode', async ({ context, page }) => {
    // Go online first
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
    
    // Simulate offline
    await context.setOffline(true);
    
    // Try to navigate - should fail or show offline page
    const response = await page.goto('https://example.com/', { 
      waitUntil: 'domcontentloaded',
      timeout: 5000 
    }).catch(() => null);
    
    // Verify we're offline
    expect(response).toBeNull();
  });

  test.describe('with authentication', () => {
    test.use({ 
      storageState: { cookies: [], origins: [] }
    });
    
    test('test requiring authentication', async ({ page }) => {
      // This test runs with specific storage state
      await page.goto('https://playwright.dev/');
      await expect(page).toHaveTitle(/Playwright/);
    });
  });
});

