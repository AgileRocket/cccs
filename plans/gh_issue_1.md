# GitHub Issue #1: Initial Site Setup & Content Migration

## Executive Summary

This implementation plan details the complete migration of the Calvary Christian School Warriors website from Framer (https://cccswarriors.org) to a Next.js 15 application deployed on Cloudflare Workers. The plan is structured into four phases with clear dependencies, acceptance criteria, and testing requirements.

**Project Timeline**: 40-60 hours (2-3 week sprint)
**Critical Path**: Phase 1 → Phase 2 → Phase 3 → Phase 4

---

## Technical Context

### Stack
- **Framework**: Next.js 15 (App Router, RSC)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 + Shadcn UI (New York style)
- **Icons**: Lucide React (only)
- **Deployment**: Cloudflare Workers (@cloudflare/next-on-pages)
- **Email**: Resend API
- **Testing**: Playwright (Desktop Chrome, Mobile Chrome, Mobile Safari)

### Design System (from source site)
- **Primary Colors**:
  - Purple Primary: `rgb(67, 39, 74)` → `#43274A`
  - Purple Accent: `rgb(172, 73, 196)` → `#AC49C4`
  - Light Purple: `rgb(253, 247, 255)` → `#FDF7FF`
  - Dark Gray: `rgb(62, 62, 64)` → `#3E3E40`
- **Typography**: Inter (primary), Poppins (headings), General Sans (accents)
- **Breakpoints**: Mobile-first, key breakpoints at 810px and 1200px

---

## Phase 1: Infrastructure & Foundation

**Duration**: 12-16 hours
**Dependencies**: None
**Team**: 1 developer

### Task 1.1: Design System Setup (M - 4h)

**Objective**: Establish the Calvary Christian School design system in Tailwind CSS v4 and configure theming.

#### Files to Create/Modify
- `/app/globals.css` - Update with custom theme
- `/tailwind.config.ts` - Custom colors, fonts, breakpoints
- `/lib/fonts.ts` - Load Inter, Poppins, General Sans

#### Implementation Details

**globals.css additions**:
```css
@import "tailwindcss";

@theme {
  --color-cccs-purple-primary: #43274A;
  --color-cccs-purple-accent: #AC49C4;
  --color-cccs-purple-light: #FDF7FF;
  --color-cccs-gray-dark: #3E3E40;

  --font-family-primary: var(--font-inter);
  --font-family-heading: var(--font-poppins);
  --font-family-accent: var(--font-general-sans);

  --breakpoint-cccs-tablet: 810px;
  --breakpoint-cccs-desktop: 1200px;
}
```

**lib/fonts.ts** (new file):
```typescript
import { Inter, Poppins, General_Sans } from 'next/font/google';

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export const generalSans = General_Sans({
  subsets: ['latin'],
  variable: '--font-general-sans',
  display: 'swap',
});
```

#### Acceptance Criteria
- [ ] Custom CCCS color palette accessible via Tailwind classes (`bg-cccs-purple-primary`, etc.)
- [ ] Three font families loaded and available as CSS variables
- [ ] Typography scale matches source site (verify with DevTools comparison)
- [ ] Dark mode support configured (even if not used initially)
- [ ] Custom breakpoints functional

#### Test Plan
```typescript
// tests/theme.spec.ts
test('CCCS color palette loads correctly', async ({ page }) => {
  await page.goto('/');
  const purpleElement = page.locator('[class*="cccs-purple"]').first();
  const bgColor = await purpleElement.evaluate((el) =>
    window.getComputedStyle(el).backgroundColor
  );
  expect(bgColor).toContain('67, 39, 74'); // rgb(67, 39, 74)
});

test('Custom fonts load successfully', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const fonts = await page.evaluate(() =>
    Array.from(document.fonts).map(f => f.family)
  );
  expect(fonts).toContain('Inter');
  expect(fonts).toContain('Poppins');
});
```

---

### Task 1.2: Site Metadata & SEO Foundation (S - 2h)

**Objective**: Configure site-wide SEO metadata and OpenGraph tags.

#### Files to Create/Modify
- `/app/layout.tsx` - Update metadata
- `/lib/metadata.ts` - Centralized metadata config
- `/public/opengraph-image.png` - OG image (1200x630)
- `/public/favicon.ico` - Replace default favicon

#### Implementation Details

**lib/metadata.ts** (new file):
```typescript
import { Metadata } from 'next';

export const siteConfig = {
  name: 'CCCS Warriors',
  title: 'Calvary Christian School - CCCS Warriors Athletics',
  description: 'Official website of Calvary Christian School Warriors athletics program. Excellence in Christian education and competitive sports.',
  url: 'https://cccswarriors.org',
  ogImage: '/opengraph-image.png',
  keywords: [
    'Calvary Christian School',
    'CCCS Warriors',
    'Christian education',
    'Christian athletics',
    'school sports',
  ],
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

#### Acceptance Criteria
- [ ] All metadata fields populated
- [ ] OpenGraph image created (CCCS Warriors branded)
- [ ] Favicon replaced with school logo
- [ ] Twitter card metadata configured
- [ ] robots.txt allows indexing

#### Test Plan
```typescript
// tests/seo.spec.ts
test('Page has correct meta tags', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/CCCS Warriors/);

  const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
  expect(ogTitle).toContain('Calvary Christian School');

  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(description).toBeTruthy();
});
```

**Effort**: S (2h)

---

### Task 1.3: Global Component Architecture (M - 5h)

**Objective**: Create reusable layout components and establish component patterns.

#### Files to Create
- `/components/layout/header.tsx` - Fixed navigation header
- `/components/layout/footer.tsx` - Site footer
- `/components/layout/main-nav.tsx` - Desktop navigation
- `/components/layout/mobile-nav.tsx` - Mobile hamburger menu
- `/components/layout/page-container.tsx` - Consistent page wrapper
- `/lib/navigation.ts` - Navigation configuration

#### Implementation Details

**lib/navigation.ts**:
```typescript
export const navigationItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/academics', label: 'Academics' },
  { href: '/athletics', label: 'Athletics' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/news', label: 'News & Events' },
  { href: '/contact', label: 'Contact' },
] as const;

