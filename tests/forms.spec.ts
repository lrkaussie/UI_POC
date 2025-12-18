import { test, expect } from '@playwright/test';

/**
 * Form interaction examples
 */

test.describe('Form Interactions', () => {
  
  test('fill form fields', async ({ page }) => {
    // Navigate to a demo form page
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Type in the input field
    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill('Learn Playwright');
    await newTodo.press('Enter');
    
    // Verify the todo was added
    await expect(page.getByTestId('todo-title')).toHaveText('Learn Playwright');
  });

  test('checkbox and todo completion', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add a new todo
    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill('Test checkbox functionality');
    await newTodo.press('Enter');
    
    // Click the checkbox to mark as complete
    await page.getByRole('checkbox').first().check();
    
    // Verify the todo is marked as completed
    await expect(page.locator('.todo-list li').first()).toHaveClass(/completed/);
  });

  test('delete todo item', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add a new todo
    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill('Item to delete');
    await newTodo.press('Enter');
    
    // Hover over the todo to reveal delete button
    const todoItem = page.locator('.todo-list li').first();
    await todoItem.hover();
    
    // Click the delete button
    await todoItem.locator('.destroy').click();
    
    // Verify the todo list is empty
    await expect(page.locator('.todo-list li')).toHaveCount(0);
  });
});

