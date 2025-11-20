import { test, expect } from '@playwright/test';
import * as fs from 'fs';

test('scrape curriculum card data', async ({ page }) => {
  await page.goto('https://cccswarriors.org/schools/elementary/academics');

  // Wait for page to load
  await page.waitForLoadState('networkidle');

  // Scroll to curriculum section
  await page.evaluate(() => {
    const heading = Array.from(document.querySelectorAll('h1, h2, h3')).find(
      el => el.textContent?.includes('CURRICULUM OVERVIEW')
    );
    if (heading) {
      heading.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  await page.waitForTimeout(2000);

  const curriculumData = [];

  // Wait for cards to be visible
  await page.waitForTimeout(2000);

  // Find all clickable curriculum cards by looking for the structure
  const cards = await page.locator('[data-framer-name*="Card"], div[class*="framer"]:has(img)').filter({
    has: page.locator('img')
  }).all();

  console.log(`Found ${cards.length} potential card elements`);

  for (let i = 0; i < Math.min(cards.length, 7); i++) {
    try {
      const card = cards[i];

      // Get the card's text content to identify it
      const cardText = await card.textContent().catch(() => '');
      console.log(`Attempting card ${i + 1}: ${cardText.trim()}`);

      await card.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      // Try clicking with JavaScript to bypass all overlays
      await card.evaluate((el) => {
        (el as HTMLElement).click();
      });

      await page.waitForTimeout(2000);

      // Look for dialog/modal
      const dialog = page.locator('[role="dialog"], .modal, [class*="Dialog"], [class*="Modal"]').first();

      if (await dialog.isVisible({ timeout: 2000 })) {
        // Get dialog title
        const dialogTitle = await dialog.locator('h1, h2, h3, [class*="title"], [class*="Title"]').first().textContent();

        // Get all text content from dialog
        const dialogText = await dialog.textContent();

        curriculumData.push({
          cardTitle: cardText.trim(),
          dialogTitle: dialogTitle?.trim() || '',
          dialogContent: dialogText?.trim() || ''
        });

        console.log(`✓ Captured data for card ${i + 1}`);

        // Close dialog - try multiple methods
        const closeButton = dialog.locator('button').filter({ hasText: /close|×|✕/i }).first();
        if (await closeButton.isVisible({ timeout: 1000 }).catch(() => false)) {
          await closeButton.click();
        } else {
          await page.keyboard.press('Escape');
        }

        await page.waitForTimeout(1000);
      } else {
        console.log(`⚠ No dialog appeared for card ${i + 1}`);
      }
    } catch (error) {
      console.log(`✗ Error with card ${i + 1}: ${error}`);
    }
  }

  // Save data to file
  fs.writeFileSync(
    '/Users/keithkowalski/projects/cccs/curriculum-data.json',
    JSON.stringify(curriculumData, null, 2)
  );

  console.log('\n=================================');
  console.log('Data saved to curriculum-data.json');
  console.log(`Total cards scraped: ${curriculumData.length}`);
  console.log('=================================');
});