export const footerSections = {
  quickLinks: [
    { href: '/about', label: 'About Us' },
    { href: '/academics', label: 'Academic Programs' },
    { href: '/athletics', label: 'Warriors Athletics' },
  ],
  admissions: [
    { href: '/admissions', label: 'Apply Now' },
    { href: '/admissions/visit', label: 'Schedule a Visit' },
    { href: '/admissions/tuition', label: 'Tuition & Aid' },
  ],
  resources: [
    { href: '/news', label: 'News & Events' },
    { href: '/calendar', label: 'School Calendar' },
    { href: '/contact', label: 'Contact Us' },
  ],
};
```

**components/layout/header.tsx** structure:
```typescript
export function Header() {
  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="CCCS Warriors" width={50} height={50} />
            <span className="font-heading font-bold text-xl">CCCS Warriors</span>
          </Link>

          {/* Desktop Nav */}
          <MainNav className="hidden lg:flex" />

          {/* Mobile Menu */}
          <MobileNav className="lg:hidden" />
        </div>
      </div>
    </header>
  );
}
```

**Required Shadcn Components**:
```bash
npx shadcn@latest add navigation-menu
npx shadcn@latest add sheet  # For mobile drawer
npx shadcn@latest add button
```

#### Acceptance Criteria
- [ ] Header fixed at top, responsive across all breakpoints
- [ ] Navigation highlights active page
- [ ] Mobile menu opens smoothly with hamburger icon
- [ ] Footer contains all required sections and links
- [ ] PageContainer provides consistent max-width and padding
- [ ] Sticky header shows/hides on scroll (optional enhancement)

#### Test Plan
```typescript
// tests/navigation.spec.ts
test.describe('Navigation', () => {
  test('Desktop navigation is visible on large screens', async ({ page }) => {
    await page.setViewportSize({ width: 1400, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('navigation').first()).toBeVisible();
  });

  test('Mobile menu opens and closes', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const menuButton = page.getByRole('button', { name: /menu/i });
    await menuButton.click();
    await expect(page.getByRole('navigation')).toBeVisible();

    await menuButton.click();
    await expect(page.getByRole('navigation')).not.toBeVisible();
  });

  test('Footer contains contact information', async ({ page }) => {
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    await expect(footer).toContainText('Calvary Christian School');
  });
});
```

**Effort**: M (5h)

---

### Task 1.4: Asset Management Structure (S - 1h)

**Objective**: Organize public assets with logical folder structure.

#### Files to Create
```
/public/
├── graphics/
│   ├── logos/
│   │   ├── cccs-logo-primary.svg
│   │   ├── cccs-logo-white.svg
│   │   ├── warriors-mascot.svg
│   │   └── logo-icon.svg
│   ├── heroes/
│   │   ├── home-hero.jpg
│   │   ├── athletics-hero.jpg
│   │   ├── academics-hero.jpg
│   │   └── admissions-hero.jpg
│   ├── athletics/
│   │   └── [sport-specific images]
│   └── gallery/
│       └── [school photos]
├── icons/
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   └── favicon-32x32.png
├── opengraph-image.png
└── robots.txt
```

#### Implementation Details

**robots.txt**:
```
User-agent: *
Allow: /

Sitemap: https://cccswarriors.org/sitemap.xml
```

**Asset Naming Convention**:
- Use kebab-case for all filenames
- Prefix images with context: `home-hero.jpg`, `athletics-basketball-team.jpg`
- Use SVG for logos and icons where possible
- Optimize images (WebP with JPEG fallback for heroes)

#### Acceptance Criteria
- [ ] Folder structure created
- [ ] Placeholder images for all hero sections
- [ ] Logo files in multiple formats (SVG, PNG)
- [ ] robots.txt configured
- [ ] All images optimized (< 200KB for heroes)

**Effort**: S (1h)

---

## Phase 2: Content Extraction & Migration

**Duration**: 10-14 hours
**Dependencies**: Phase 1 complete
**Team**: 1 developer

### Task 2.1: Playwright Content Scraper (L - 8h)

**Objective**: Build automated tool to extract all content from https://cccswarriors.org.

#### Files to Create
- `/scripts/scrape-content.ts` - Main scraper script
- `/scripts/content-extractor.ts` - Content parsing utilities
- `/scripts/download-images.ts` - Image downloader
- `/data/scraped-content.json` - Extracted content storage
- `/data/content-mapping.json` - Manual content mappings

#### Implementation Details

**scripts/scrape-content.ts**:
```typescript
import { chromium, Browser, Page } from '@playwright/test';
import fs from 'fs/promises';
import path from 'path';

interface PageContent {
  url: string;
  title: string;
  metaDescription: string;
  headings: { level: string; text: string }[];
  paragraphs: string[];
  images: { src: string; alt: string }[];
  links: { href: string; text: string }[];
}

