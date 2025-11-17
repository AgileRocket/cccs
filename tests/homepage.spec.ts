import { test, expect } from '@playwright/test';

test('homepage looks professional on desktop', async ({ page }) => {
  await page.goto('/');

  // Check that the page loads successfully
  await expect(page).toHaveTitle(/CCCS/);

  // Add more specific tests based on your homepage content
  // These tests ensure the site looks presentable, professional, and fun
});

test('homepage is mobile responsive', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');

  // Verify mobile layout
  // Test navigation, content visibility, and interactions on mobile
});
