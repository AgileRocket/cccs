import { test, expect } from '@playwright/test';

test.describe('Scholarships Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/admissions/scholarships');
  });

  test('should have correct page title and metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/Scholarships/);
    await expect(page.locator('h1')).toContainText('SCHOLARSHIPS');
  });

  test('should display hero section with image', async ({ page }) => {
    // Hero image should be visible
    const heroImage = page.locator('section').first().locator('img');
    await expect(heroImage).toBeVisible();

    // Tagline should be visible
    await expect(page.getByText('Scholarships Made Simple')).toBeVisible();
  });

  test('should display Arizona ESA section', async ({ page }) => {
    await expect(page.getByText('Apply to ESA')).toBeVisible();
    await expect(page.getByText('Approved enrollment to CCS')).toBeVisible();
  });

  test('should display scholarship info section', async ({ page }) => {
    await expect(page.getByText('How Scholarships Work')).toBeVisible();
    await expect(page.getByText('Eligibility Requirement')).toBeVisible();
  });

  test('should display scholarship provider cards', async ({ page }) => {
    await expect(page.getByText('ACSTO').first()).toBeVisible();
    await expect(page.getByText('School Choice Arizona')).toBeVisible();
    await expect(page.getByText('Arizona Leadership Foundation')).toBeVisible();
  });

  test('should have external links that open in new tab', async ({ page }) => {
    const externalLinks = page.locator('a[target="_blank"]');
    const count = await externalLinks.count();
    expect(count).toBeGreaterThan(0);

    // Check that external links have proper rel attribute
    for (let i = 0; i < Math.min(count, 5); i++) {
      await expect(externalLinks.nth(i)).toHaveAttribute('rel', /noopener/);
    }
  });

  test('should have Learn More buttons for providers', async ({ page }) => {
    const learnMoreButtons = page.getByRole('link', { name: 'Learn More' });
    const count = await learnMoreButtons.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });
});

test.describe('Scholarships Page - Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('should be responsive on mobile', async ({ page }) => {
    await page.goto('/admissions/scholarships');

    // Key elements should still be visible
    await expect(page.locator('h1')).toContainText('SCHOLARSHIPS');
    await expect(page.getByText('Scholarships Made Simple')).toBeVisible();
    await expect(page.getByText('ACSTO').first()).toBeVisible();
  });
});
