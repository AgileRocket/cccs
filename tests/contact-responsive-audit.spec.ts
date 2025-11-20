import { test, expect } from '@playwright/test';

const viewports = [
  { name: 'Mobile Small', width: 320, height: 568 },
  { name: 'Mobile Medium', width: 375, height: 667 },
  { name: 'Mobile Large', width: 414, height: 896 },
  { name: 'Tablet Portrait', width: 768, height: 1024 },
  { name: 'Tablet Landscape', width: 1024, height: 768 },
  { name: 'Desktop Small', width: 1280, height: 720 },
  { name: 'Desktop Medium', width: 1440, height: 900 },
  { name: 'Desktop Large', width: 1920, height: 1080 },
];

test.describe('Contact Page - Responsive Design Audit', () => {
  for (const viewport of viewports) {
    test(`${viewport.name} (${viewport.width}x${viewport.height}) - should display properly`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/contact');

      // 1. Check for horizontal scrolling
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      expect(bodyWidth).toBeLessThanOrEqual(viewport.width);

      // 2. Verify gradient header is visible and responsive
      const header = page.locator('section').first();
      await expect(header).toBeVisible();
      const headerBox = await header.boundingBox();
      expect(headerBox?.width).toBeLessThanOrEqual(viewport.width);

      // 3. Check title sizing
      const h1 = page.locator('h1');
      await expect(h1).toBeVisible();
      const h1Box = await h1.boundingBox();
      expect(h1Box?.width).toBeLessThanOrEqual(viewport.width - 32); // Account for padding

      // 4. Check contact cards are visible
      const phoneCard = page.getByRole('heading', { name: 'Phone' });
      const emailCard = page.getByRole('heading', { name: 'Email' });
      const addressCard = page.getByRole('heading', { name: 'Address' });

      await expect(phoneCard).toBeVisible();
      await expect(emailCard).toBeVisible();
      await expect(addressCard).toBeVisible();

      // 5. Verify cards don't overflow
      const contactCards = page.locator('.bg-white.border.border-border.rounded-lg');
      const cardCount = await contactCards.count();

      for (let i = 0; i < Math.min(3, cardCount); i++) {
        const card = contactCards.nth(i);
        const cardBox = await card.boundingBox();
        if (cardBox) {
          expect(cardBox.width).toBeLessThanOrEqual(viewport.width);
        }
      }

      // 6. Check Hours of Operation section
      await expect(page.getByRole('heading', { name: 'Hours of Operation' })).toBeVisible();

      const elementaryCard = page.getByRole('heading', { name: 'Elementary School' });
      const juniorHighCard = page.getByRole('heading', { name: 'Junior High' });
      const highSchoolCard = page.getByRole('heading', { name: 'High School' });

      await expect(elementaryCard).toBeVisible();
      await expect(juniorHighCard).toBeVisible();
      await expect(highSchoolCard).toBeVisible();

      // 7. Verify map embed is responsive
      const mapIframe = page.locator('iframe[title*="Calvary Christian School Location"]');
      await expect(mapIframe).toBeVisible();
      const mapBox = await mapIframe.boundingBox();
      expect(mapBox?.width).toBeLessThanOrEqual(viewport.width);

      // 8. Check for overflow on any element
      const hasOverflow = await page.evaluate(() => {
        const elements = document.querySelectorAll('*');
        for (const el of elements) {
          const rect = el.getBoundingClientRect();
          if (rect.right > window.innerWidth) {
            console.log('Overflow element:', el.className, rect.right, window.innerWidth);
            return true;
          }
        }
        return false;
      });

      expect(hasOverflow).toBe(false);
    });
  }

  test('Mobile (375px) - Contact cards should stack vertically', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/contact');

    const contactSection = page.locator('section').nth(1);
    const cards = contactSection.locator('.bg-white.border.border-border.rounded-lg');

    // Get positions of first two cards
    const card1Box = await cards.nth(0).boundingBox();
    const card2Box = await cards.nth(1).boundingBox();

    // Cards should be stacked (card2 Y position should be below card1)
    if (card1Box && card2Box) {
      expect(card2Box.y).toBeGreaterThan(card1Box.y + card1Box.height - 10);
    }
  });

  test('Tablet (768px) - Should use 3-column grid for contact cards', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/contact');

    const contactSection = page.locator('section').nth(1);
    const cards = contactSection.locator('.bg-white.border.border-border.rounded-lg');

    const card1Box = await cards.nth(0).boundingBox();
    const card2Box = await cards.nth(1).boundingBox();

    // On tablet, cards should be side by side (same approximate Y position)
    if (card1Box && card2Box) {
      const yDiff = Math.abs(card2Box.y - card1Box.y);
      expect(yDiff).toBeLessThan(50); // Small tolerance for alignment
    }
  });

  test('Mobile - Touch targets should be at least 44x44px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/contact');

    // Check phone link
    const phoneLink = page.getByRole('link', { name: '(520) 731-2100' });
    const phoneLinkBox = await phoneLink.boundingBox();
    if (phoneLinkBox) {
      expect(phoneLinkBox.height).toBeGreaterThanOrEqual(44);
    }

    // Check email link
    const emailLink = page.getByRole('link', { name: 'office@cccswarriors.org' });
    const emailLinkBox = await emailLink.boundingBox();
    if (emailLinkBox) {
      expect(emailLinkBox.height).toBeGreaterThanOrEqual(44);
    }
  });

  test('Desktop (1440px) - Content should be centered with max-width', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/contact');

    // Contact cards section should have max-width and be centered
    const contactSection = page.locator('section').nth(1);
    const container = contactSection.locator('.container');
    const containerBox = await container.boundingBox();

    if (containerBox) {
      // Should have margins on both sides
      expect(containerBox.x).toBeGreaterThan(0);
      expect(containerBox.x + containerBox.width).toBeLessThan(1440);
    }
  });
});
