import { test as base } from '@playwright/test';

/**
 * Custom fixtures for enhanced test capabilities
 */

// Define custom fixture types
type CustomFixtures = {
  // Add custom fixtures here
  testUser: {
    username: string;
    email: string;
    password: string;
  };
};

/**
 * Extend base test with custom fixtures
 */
export const test = base.extend<CustomFixtures>({
  // Custom fixture: test user credentials
  testUser: async ({}, use) => {
    const user = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'SecurePassword123!'
    };
    
    // Setup: Perform any setup actions here
    
    // Use the fixture in tests
    await use(user);
    
    // Teardown: Perform any cleanup actions here
  },
});

export { expect } from '@playwright/test';