const PAGES_TO_SCRAPE = [
  'https://cccswarriors.org',
  'https://cccswarriors.org/about',
  'https://cccswarriors.org/academics',
  'https://cccswarriors.org/athletics',
  'https://cccswarriors.org/admissions',
  'https://cccswarriors.org/contact',
  // Add more as discovered
];

async function scrapePage(page: Page, url: string): Promise<PageContent> {
  await page.goto(url, { waitUntil: 'networkidle' });

  const content: PageContent = {
    url,
    title: await page.title(),
    metaDescription: await page.locator('meta[name="description"]').getAttribute('content') || '',
    headings: await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((elements) =>
      elements.map((el) => ({
        level: el.tagName.toLowerCase(),
        text: el.textContent?.trim() || '',
      }))
    ),
    paragraphs: await page.locator('p').evaluateAll((elements) =>
      elements.map((el) => el.textContent?.trim() || '').filter(Boolean)
    ),
    images: await page.locator('img').evaluateAll((elements) =>
      elements.map((el) => ({
        src: (el as HTMLImageElement).src,
        alt: el.getAttribute('alt') || '',
      }))
    ),
    links: await page.locator('a').evaluateAll((elements) =>
      elements.map((el) => ({
        href: (el as HTMLAnchorElement).href,
        text: el.textContent?.trim() || '',
      }))
    ),
  };

  return content;
}

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
  });

  const allContent: Record<string, PageContent> = {};

  for (const url of PAGES_TO_SCRAPE) {
    console.log(`Scraping ${url}...`);
    const page = await context.newPage();

    try {
      const content = await scrapePage(page, url);
      const pageKey = new URL(url).pathname.replace(/^\//, '') || 'home';
      allContent[pageKey] = content;

      // Take screenshot for reference
      await page.screenshot({
        path: `./data/screenshots/${pageKey}.png`,
        fullPage: true,
      });
    } catch (error) {
      console.error(`Error scraping ${url}:`, error);
    } finally {
      await page.close();
    }
  }

  // Save extracted content
  await fs.mkdir('./data/screenshots', { recursive: true });
  await fs.writeFile(
    './data/scraped-content.json',
    JSON.stringify(allContent, null, 2)
  );

  console.log('Content extraction complete!');
  await browser.close();
}

main();
```

**Running the scraper**:
```bash
# Add to package.json scripts
"scrape:content": "tsx scripts/scrape-content.ts",
"scrape:images": "tsx scripts/download-images.ts"
```

#### Acceptance Criteria
- [ ] Script successfully scrapes all identified pages
- [ ] Content extracted includes: headings, paragraphs, images, links
- [ ] Full-page screenshots saved for each page
- [ ] JSON output is well-structured and readable
- [ ] Image URLs catalogued with alt text
- [ ] Script handles errors gracefully (retry logic)
- [ ] Navigation structure discovered and documented

#### Test Plan
```typescript
// tests/scraper.spec.ts
test('Scraper extracts homepage content', async () => {
  const content = JSON.parse(
    await fs.readFile('./data/scraped-content.json', 'utf-8')
  );

  expect(content.home).toBeDefined();
  expect(content.home.headings.length).toBeGreaterThan(0);
  expect(content.home.title).toContain('CCCS');
});
```

**Effort**: L (8h)

---

### Task 2.2: Image Asset Download & Optimization (M - 3h)

**Objective**: Download, optimize, and organize all images from source site.

#### Files to Create/Modify
- `/scripts/download-images.ts` - Image download script
- `/scripts/optimize-images.ts` - Image optimization (Sharp)
- `/public/graphics/` - Organized image storage

#### Implementation Details

**scripts/download-images.ts**:
```typescript
import { chromium } from '@playwright/test';
import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

async function downloadImage(url: string, outputPath: string) {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  await fs.writeFile(outputPath, Buffer.from(buffer));
}

async function optimizeImage(inputPath: string, outputPath: string) {
  const ext = path.extname(outputPath).toLowerCase();

  if (ext === '.jpg' || ext === '.jpeg') {
    // Create WebP version + optimized JPEG
    await sharp(inputPath)
      .webp({ quality: 85 })
      .toFile(outputPath.replace(/\.jpe?g$/, '.webp'));

    await sharp(inputPath)
      .jpeg({ quality: 85, progressive: true })
      .resize(2000, 2000, { fit: 'inside', withoutEnlargement: true })
      .toFile(outputPath);
  } else if (ext === '.png') {
    await sharp(inputPath)
      .webp({ quality: 85 })
      .toFile(outputPath.replace('.png', '.webp'));

    await sharp(inputPath)
      .png({ quality: 85 })
      .toFile(outputPath);
  }
}

