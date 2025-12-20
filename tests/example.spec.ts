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
    
    // Click on search button - try multiple possible selectors
    const searchButton = page.locator('button[class*="DocSearch"], button[aria-label*="Search"], .DocSearchButton').first();
    await searchButton.click({ timeout: 5000 });
    
    // Wait for search input to be visible
    const searchInput = page.locator('input[type="search"], input[placeholder*="Search"], .DocSearch-Input').first();
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    // Type in search box
    await searchInput.fill('testing');
    
    // Verify input has the text
    await expect(searchInput).toHaveValue('testing');
    
    // Verify search results container appears
    const searchResults = page.locator('.DocSearch-Dropdown, [class*="SearchResults"]').first();
    await expect(searchResults).toBeVisible({ timeout: 5000 });
  });
});

