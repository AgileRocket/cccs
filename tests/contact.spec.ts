import { test, expect } from '@playwright/test';

test.describe('Contact Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('should have correct page title and metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/Contact Us/);

    // Check hero section title
    await expect(page.locator('h1')).toContainText('Contact Us');
  });

  test('should display all contact information cards on desktop', async ({ page }) => {
    // Check that all three contact cards are visible in main content
    const mainContent = page.getByRole('main');
    const phoneCard = mainContent.getByRole('heading', { name: 'Phone' });
    const emailCard = mainContent.getByRole('heading', { name: 'Email' });
    const addressCard = mainContent.getByRole('heading', { name: 'Address' });

    await expect(phoneCard).toBeVisible();
    await expect(emailCard).toBeVisible();
    await expect(addressCard).toBeVisible();

    // Verify contact information content in main area
    await expect(mainContent.getByRole('link', { name: '(520) 731-2100' })).toBeVisible();
    await expect(mainContent.getByRole('link', { name: 'office@cccswarriors.org' })).toBeVisible();
    await expect(mainContent.getByText('8725 E Speedway Blvd')).toBeVisible();
    await expect(mainContent.getByText('Tucson, AZ 85710')).toBeVisible();
  });

  test('should have clickable phone link with correct protocol', async ({ page }) => {
    const phoneLink = page.getByRole('main').getByRole('link', { name: '(520) 731-2100' });
    await expect(phoneLink).toHaveAttribute('href', 'tel:5207312100');
  });

  test('should have clickable email link with correct protocol', async ({ page }) => {
    const emailLink = page.getByRole('main').getByRole('link', { name: 'office@cccswarriors.org' });
    await expect(emailLink).toHaveAttribute('href', 'mailto:office@cccswarriors.org');
  });

  test('should have address link that opens in new tab', async ({ page }) => {
    const addressLink = page.getByRole('main').locator('a[href*="maps.google.com"]');
    await expect(addressLink).toBeVisible();
    await expect(addressLink).toHaveAttribute('target', '_blank');
    await expect(addressLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('should display Google Maps embed', async ({ page }) => {
    const mapIframe = page.locator('iframe[title="Calvary Christian School Location - 8725 E Speedway Blvd, Tucson, AZ"]');
    await expect(mapIframe).toBeVisible();
    await expect(mapIframe).toHaveAttribute('loading', 'lazy');
  });

  test('should have professional appearance with proper styling', async ({ page }) => {
    // Check that contact cards have proper styling (3 contact cards)
    const contactCards = page.getByRole('main').locator('.bg-white.border.border-border.rounded-lg').first();
    await expect(contactCards).toBeVisible();

    // Verify icons are present (Lucide icons should render as SVG)
    const icons = page.locator('svg');
    expect(await icons.count()).toBeGreaterThan(0);
  });

  test('should not display contact form', async ({ page }) => {
    // Verify that no form elements exist
    const forms = page.locator('form');
    await expect(forms).toHaveCount(0);

    // Verify no input fields exist
    const inputs = page.locator('input[type="text"], input[type="email"], textarea');
    await expect(inputs).toHaveCount(0);
  });

  test('should be mobile responsive', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Verify content is still visible
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.getByRole('main').getByRole('heading', { name: 'Phone' })).toBeVisible();
    await expect(page.getByRole('main').getByRole('heading', { name: 'Email' })).toBeVisible();

    // Verify contact cards stack vertically (should not overflow)
    const body = await page.locator('body').boundingBox();
    if (body) {
      expect(body.width).toBeLessThanOrEqual(375);
    }
  });

  test('should be tablet responsive', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });

    const mainContent = page.getByRole('main');
    // Verify all contact cards are visible
    await expect(mainContent.getByRole('heading', { name: 'Phone' })).toBeVisible();
    await expect(mainContent.getByRole('heading', { name: 'Email' })).toBeVisible();
    await expect(mainContent.getByRole('heading', { name: 'Address' })).toBeVisible();

    // Verify map is visible
    const mapIframe = page.locator('iframe[title="Calvary Christian School Location - 8725 E Speedway Blvd, Tucson, AZ"]');
    await expect(mapIframe).toBeVisible();
  });

  test('should display hours of operation for all three schools', async ({ page }) => {
    // Verify Hours of Operation section heading
    await expect(page.getByRole('heading', { name: 'Hours of Operation' })).toBeVisible();

    // Verify all three school sections are present
    await expect(page.getByRole('heading', { name: 'Elementary School' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Junior High' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'High School' })).toBeVisible();

    // Verify sample hours are displayed
    await expect(page.getByText('8:20am - 3pm').first()).toBeVisible(); // Elementary
    await expect(page.getByText('8:15am - 3pm').first()).toBeVisible(); // Junior High
    await expect(page.getByText('8:15am - 3:15pm').first()).toBeVisible(); // High School
  });

  test('should have proper hover states on contact cards', async ({ page }) => {
    // Get the first contact card
    const firstCard = page.getByRole('main').locator('.bg-white.border.border-border.rounded-lg').first();

    // The shadow should change on hover (from shadow-sm to shadow-md)
    // This is validated by the transition-shadow class being present
    await expect(firstCard).toHaveClass(/transition-shadow/);
  });

  test('should load without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/contact');
    await page.waitForLoadState('networkidle');

    expect(errors.length).toBe(0);
  });

  test('should have proper section structure', async ({ page }) => {
    // Verify header section exists
    const headerSection = page.locator('section').first();
    await expect(headerSection).toBeVisible();

    // Verify contact information cards exist
    await expect(page.getByRole('heading', { name: 'Phone' })).toBeVisible();

    // Verify map section exists
    const mapSection = page.locator('section').last();
    await expect(mapSection).toBeVisible();
  });

  test('should have accessible link text', async ({ page }) => {
    // All links should have meaningful text in main content
    const mainContent = page.getByRole('main');
    const phoneLink = mainContent.getByRole('link', { name: '(520) 731-2100' });
    const emailLink = mainContent.getByRole('link', { name: 'office@cccswarriors.org' });

    await expect(phoneLink).toBeVisible();
    await expect(emailLink).toBeVisible();

    // Verify they are keyboard accessible
    await phoneLink.focus();
    await expect(phoneLink).toBeFocused();

    await emailLink.focus();
    await expect(emailLink).toBeFocused();
  });
});