// Usage with scraped-content.json
```

#### Acceptance Criteria
- [ ] All images downloaded from source site
- [ ] Images optimized (WebP + original format)
- [ ] Images organized by category (heroes, athletics, gallery, etc.)
- [ ] Image metadata preserved (dimensions, alt text)
- [ ] Average image size < 200KB
- [ ] Responsive image sizes generated (640, 1024, 1920)

**Effort**: M (3h)

---

### Task 2.3: Content Review & Cleanup (S - 2h)

**Objective**: Manually review extracted content for accuracy and completeness.

#### Files to Create/Modify
- `/data/content-final.json` - Cleaned, ready-to-use content
- `/data/content-notes.md` - Migration notes and decisions

#### Activities
1. Review all extracted text for formatting issues
2. Verify image mappings are correct
3. Identify missing content (forms, CTAs, etc.)
4. Document any manual content rewrites needed
5. Create content hierarchy for each page

#### Acceptance Criteria
- [ ] All pages have complete content
- [ ] Text is clean (no HTML artifacts)
- [ ] Images mapped to correct locations
- [ ] CTAs and buttons identified
- [ ] Forms documented (fields, validation)

**Effort**: S (2h)

---

## Phase 3: Page Implementation

**Duration**: 18-24 hours
**Dependencies**: Phase 2 complete
**Team**: 1-2 developers

### Task 3.1: Shared UI Components (L - 6h)

**Objective**: Build reusable components used across multiple pages.

#### Files to Create
- `/components/ui/hero-section.tsx` - Page hero component
- `/components/ui/content-card.tsx` - Content preview cards
- `/components/ui/stats-display.tsx` - Statistics showcase
- `/components/ui/cta-section.tsx` - Call-to-action sections
- `/components/ui/image-gallery.tsx` - Photo gallery
- `/components/ui/testimonial-card.tsx` - Testimonials
- `/components/ui/page-header.tsx` - Page title headers
- `/components/ui/contact-info-card.tsx` - Contact information display

#### Shadcn Components to Add
```bash
npx shadcn@latest add card
npx shadcn@latest add badge
npx shadcn@latest add separator
npx shadcn@latest add tabs
npx shadcn@latest add accordion
npx shadcn@latest add avatar
```

#### Implementation Details

**components/ui/hero-section.tsx**:
```typescript
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  overlay?: boolean;
  actions?: React.ReactNode;
  className?: string;
}

