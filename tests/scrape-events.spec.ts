import { test } from '@playwright/test';
import * as fs from 'fs';

test('scrape event cards from carousel', async ({ page }) => {
  await page.goto('https://cccswarriors.org/schools/elementary/events');

  // Wait for the page to load
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  // Take initial screenshot
  await page.screenshot({ path: 'test-results/events-page.png', fullPage: true });

  // Look for common carousel/slider structures
  const possibleSelectors = [
    '.carousel-item',
    '.slide',
    '.event-card',
    '[class*="card"]',
    '[class*="event"]',
    '.slick-slide',
    '.swiper-slide',
    'article',
    '.post',
  ];

  let allCards: any[] = [];

  for (const selector of possibleSelectors) {
    const elements = await page.locator(selector).all();
    if (elements.length > 0) {
      console.log(`\n=== Found ${elements.length} elements with selector: ${selector} ===`);

      for (let i = 0; i < Math.min(elements.length, 20); i++) {
        const element = elements[i];
        const isVisible = await element.isVisible().catch(() => false);

        if (isVisible) {
          const text = await element.textContent().catch(() => '');
          const html = await element.innerHTML().catch(() => '');

          // Get images
          const images = await element.locator('img').all();
          const imageSrcs = [];
          for (const img of images) {
            const src = await img.getAttribute('src');
            if (src) imageSrcs.push(src);
          }

          // Get links
          const links = await element.locator('a').all();
          const hrefs = [];
          for (const link of links) {
            const href = await link.getAttribute('href');
            if (href) hrefs.push(href);
          }

          console.log(`\nCard ${i + 1}:`);
          console.log('Text:', text?.trim().substring(0, 200));
          console.log('Images:', imageSrcs);
          console.log('Links:', hrefs);

          allCards.push({
            selector,
            index: i,
            text: text?.trim(),
            html: html,
            images: imageSrcs,
            links: hrefs,
          });
        }
      }
    }
  }

  // Try to find and click through carousel
  const navButtons = [
    'button:has-text("Next")',
    '.carousel-control-next',
    '.slick-next',
    '.swiper-button-next',
    '[aria-label*="next" i]',
  ];

  for (const buttonSelector of navButtons) {
    const button = page.locator(buttonSelector).first();
    if (await button.isVisible().catch(() => false)) {
      console.log(`\nFound navigation button: ${buttonSelector}`);
      console.log('Cycling through carousel...');

      for (let i = 0; i < 15; i++) {
        await button.click().catch(() => {});
        await page.waitForTimeout(1000);
        console.log(`Click ${i + 1}`);
      }
      break;
    }
  }

  // Save extracted data
  fs.writeFileSync(
    'test-results/events-data.json',
    JSON.stringify(allCards, null, 2)
  );

  console.log(`\n\nTotal cards extracted: ${allCards.length}`);
  console.log('Data saved to test-results/events-data.json');
});
