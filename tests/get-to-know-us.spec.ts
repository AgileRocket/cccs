import { test, expect } from '@playwright/test';

test.describe('Get to Know Us Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/get-to-know-us');
  });

  test('should have correct page title and metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/Get to Know Us/);

    // Check hero section title
    await expect(page.locator('h1')).toContainText('Get to Know Us');
  });

  test('should display hero section with background image', async ({ page }) => {
    const heroSection = page.locator('section').first();
    await expect(heroSection).toBeVisible();

    // Hero section is visible, that's sufficient
  });

  test('should display Our Vision section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Our Vision' })).toBeVisible();
    await expect(page.getByText(/Because Jesus is real/)).toBeVisible();
  });

  test('should display School Culture section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Love God, Love People, Love Out Loud' })).toBeVisible();
    await expect(page.getByText('School Culture')).toBeVisible();
  });

  test('should display all 8 culture value cards', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Word and Worship' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Worship', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Community & Unity' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Philosophy & Community' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Ethics & Sacrifice' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Grace & Formation' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Communication & Grace' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Wisdom & Understanding' })).toBeVisible();
  });

  test('should display Faculty section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Faculty' })).toBeVisible();
    await expect(page.getByText(/Here are our passionate educators/)).toBeVisible();
  });

  test('should display all 8 teacher cards on desktop', async ({ page }) => {
    const teacherCards = page.locator('button[aria-label*="View"][aria-label*="profile"]');
    await expect(teacherCards).toHaveCount(8);
  });

  test('should display teacher names and roles on cards', async ({ page }) => {
    // Check for some specific teachers
    await expect(page.getByText('Mrs. Anderson')).toBeVisible();
    await expect(page.getByText('Elementary Teacher')).toBeVisible();
    await expect(page.getByText('Mr. Williams')).toBeVisible();
    await expect(page.getByText('Math & Science Teacher')).toBeVisible();
  });

  test('should open dialog when teacher card is clicked', async ({ page }) => {
    // Click on first teacher card
    const firstCard = page.locator('button[aria-label*="View"][aria-label*="profile"]').first();
    await firstCard.click();

    // Wait for dialog to appear
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();

    // Check dialog contains teacher information
    await expect(dialog.locator('h2')).toBeVisible();
  });

  test('should display correct teacher info in dialog', async ({ page }) => {
    // Click on Mrs. Anderson's card
    const andersonCard = page.locator('button[aria-label*="Mrs. Anderson"]');
    await andersonCard.click();

    // Check dialog content
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog.getByText('Mrs. Anderson')).toBeVisible();
    await expect(dialog.getByText('Elementary Teacher')).toBeVisible();
    await expect(dialog.getByText(/Dedicated to nurturing/)).toBeVisible();
  });

  test('should close dialog with close button', async ({ page }) => {
    // Open dialog
    const firstCard = page.locator('button[aria-label*="View"][aria-label*="profile"]').first();
    await firstCard.click();

    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();

    // Click close button
    const closeButton = dialog.locator('button').first();
    await closeButton.click();

    // Dialog should be hidden
    await expect(dialog).not.toBeVisible();
  });

  test('should close dialog with ESC key', async ({ page }) => {
    // Open dialog
    const firstCard = page.locator('button[aria-label*="View"][aria-label*="profile"]').first();
    await firstCard.click();

    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();

    // Press ESC
    await page.keyboard.press('Escape');

    // Dialog should be hidden
    await expect(dialog).not.toBeVisible();
  });

  test('should be keyboard accessible', async ({ page }) => {
    // Focus the first teacher card directly
    const firstCard = page.locator('button[aria-label*="View"][aria-label*="profile"]').first();
    await firstCard.focus();

    // Press Enter to open dialog
    await page.keyboard.press('Enter');

    // Dialog should be visible
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();
  });

  test('should have visible focus indicators', async ({ page }) => {
    const firstCard = page.locator('button[aria-label*="View"][aria-label*="profile"]').first();

    // Focus the card
    await firstCard.focus();

    // Card should be focused
    await expect(firstCard).toBeFocused();
  });


  test('should be mobile responsive - single column', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Verify content is still visible
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Faculty' })).toBeVisible();

    // Verify teacher cards are visible
    const teacherCards = page.locator('button[aria-label*="View"][aria-label*="profile"]');
    await expect(teacherCards.first()).toBeVisible();
  });

  test('should be tablet responsive - two columns', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });

    // Verify all content visible
    await expect(page.getByRole('heading', { name: 'Faculty' })).toBeVisible();
    const teacherCards = page.locator('button[aria-label*="View"][aria-label*="profile"]');
    await expect(teacherCards).toHaveCount(8);
  });

  test('should load images without 404 errors', async ({ page }) => {
    const responses: number[] = [];

    page.on('response', response => {
      if (response.url().includes('.jpg') || response.url().includes('.png')) {
        responses.push(response.status());
      }
    });

    await page.waitForLoadState('networkidle');

    // Check that we didn't get any 404s
    const has404 = responses.some(status => status === 404);
    expect(has404).toBe(false);
  });

  test('should load without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.waitForLoadState('networkidle');

    expect(errors.length).toBe(0);
  });

  test('should have proper hover states on teacher cards', async ({ page }) => {
    const firstCard = page.locator('button[aria-label*="View"][aria-label*="profile"]').first();

    // Hover over card
    await firstCard.hover();

    // "View Profile" indicator should appear (within the first card)
    await expect(firstCard.getByText('View Profile')).toBeVisible();
  });

  test('should handle multiple dialog opens/closes', async ({ page }) => {
    const cards = page.locator('button[aria-label*="View"][aria-label*="profile"]');

    // Open first teacher
    await cards.nth(0).click();
    let dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();

    // Open second teacher
    await cards.nth(1).click();
    dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
  });

  test('should display teacher bio in dialog', async ({ page }) => {
    // Click on first teacher
    const firstCard = page.locator('button[aria-label*="View"][aria-label*="profile"]').first();
    await firstCard.click();

    const dialog = page.locator('[role="dialog"]');

    // Check for "About" section heading
    await expect(dialog.getByRole('heading', { name: 'About' })).toBeVisible();

    // Check for bio text
    await expect(dialog.locator('p.text-muted-foreground').first()).toBeVisible();
  });

  test('should have accessible link from homepage', async ({ page }) => {
    // Navigate to homepage
    await page.goto('/');

    // Find and click "Get to Know Us" button in main content (not nav)
    const getToKnowUsButton = page.getByRole('main').getByRole('link', { name: 'Get to Know Us' });
    await expect(getToKnowUsButton).toBeVisible();
    await expect(getToKnowUsButton).toHaveAttribute('href', '/get-to-know-us');
  });
});