export function HeroSection({
  title,
  subtitle,
  description,
  backgroundImage,
  overlay = true,
  actions,
  className,
}: HeroSectionProps) {
  return (
    <section className={cn('relative min-h-[500px] flex items-center', className)}>
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover"
            priority
          />
          {overlay && (
            <div className="absolute inset-0 bg-gradient-to-r from-cccs-purple-primary/90 to-cccs-purple-accent/80" />
          )}
        </>
      )}

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="max-w-3xl text-white">
          {subtitle && (
            <p className="text-sm uppercase tracking-wider mb-4 text-cccs-purple-light">
              {subtitle}
            </p>
          )}
          <h1 className="font-heading text-5xl lg:text-6xl font-bold mb-6">
            {title}
          </h1>
          {description && (
            <p className="text-xl lg:text-2xl mb-8 text-white/90">
              {description}
            </p>
          )}
          {actions && <div className="flex flex-wrap gap-4">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
```

**components/ui/content-card.tsx**:
```typescript
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface ContentCardProps {
  title: string;
  description: string;
  image?: string;
  href: string;
  category?: string;
}

export function ContentCard({
  title,
  description,
  image,
  href,
  category,
}: ContentCardProps) {
  return (
    <Link href={href}>
      <Card className="group h-full transition-all hover:shadow-lg hover:-translate-y-1">
        {image && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          </div>
        )}
        <CardHeader>
          {category && (
            <span className="text-sm text-cccs-purple-accent font-medium">
              {category}
            </span>
          )}
          <CardTitle className="group-hover:text-cccs-purple-accent transition-colors">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">{description}</p>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-cccs-purple-primary">
            Learn More <ArrowRight className="h-4 w-4" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
```

#### Acceptance Criteria
- [ ] All components accept proper TypeScript props
- [ ] Components are responsive (mobile-first)
- [ ] Hover/focus states implemented
- [ ] Accessibility (ARIA labels, keyboard navigation)
- [ ] Loading states for images
- [ ] Props validation with Zod schemas

#### Test Plan
```typescript
// tests/components.spec.ts
test('HeroSection renders with all props', async ({ page }) => {
  await page.goto('/test-components');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('img[alt=""]')).toBeVisible();
});

test('ContentCard is keyboard accessible', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.group').first();
  await card.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/.+/);
});
```

**Effort**: L (6h)

---

### Task 3.2: Homepage Implementation (M - 4h)

**Objective**: Build the homepage with hero, features, and CTA sections.

#### Files to Create/Modify
- `/app/page.tsx` - Homepage
- `/app/page.module.css` - Page-specific styles (if needed)

#### Content Sections (based on typical school site)
1. **Hero Section**: Welcome message, main CTA
2. **Mission Statement**: School values and purpose
3. **Quick Links**: Academics, Athletics, Admissions
4. **Latest News**: 3 recent news items
5. **Testimonials**: Student/parent testimonials
6. **Stats**: Student count, years established, etc.
7. **Call to Action**: Schedule visit, Apply now

#### Implementation Details

**app/page.tsx structure**:
```typescript
import { HeroSection } from '@/components/ui/hero-section';
import { ContentCard } from '@/components/ui/content-card';
import { StatsDisplay } from '@/components/ui/stats-display';
import { CTASection } from '@/components/ui/cta-section';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <>
      <HeroSection
        title="Welcome to CCCS Warriors"
        subtitle="Calvary Christian School"
        description="Excellence in Christian education and competitive athletics"
        backgroundImage="/graphics/heroes/home-hero.jpg"
        actions={
          <>
            <Button size="lg" asChild>
              <Link href="/admissions">Apply Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/about">Learn More</Link>
            </Button>
          </>
        }
      />

      {/* Mission Section */}
      <section className="py-16 bg-cccs-purple-light">
        {/* Content */}
      </section>

      {/* Quick Links Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            Discover CCCS
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <ContentCard
              title="Academic Excellence"
              description="College-preparatory curriculum rooted in Christian values"
              image="/graphics/academics-preview.jpg"
              href="/academics"
              category="Academics"
            />
            {/* More cards */}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsDisplay
        stats={[
          { value: '500+', label: 'Students' },
          { value: '25', label: 'Years of Excellence' },
          { value: '15:1', label: 'Student-Teacher Ratio' },
        ]}
      />

      {/* CTA Section */}
      <CTASection
        title="Ready to Join the Warriors Family?"
        description="Schedule a campus tour and discover why CCCS is the right choice"
        primaryAction={{ label: 'Schedule Visit', href: '/admissions/visit' }}
        secondaryAction={{ label: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
```

#### Acceptance Criteria
- [ ] All sections render correctly
- [ ] Content from scraped data integrated
- [ ] Images optimized and loaded efficiently
- [ ] CTAs functional and properly linked
- [ ] Mobile responsive (tested on 3 viewports)
- [ ] Page load time < 2s (Lighthouse)
- [ ] Accessibility score > 90 (Lighthouse)

#### Test Plan
```typescript
// tests/homepage.spec.ts
test.describe('Homepage', () => {
  test('Displays hero section with CTA buttons', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /welcome/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /apply now/i })).toBeVisible();
  });

  test('Shows quick links grid', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('[class*="group"]');
    await expect(cards).toHaveCount(3);
  });

  test('Mobile: Hero section is readable', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    const heading = page.getByRole('heading', { level: 1 });
    const fontSize = await heading.evaluate((el) =>
      window.getComputedStyle(el).fontSize
    );
    expect(parseFloat(fontSize)).toBeGreaterThan(30);
  });
});
```

**Effort**: M (4h)

---

### Task 3.3: About Page (S - 2h)

**Objective**: Implement About Us page with school history and mission.

#### Files to Create
- `/app/about/page.tsx`
- `/app/about/layout.tsx` (if needed for sub-pages)

#### Content Sections
1. Page Hero
2. Our Mission
3. School History
4. Leadership Team
5. Accreditation & Affiliations

#### Acceptance Criteria
- [ ] Content migrated from source site
- [ ] Leadership team photos and bios
- [ ] Timeline component for history (if applicable)
- [ ] SEO metadata configured

**Effort**: S (2h)

---

### Task 3.4: Academics Page (S - 2h)

**Objective**: Showcase academic programs and curriculum.

#### Files to Create
- `/app/academics/page.tsx`

#### Content Sections
1. Page Hero
2. Curriculum Overview
3. Programs by Grade Level
4. Special Programs (AP, Honors, etc.)
5. Faculty Highlights

**Effort**: S (2h)

---

### Task 3.5: Athletics Page (M - 3h)

**Objective**: Build Warriors athletics showcase page.

#### Files to Create
- `/app/athletics/page.tsx`
- `/app/athletics/[sport]/page.tsx` - Individual sport pages
- `/components/athletics/sport-card.tsx`
- `/components/athletics/schedule-table.tsx`

#### Content Sections
1. Page Hero (Warriors branding prominent)
2. Sports Programs Grid
3. Recent Achievements
4. Athletic Facilities
5. Coach Directory

#### Acceptance Criteria
- [ ] Dynamic routes for each sport
- [ ] Schedule component (can be static initially)
- [ ] Photo galleries for each sport
- [ ] Warriors branding prominent

**Effort**: M (3h)

---

### Task 3.6: Admissions Page (M - 3h)

**Objective**: Create admissions information and inquiry form.

#### Files to Create
- `/app/admissions/page.tsx`
- `/app/admissions/visit/page.tsx` - Schedule visit page
- `/components/forms/inquiry-form.tsx`
- `/app/api/send-inquiry/route.ts` - API endpoint

#### Content Sections
1. Page Hero
2. Admission Process Steps
3. Tuition & Financial Aid
4. Important Dates
5. Inquiry Form
6. FAQ Accordion

#### Shadcn Components
```bash
npx shadcn@latest add form
npx shadcn@latest add input
npx shadcn@latest add textarea
npx shadcn@latest add select
```

#### Implementation Details

**components/forms/inquiry-form.tsx**:
```typescript
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

