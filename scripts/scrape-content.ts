/**
 * Playwright Content Scraper for cccswarriors.org
 *
 * This script extracts content and structure from the existing Framer-based
 * website to assist with content migration to the new Next.js site.
 *
 * Usage: npx tsx scripts/scrape-content.ts
 */

import { chromium, type Page } from '@playwright/test';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

interface PageContent {
  url: string;
  title: string;
  headings: { level: string; text: string }[];
  paragraphs: string[];
  links: { text: string; href: string }[];
  images: { src: string; alt: string }[];
  structuredContent: any[];
}

async function extractPageContent(page: Page, url: string): Promise<PageContent> {
  await page.goto(url, { waitUntil: 'networkidle' });

  // Wait for dynamic content to load
  await page.waitForTimeout(2000);

  const content: PageContent = {
    url,
    title: await page.title(),
    headings: [],
    paragraphs: [],
    links: [],
    images: [],
    structuredContent: [],
  };

  // Extract headings
  const headingSelectors = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
  for (const selector of headingSelectors) {
    const headings = await page.$$eval(selector, (elements) =>
      elements.map((el) => ({
        level: el.tagName,
        text: el.textContent?.trim() || '',
      }))
    );
    content.headings.push(...headings);
  }

  // Extract paragraphs
  content.paragraphs = await page.$$eval('p', (elements) =>
    elements
      .map((el) => el.textContent?.trim() || '')
      .filter((text) => text.length > 0)
  );

  // Extract links
  content.links = await page.$$eval('a[href]', (elements) =>
    elements
      .map((el) => ({
        text: el.textContent?.trim() || '',
        href: el.getAttribute('href') || '',
      }))
      .filter((link) => link.text && link.href)
  );

  // Extract images
  content.images = await page.$$eval('img', (elements) =>
    elements.map((el) => ({
      src: el.getAttribute('src') || '',
      alt: el.getAttribute('alt') || '',
    }))
  );

  // Extract structured content sections
  try {
    content.structuredContent = await page.evaluate(() => {
      const sections: any[] = [];
      const mainContent = document.querySelector('main') || document.body;

      // Look for common section patterns
      const sectionElements = mainContent.querySelectorAll('section, [role="region"], .section, [class*="section"]');

      sectionElements.forEach((section, index) => {
        const heading = section.querySelector('h1, h2, h3, h4, h5, h6');
        const paragraphs = Array.from(section.querySelectorAll('p')).map(p => p.textContent?.trim());
        const images = Array.from(section.querySelectorAll('img')).map(img => ({
          src: img.getAttribute('src'),
          alt: img.getAttribute('alt'),
        }));

        sections.push({
          id: `section-${index}`,
          heading: heading?.textContent?.trim() || '',
          paragraphs: paragraphs.filter(p => p && p.length > 0),
          images: images.filter(img => img.src),
        });
      });

      return sections;
    });
  } catch (error) {
    console.error('Error extracting structured content:', error);
  }

  return content;
}

async function scrapeWebsite() {
  console.log('🚀 Starting content scraper for cccswarriors.org...\n');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
  });
  const page = await context.newPage();

  const baseUrl = 'https://cccswarriors.org';
  const outputDir = join(process.cwd(), 'scraped-content');

  // Create output directory
  mkdirSync(outputDir, { recursive: true });

  // List of pages to scrape (will be updated based on navigation discovery)
  const pagesToScrape = [
    { name: 'home', url: baseUrl },
  ];

  try {
    // First, discover navigation structure
    console.log('📋 Discovering site navigation...');
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    const navigationLinks = await page.$$eval('nav a[href], header a[href]', (elements) =>
      elements
        .map((el) => ({
          text: el.textContent?.trim() || '',
          href: el.getAttribute('href') || '',
        }))
        .filter((link) => {
          if (!link.href || !link.text) return false;
          // Filter for internal links
          return link.href.startsWith('/') || link.href.includes('cccswarriors.org');
        })
    );

    console.log(`Found ${navigationLinks.length} navigation links\n`);

    // Add discovered pages to scrape list
    navigationLinks.forEach((link) => {
      const url = link.href.startsWith('/')
        ? `${baseUrl}${link.href}`
        : link.href;

      // Avoid duplicates
      if (!pagesToScrape.find((p) => p.url === url)) {
        pagesToScrape.push({
          name: link.text.toLowerCase().replace(/\s+/g, '-'),
          url,
        });
      }
    });

    console.log(`📄 Scraping ${pagesToScrape.length} pages...\n`);

    // Scrape each page
    const scrapedData: Record<string, PageContent> = {};

    for (const pageInfo of pagesToScrape) {
      try {
        console.log(`  → Scraping: ${pageInfo.name} (${pageInfo.url})`);
        const content = await extractPageContent(page, pageInfo.url);
        scrapedData[pageInfo.name] = content;

        // Save individual page data
        const pageFile = join(outputDir, `${pageInfo.name}.json`);
        writeFileSync(pageFile, JSON.stringify(content, null, 2));

        console.log(`    ✓ Saved: ${pageFile}`);

        // Brief delay between requests
        await page.waitForTimeout(1000);
      } catch (error) {
        console.error(`    ✗ Error scraping ${pageInfo.name}:`, error);
      }
    }

    // Save complete dataset
    const allDataFile = join(outputDir, 'all-content.json');
    writeFileSync(allDataFile, JSON.stringify(scrapedData, null, 2));
    console.log(`\n✅ Complete dataset saved: ${allDataFile}`);

    // Generate summary report
    const summary = {
      scrapedAt: new Date().toISOString(),
      totalPages: pagesToScrape.length,
      successfulPages: Object.keys(scrapedData).length,
      pages: Object.entries(scrapedData).map(([name, content]) => ({
        name,
        url: content.url,
        headings: content.headings.length,
        paragraphs: content.paragraphs.length,
        images: content.images.length,
        links: content.links.length,
      })),
    };

    const summaryFile = join(outputDir, 'summary.json');
    writeFileSync(summaryFile, JSON.stringify(summary, null, 2));
    console.log(`📊 Summary report saved: ${summaryFile}\n`);

    console.log('🎉 Scraping complete!\n');
    console.log(`Output directory: ${outputDir}`);
  } catch (error) {
    console.error('❌ Scraping failed:', error);
    throw error;
  } finally {
    await browser.close();
  }
}

// Run the scraper
scrapeWebsite().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
