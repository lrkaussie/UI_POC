import { test, expect } from '@playwright/test';
import { 
  waitForPageLoad, 
  takeScreenshot,
  scrollToBottom,
  isVisible,
  navigateAndVerify 
} from './helpers/test-helpers';

/**
 * Example tests using helper functions
 */

test.describe('Tests with Helper Functions', () => {
  
  test('navigate with helpers', async ({ page }) => {
    // Use helper to navigate and verify
    await navigateAndVerify(page, 'https://playwright.dev/', 'playwright.dev');
    
    // Wait for page to fully load
    await waitForPageLoad(page);
    
    // Check if element is visible using helper
    const isHeaderVisible = await isVisible(page, 'header');
    expect(isHeaderVisible).toBeTruthy();
  });

  test('scroll and screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    // Scroll to bottom
    await scrollToBottom(page);
    
    // Take screenshot with custom name
    await takeScreenshot(page, 'playwright-bottom');
    
    // Verify we're at the bottom
    const scrollPosition = await page.evaluate(() => window.scrollY);
    expect(scrollPosition).toBeGreaterThan(0);
  });

  test('use custom test user fixture', async ({ page }) => {
    // Example of how to use fixtures in tests
    await page.goto('https://playwright.dev/');
    
    // You can access custom fixtures defined in test-fixtures.ts
    await expect(page).toHaveTitle(/Playwright/);
  });
});