const inquirySchema = z.object({
  parentName: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  studentName: z.string().min(2, 'Student name is required'),
  gradeLevel: z.string(),
  message: z.string().min(10, 'Please provide more details'),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

export function InquiryForm() {
  const form = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      parentName: '',
      email: '',
      phone: '',
      studentName: '',
      gradeLevel: '',
      message: '',
    },
  });

  async function onSubmit(data: InquiryFormData) {
    try {
      const response = await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to send inquiry');

      toast.success('Inquiry sent successfully! We\'ll be in touch soon.');
      form.reset();
    } catch (error) {
      toast.error('Failed to send inquiry. Please try again.');
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="parentName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Parent/Guardian Name</FormLabel>
              <FormControl>
                <Input placeholder="John Smith" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* More fields */}

        <Button type="submit" size="lg" className="w-full">
          Submit Inquiry
        </Button>
      </form>
    </Form>
  );
}
```

**app/api/send-inquiry/route.ts**:
```typescript
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { parentName, email, phone, studentName, gradeLevel, message } = body;

    await resend.emails.send({
      from: 'CCCS Admissions <noreply@cccswarriors.org>',
      to: 'admissions@calvary christian school.org', // Update with real email
      replyTo: email,
      subject: `New Admissions Inquiry: ${studentName} (${gradeLevel})`,
      html: `
        <h2>New Admissions Inquiry</h2>
        <p><strong>Parent/Guardian:</strong> ${parentName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Student Name:</strong> ${studentName}</p>
        <p><strong>Grade Level:</strong> ${gradeLevel}</p>
        <h3>Message:</h3>
        <p>${message}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending inquiry:', error);
    return NextResponse.json(
      { error: 'Failed to send inquiry' },
      { status: 500 }
    );
  }
}
```

#### Acceptance Criteria
- [ ] Inquiry form validates all fields
- [ ] Form submits to API endpoint
- [ ] Email sent via Resend
- [ ] Success/error messages displayed (Sonner toast)
- [ ] Form resets after successful submission
- [ ] Schedule visit page has calendar integration (or simple form)

**Effort**: M (3h)

---

### Task 3.7: Contact Page (S - 2h)

**Objective**: Contact information and general inquiry form.

#### Files to Create
- `/app/contact/page.tsx`
- `/components/contact/contact-form.tsx`
- `/components/contact/location-map.tsx`

#### Content Sections
1. Contact Information Card
2. General Inquiry Form
3. Office Hours
4. Location Map (Google Maps embed or static image)
5. Directions

#### Acceptance Criteria
- [ ] Contact form functional
- [ ] Map displays school location
- [ ] Office hours clearly displayed
- [ ] Multiple contact methods listed (phone, email, address)

**Effort**: S (2h)

---

### Task 3.8: News/Events Page (S - 2h)

**Objective**: Display school news and upcoming events.

#### Files to Create
- `/app/news/page.tsx`
- `/app/news/[slug]/page.tsx` - Individual news article
- `/components/news/news-card.tsx`
- `/lib/news.ts` - News data (static initially)

#### Content Sections
1. Latest News Grid
2. Upcoming Events List
3. News Categories Filter
4. Search (optional enhancement)

#### Implementation Notes
- Start with static JSON data
- Future: Connect to CMS (Contentful, Sanity, etc.)
- Include pagination for > 12 items

**Effort**: S (2h)

---

## Phase 4: Testing, Optimization & Deployment

**Duration**: 8-12 hours
**Dependencies**: Phase 3 complete
**Team**: 1 developer + QA

### Task 4.1: Comprehensive Playwright Test Suite (M - 5h)

**Objective**: Full E2E testing coverage for all pages and features.

#### Files to Create
- `/tests/homepage.spec.ts`
- `/tests/navigation.spec.ts`
- `/tests/forms.spec.ts`
- `/tests/accessibility.spec.ts`
- `/tests/mobile.spec.ts`
- `/tests/seo.spec.ts`

#### Test Coverage Requirements

**Navigation Tests**:
```typescript
test.describe('Site Navigation', () => {
  test('All nav links work on desktop', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation').first();

    const links = await nav.getByRole('link').all();
    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
      await link.click();
      await page.waitForLoadState('networkidle');
      expect(page.url()).not.toContain('404');
      await page.goBack();
    }
  });

  test('Active page highlighted in nav', async ({ page }) => {
    await page.goto('/athletics');
    const athleticsLink = page.getByRole('link', { name: /athletics/i });
    await expect(athleticsLink).toHaveClass(/active|current/);
  });
});
```

**Form Tests**:
```typescript
test.describe('Forms', () => {
  test('Inquiry form validates required fields', async ({ page }) => {
    await page.goto('/admissions');

    const submitButton = page.getByRole('button', { name: /submit/i });
    await submitButton.click();

    await expect(page.getByText(/name is required/i)).toBeVisible();
    await expect(page.getByText(/email is required/i)).toBeVisible();
  });

  test('Inquiry form submits successfully', async ({ page }) => {
    await page.goto('/admissions');

    await page.fill('input[name="parentName"]', 'John Doe');
    await page.fill('input[name="email"]', 'john@example.com');
    await page.fill('input[name="phone"]', '555-1234');
    await page.fill('input[name="studentName"]', 'Jane Doe');
    await page.selectOption('select[name="gradeLevel"]', '9th');
    await page.fill('textarea[name="message"]', 'Interested in enrollment');

    await page.getByRole('button', { name: /submit/i }).click();

    await expect(page.getByText(/inquiry sent successfully/i)).toBeVisible();
  });
});
```

**Accessibility Tests**:
```typescript
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('Accessibility', () => {
  test('Homepage meets WCAG 2.1 Level AA', async ({ page }) => {
    await page.goto('/');
    await injectAxe(page);
    await checkA11y(page);
  });

  test('All images have alt text', async ({ page }) => {
    await page.goto('/');
    const images = page.locator('img');
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt).toBeDefined();
    }
  });
});
```

**Mobile Tests**:
```typescript
test.describe('Mobile Responsiveness', () => {
  test.use({ viewport: { width: 375, height: 667 } }); // iPhone SE

  test('Mobile menu works correctly', async ({ page }) => {
    await page.goto('/');

    const menuButton = page.getByRole('button', { name: /menu/i });
    await menuButton.click();

    await expect(page.getByRole('navigation')).toBeVisible();

    const athleticsLink = page.getByRole('link', { name: /athletics/i });
    await athleticsLink.click();

    await expect(page).toHaveURL('/athletics');
  });

  test('Content is readable on small screens', async ({ page }) => {
    await page.goto('/');

    const heading = page.getByRole('heading', { level: 1 });
    const box = await heading.boundingBox();

    expect(box?.width).toBeLessThan(375);
  });
});
```

#### Acceptance Criteria
- [ ] All pages tested (7+ pages)
- [ ] All forms tested (validation + submission)
- [ ] Navigation tested (desktop + mobile)
- [ ] Accessibility tested (axe-core)
- [ ] Mobile responsiveness tested (3 viewports)
- [ ] Image loading tested
- [ ] Error states tested (404, form errors)
- [ ] Test coverage > 80%

**Effort**: M (5h)

---

### Task 4.2: Performance Optimization (M - 3h)

**Objective**: Optimize for Core Web Vitals and fast loading.

#### Optimization Tasks

1. **Image Optimization**
   - Convert all hero images to WebP
   - Implement responsive images with srcset
   - Add blur placeholders for above-fold images
   - Lazy load below-fold images

2. **Font Optimization**
   - Use font-display: swap
   - Preload critical fonts
   - Subset fonts if using custom weights

3. **Code Splitting**
   - Lazy load non-critical components
   - Use dynamic imports for heavy components
   - Split route bundles

4. **Caching Strategy**
   - Configure Cloudflare caching rules
   - Set appropriate Cache-Control headers
   - Implement service worker (optional)

#### Implementation Details

**next.config.ts updates**:
```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },

  // Cloudflare-specific optimizations
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default nextConfig;
```

**Image component example**:
```typescript
<Image
  src="/graphics/heroes/home-hero.jpg"
  alt="CCCS Campus"
  fill
  priority
  sizes="100vw"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRg..." // Generate with Sharp
/>
```

#### Acceptance Criteria
- [ ] Lighthouse Performance score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1
- [ ] Time to Interactive < 3s
- [ ] Total bundle size < 200KB (gzipped)
- [ ] Images lazy loaded properly
- [ ] Fonts don't cause layout shift

#### Test Plan
```bash
# Run Lighthouse CI
npm install -D @lhci/cli

# .lighthouserc.json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:3000/", "http://localhost:3000/athletics"],
      "numberOfRuns": 3
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.9}],
        "categories:accessibility": ["error", {"minScore": 0.9}],
        "categories:seo": ["error", {"minScore": 0.9}]
      }
    }
  }
}
```

**Effort**: M (3h)

---

### Task 4.3: Cloudflare Deployment & Domain Setup (M - 3h)

**Objective**: Deploy to Cloudflare Workers and configure production domain.

#### Deployment Steps

1. **Build for Cloudflare**
   ```bash
   npm run pages:build
   ```

2. **Configure wrangler.toml**
   ```toml
   name = "cccs-warriors"
   compatibility_date = "2025-01-01"

   [env.production]
   routes = [
     { pattern = "cccswarriors.org", custom_domain = true },
     { pattern = "www.cccswarriors.org", custom_domain = true }
   ]

   [[env.production.kv_namespaces]]
   binding = "CACHE"
   id = "your-kv-namespace-id"
   ```

3. **Set Environment Variables**
   ```bash
   wrangler secret put RESEND_API_KEY
   ```

4. **Deploy**
   ```bash
   npm run pages:deploy
   ```

5. **Configure DNS**
   - Add CNAME record: `www` → `cccs-warriors.pages.dev`
   - Add A record: `@` → Cloudflare proxy
   - Enable SSL/TLS (Full)

6. **Set up Redirects**
   ```typescript
   // middleware.ts
   import { NextResponse } from 'next/server';
   import type { NextRequest } from 'next/server';

   export function middleware(request: NextRequest) {
     // Force HTTPS
     if (request.headers.get('x-forwarded-proto') === 'http') {
       return NextResponse.redirect(
         `https://${request.headers.get('host')}${request.nextUrl.pathname}`,
         301
       );
     }

     // Redirect www to non-www
     if (request.headers.get('host')?.startsWith('www.')) {
       const newHost = request.headers.get('host')?.replace('www.', '');
       return NextResponse.redirect(
         `https://${newHost}${request.nextUrl.pathname}`,
         301
       );
     }

     return NextResponse.next();
   }
   ```

#### Acceptance Criteria
- [ ] Site deployed to Cloudflare Workers
- [ ] Custom domain configured (cccswarriors.org)
- [ ] SSL certificate active
- [ ] Environment variables set
- [ ] Redirects working (www → non-www, http → https)
- [ ] Email API functional in production
- [ ] Error tracking configured (Sentry or similar)
- [ ] Analytics configured (optional)

**Effort**: M (3h)

---

### Task 4.4: Documentation & Handoff (S - 2h)

**Objective**: Create comprehensive documentation for ongoing maintenance.

#### Files to Create
- `/docs/content-management.md` - How to update content
- `/docs/deployment.md` - Deployment procedures
- `/docs/troubleshooting.md` - Common issues
- `/docs/component-library.md` - Component usage guide
- `/README.md` - Update with project info

#### Documentation Content

**docs/content-management.md**:
```markdown
# Content Management Guide

