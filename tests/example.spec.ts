import { test, expect } from '@playwright/test';

/**
 * Basic example tests demonstrating Playwright functionality
 */

test.describe('Example Test Suite', () => {
  
  test('has title - Playwright official site', async ({ page }) => {
    // Navigate to Playwright website
    await page.goto('https://playwright.dev/');
    
    // Expect a title "to contain" a substring
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('get started link - Playwright official site', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    // Click the get started link
    await page.getByRole('link', { name: 'Get started' }).click();
    
    // Expects page to have a heading with the name of Installation
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });

  test('search functionality', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    // Click on search button
    const searchButton = page.getByRole('button', { name: 'Search' });
    await searchButton.click();
    
    // Type in search box
    await page.keyboard.type('test');
    
    // Wait for search results
    await page.waitForTimeout(1000);
    
    // Verify search dialog is visible
    await expect(page.locator('[role="dialog"]')).toBeVisible();
  });
});

