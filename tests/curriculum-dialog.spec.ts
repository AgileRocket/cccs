import { test, expect } from '@playwright/test';

test.describe('Elementary Curriculum Dialog', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3005/schools/elementary/academics');
  });

  test('should open dialog when clicking ABeka Phonics card', async ({ page }) => {
    // Click the first curriculum card (ABeka - Phonics & Reading)
    await page.locator('text=ABeka - Phonics & Reading').first().click();

    // Wait for dialog to appear
    await expect(page.locator('[role="dialog"]')).toBeVisible();

    // Verify dialog content
    await expect(page.locator('[role="dialog"]').locator('text=Reading & Phonics')).toBeVisible();
    await expect(page.locator('[role="dialog"]').locator('text=Learning Goals')).toBeVisible();
  });

  test('should close dialog when clicking outside or close button', async ({ page }) => {
    // Click the card to open dialog
    await page.locator('text=Saxon - Math').first().click();

    // Verify dialog is open
    await expect(page.locator('[role="dialog"]')).toBeVisible();

    // Click the close button (X)
    await page.locator('[role="dialog"]').locator('button').first().click();

    // Verify dialog is closed
    await expect(page.locator('[role="dialog"]')).not.toBeVisible();
  });

  test('should display all curriculum cards', async ({ page }) => {
    // Verify all 7 curriculum cards are present
    await expect(page.locator('text=ABeka - Phonics & Reading')).toBeVisible();
    await expect(page.locator('text=Saxon - Math')).toBeVisible();
    await expect(page.locator('text=Bible')).toBeVisible();
    await expect(page.locator('text=Saxon - Grammar & Writing')).toBeVisible();
    await expect(page.locator('text=Bob Jones / Novels / ABeka / Accelerated Reading')).toBeVisible();
    await expect(page.locator('text=Science')).toBeVisible();
    await expect(page.locator('text=History')).toBeVisible();
  });
});