## Updating Page Content

### Homepage Hero
File: `/app/page.tsx`
Lines: 15-25

To update the hero title/description:
1. Open `/app/page.tsx`
2. Locate the `<HeroSection>` component
3. Update the `title` and `description` props
4. Test locally: `npm run dev`
5. Commit and deploy

### Adding News Articles
File: `/lib/news.ts`

1. Add new entry to `newsArticles` array:
   ```typescript
   {
     id: 'new-article-slug',
     title: 'Article Title',
     date: '2025-01-15',
     content: 'Article content...',
     image: '/graphics/news/article-image.jpg'
   }
   ```
2. Add corresponding image to `/public/graphics/news/`
3. Test locally
4. Deploy

## Updating Images

### Hero Images
Location: `/public/graphics/heroes/`

Requirements:
- Format: JPG or WebP
- Dimensions: 1920x1080 minimum
- File size: < 200KB
- Naming: `[page]-hero.jpg` (e.g., `athletics-hero.jpg`)

Process:
1. Optimize image (use tinypng.com or similar)
2. Add to `/public/graphics/heroes/`
3. Update component reference
4. Test on mobile and desktop

## Form Configuration

### Updating Contact Email
File: `/app/api/send-inquiry/route.ts`
Line: 12

Change the `to` field in the Resend call.
```

**docs/deployment.md**:
```markdown
# Deployment Guide

