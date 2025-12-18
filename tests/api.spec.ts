import { test, expect } from '@playwright/test';

/**
 * API testing examples using Playwright's request context
 */

test.describe('API Tests', () => {
  
  test('GET request - fetch user data', async ({ request }) => {
    // Make a GET request to JSONPlaceholder API
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
    
    // Verify response status
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    // Parse and verify response body
    const user = await response.json();
    expect(user).toHaveProperty('id', 1);
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
  });

  test('POST request - create new post', async ({ request }) => {
    // Create a new post
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: {
        title: 'Test Post from Playwright',
        body: 'This is a test post created via API',
        userId: 1
      }
    });
    
    // Verify response
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
    
    const post = await response.json();
    expect(post).toHaveProperty('id');
    expect(post.title).toBe('Test Post from Playwright');
  });

  test('PUT request - update existing post', async ({ request }) => {
    // Update an existing post
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
      data: {
        id: 1,
        title: 'Updated Title',
        body: 'Updated content',
        userId: 1
      }
    });
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const post = await response.json();
    expect(post.title).toBe('Updated Title');
  });

  test('DELETE request - remove post', async ({ request }) => {
    // Delete a post
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
  });

  test('validate response headers', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
    
    // Check response headers
    const headers = response.headers();
    expect(headers['content-type']).toContain('application/json');
  });
});