## Prerequisites
- Wrangler CLI installed
- Cloudflare account with Workers access
- RESEND_API_KEY set in Cloudflare

## Development Deployment
```bash
npm run dev
```

## Production Deployment

1. Build for Cloudflare:
   ```bash
   npm run pages:build
   ```

2. Deploy:
   ```bash
   npm run pages:deploy
   ```

3. Verify deployment:
   - Visit https://cccswarriors.org
   - Test contact form
   - Check all navigation links

## Rollback Procedure

1. Go to Cloudflare Dashboard
2. Navigate to Workers & Pages > cccs-warriors
3. Click "Deployments"
4. Find previous working deployment
5. Click "Rollback to this deployment"

## Environment Variables

Required:
- `RESEND_API_KEY`: Email API key

To update:
```bash
wrangler secret put RESEND_API_KEY
```
```

#### Acceptance Criteria
- [ ] Content management guide written
- [ ] Deployment procedures documented
- [ ] Component library documented
- [ ] Troubleshooting guide created
- [ ] README updated with project overview
- [ ] Code comments added to complex sections

**Effort**: S (2h)

---

## Summary & Effort Breakdown

### Total Estimated Hours: 48-64 hours

| Phase | Tasks | Hours | Dependencies |
|-------|-------|-------|--------------|
| **Phase 1: Infrastructure** | 4 tasks | 12-16h | None |
| **Phase 2: Content Extraction** | 3 tasks | 10-14h | Phase 1 |
| **Phase 3: Page Implementation** | 8 tasks | 18-24h | Phase 2 |
| **Phase 4: Testing & Deployment** | 4 tasks | 8-12h | Phase 3 |

### T-Shirt Sizing Reference
- **S (Small)**: 1-2 hours - Simple, straightforward tasks
- **M (Medium)**: 3-5 hours - Moderate complexity
- **L (Large)**: 6-10 hours - Complex, multi-part tasks
- **XL (Extra Large)**: 10+ hours - Major features (none in this plan)

### Critical Path
```
Design System Setup (1.1)
  ↓
Component Architecture (1.3)
  ↓
Content Scraper (2.1)
  ↓
Shared Components (3.1)
  ↓
All Pages (3.2-3.8) [parallel]
  ↓
Testing (4.1) + Optimization (4.2) [parallel]
  ↓
Deployment (4.3)
```

### Risk Mitigation

1. **Content Extraction Challenges**
   - **Risk**: Framer site structure may be hard to scrape
   - **Mitigation**: Manual content fallback, contact school for content export

2. **Timeline Slippage**
   - **Risk**: Tasks take longer than estimated
   - **Mitigation**: 20% buffer built into estimates, can skip "nice-to-have" features

3. **Design Fidelity**
   - **Risk**: Can't perfectly match source site
   - **Mitigation**: Focus on brand consistency (colors, fonts) over pixel-perfect recreation

4. **Form Functionality**
   - **Risk**: Email API issues in production
   - **Mitigation**: Test Resend thoroughly, have support contact ready

### Success Metrics

- [ ] All 7 pages live and functional
- [ ] Mobile responsive (tested on 3+ devices)
- [ ] Lighthouse scores: Performance > 90, Accessibility > 90, SEO > 90
- [ ] Forms working (email delivery confirmed)
- [ ] Content migrated with > 95% accuracy
- [ ] Zero critical bugs in production first week
- [ ] Page load time < 2s on 4G connection

### Next Steps After Issue #1

1. **Content Management System Integration** (Future Issue)
   - Connect to Sanity or Contentful for dynamic content
   - Allow non-technical staff to update news, events

2. **Enhanced Features** (Future Issues)
   - Calendar integration for events
   - Live sports scores/schedules
   - Parent portal integration
   - Photo galleries with albums
   - Video embedding

3. **Analytics & Monitoring** (Future Issue)
   - Set up Google Analytics 4
   - Configure error tracking (Sentry)
   - Set up uptime monitoring

---

## Appendix

### Recommended Tools

- **Image Optimization**: TinyPNG, Squoosh
- **Screenshot Comparison**: Percy, Chromatic
- **Performance Testing**: Lighthouse CI, WebPageTest
- **Accessibility Testing**: axe DevTools, WAVE
- **Content Planning**: Notion, Airtable

### Learning Resources

- [Next.js 15 App Router Docs](https://nextjs.org/docs)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [Shadcn UI Components](https://ui.shadcn.com)
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers)
- [Web.dev Performance](https://web.dev/performance)

### Contact & Support

- **Technical Questions**: Development team
- **Content Questions**: School administration
- **Design Approval**: Marketing/Communications director
- **Emergency Contact**: [TBD]

---

**Document Version**: 1.0
**Last Updated**: 2025-01-17
**Author**: AI Architect (Claude Code)
**Status**: Ready for Review
