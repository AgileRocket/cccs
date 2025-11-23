# Implementation Plan: GitHub Issue #13 - Build Resources Pages

**Status:** Ready for Development
**Issue:** #13
**Created:** 2025-11-21
**Updated:** 2025-11-21
**Complexity:** Medium
**Estimated Total Effort:** 18-24 hours

## Overview

Build 5 new resource pages accessible from the fixed header's Resources dropdown menu. The pages will follow existing patterns from admissions pages (apply, scholarships) and maintain consistency with the site's design system.

### Scope
This implementation covers all links in the Resources dropdown from the header navigation (`/components/layout/header.tsx` lines 22-29), excluding Parent Portal which is already configured as an external link.

## Pages to Build

1. **FACTS SIS** (`/resources/facts`) - Student Information System portal
2. **K-8 Resources** (`/resources/k8`) - Elementary and Junior High resources
3. **HS Resources** (`/resources/hs`) - High School resources
4. **Alumni** (`/resources/alumni`) - Alumni network and engagement
5. **Careers** (`/resources/careers`) - Employment opportunities

**Note:** Parent Portal (`/resources/parent-portal`) is already configured as an external link pointing to `https://portal.cccswarriors.org/` in the header navigation and requires no page implementation.

---

## Project Directory Structure

```
app/
└── resources/
    ├── facts/
    │   └── page.tsx
    ├── k8/
    │   └── page.tsx
    ├── hs/
    │   └── page.tsx
    ├── alumni/
    │   └── page.tsx
    └── careers/
        └── page.tsx

tests/
├── resources-facts.spec.ts
├── resources-k8.spec.ts
├── resources-hs.spec.ts
├── resources-alumni.spec.ts
└── resources-careers.spec.ts

public/graphics/photos/
├── alumni.avif (existing - 20KB)
├── careers.avif (existing - 119KB)
├── facts.svg (existing - 10KB)
├── k-8.html (existing - content source 265KB)
└── hs_resources.html (existing - content source 322KB)
```

---

## Design System Patterns

### Hero Section Pattern
Based on `/app/admissions/apply/page.tsx` and `/app/admissions/scholarships/page.tsx`:

```tsx
<section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
  <div className="container mx-auto px-4">
    <div className="max-w-6xl mx-auto">
      {/* Page Title - Exact typography from existing pages */}
      <h1
        className="text-[50px] font-heading font-semibold text-center mb-12"
        style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}
      >
        PAGE TITLE
      </h1>

      {/* Hero Image - 16:9 aspect ratio, max-w-4xl */}
      <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl">
        <div className="relative w-full aspect-video">
          <Image
            src="/graphics/photos/image.avif"
            alt="Descriptive alt text"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 896px, 896px"
          />
        </div>
      </div>

      {/* Tagline Box - rounded-full with shadow */}
      <div className="bg-white rounded-full px-8 py-6 shadow-lg">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-4">
            Tagline Here
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            Description text here
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
```

### Content Section Pattern
```tsx
<section className="py-20 bg-white">
  <div className="container mx-auto px-4">
    <div className="max-w-6xl mx-auto">
      {/* Section content */}
    </div>
  </div>
</section>
```

### Metadata Pattern
```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Title | Calvary Chapel Christian School",
  description: "Compelling 150-160 character description",
  openGraph: {
    title: "Page Title",
    description: "OG description",
    images: ["/graphics/photos/hero-image.avif"],
  },
};
```

### Typography Patterns
- **H1 Titles:** `text-[50px] font-heading font-semibold` with `letterSpacing: '-0.06em', lineHeight: '1em'`
- **H2 Subtitles:** `text-[32px] font-heading font-semibold text-cccs-gray-dark`
- **Body Text:** `text-lg md:text-xl text-foreground/80 leading-relaxed`
- **Section Headings:** Use existing `SectionHeading` component where applicable

---

## Page 1: FACTS SIS (`/resources/facts`)

### Overview
FACTS SIS (Student Information System) is the school's online portal for student information, grades, attendance, and family management.

### Files to Create

**Primary Files:**
- `/Users/keithkowalski/projects/cccs/app/resources/facts/page.tsx`
- `/Users/keithkowalski/projects/cccs/tests/resources-facts.spec.ts`

**Assets:**
- Hero Image: `/Users/keithkowalski/projects/cccs/public/graphics/photos/facts.svg` (existing - 10KB)

### Acceptance Criteria

#### Functional Requirements
- [ ] Page accessible at `/resources/facts`
- [ ] Displays FACTS SIS hero section with SVG logo
- [ ] Includes explanation of what FACTS SIS is
- [ ] Provides clear call-to-action buttons for login/access
- [ ] Links to FACTS SIS external portal (https://factsmgt.com/)
- [ ] External links open in new tab with `rel="noopener noreferrer"`
- [ ] Navigation from header Resources dropdown works correctly

#### Content Requirements
- [ ] Hero title: "FACTS SIS" (all caps, consistent with pattern)
- [ ] Tagline explaining student information system purpose
- [ ] Section explaining key features (grades, attendance, family info, payments)
- [ ] Login/Access button prominently displayed
- [ ] Instructions for first-time users
- [ ] Help/support contact information

#### Design Requirements
- [ ] Follows exact hero section pattern from admissions pages
- [ ] Light purple background for hero (`bg-cccs-purple-light`)
- [ ] White content sections with `py-20` spacing
- [ ] FACTS SVG logo displayed prominently (consider bg-white container for SVG)
- [ ] Responsive on mobile (390px), tablet (768px), desktop (1920px)
- [ ] Consistent typography using `font-heading` and `font-geist-sans`
- [ ] Shadow effects match existing pages (`shadow-lg`, `shadow-2xl`)

#### SEO Requirements
- [ ] Metadata title: "FACTS SIS | Calvary Chapel Christian School"
- [ ] Meta description explaining FACTS SIS functionality (150-160 chars)
- [ ] OpenGraph title and description set
- [ ] OpenGraph image set to facts.svg (consider using a screenshot if available)

### Implementation Details

**Component Structure:**
```tsx
import Image from "next/image";
import type { Metadata } from "next";
import { ExternalLink, GraduationCap, DollarSign, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "FACTS SIS | Calvary Chapel Christian School",
  description: "Access student information, grades, attendance, and family management through FACTS Student Information System.",
  openGraph: {
    title: "FACTS SIS",
    description: "Student Information System for CCCS families",
    images: ["/graphics/photos/facts.svg"],
  },
};

export default function FactsPage() {
  return (
    <>
      {/* Hero Section with FACTS logo */}
      <section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1
              className="text-[50px] font-heading font-semibold text-center mb-12"
              style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}
            >
              FACTS SIS
            </h1>

            {/* FACTS Logo - SVG needs white background */}
            <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl bg-white p-12">
              <div className="relative w-full aspect-video">
                <Image
                  src="/graphics/photos/facts.svg"
                  alt="FACTS Student Information System logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="bg-white rounded-full px-8 py-6 shadow-lg">
              <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-4">
                  Your Family Portal
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  Access grades, attendance, payments, and important school information all in one place through our FACTS Student Information System.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is FACTS SIS Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Features grid */}
          </div>
        </div>
      </section>

      {/* Access Portal CTA Section */}
      <section className="py-20 bg-cccs-purple-light/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Login button */}
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Support information */}
          </div>
        </div>
      </section>
    </>
  );
}
```

**Key Sections:**
1. Hero with FACTS logo (facts.svg on white background)
2. "Your Family Portal" tagline
3. Key features grid using Lucide icons:
   - `GraduationCap` - View Grades
   - `Calendar` - Check Attendance
   - `DollarSign` - Manage Payments
   - `Users` - Update Family Info
4. Access portal CTA with Button component
5. First-time user instructions
6. Help/support contact section

**External Links:**
- FACTS Management Portal: https://factsmgt.com/
- CCCS-specific FACTS URL (to be determined from stakeholder)

### Test Requirements

**Test File:** `/Users/keithkowalski/projects/cccs/tests/resources-facts.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

test.describe('FACTS SIS Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/resources/facts');
  });

  test('should have correct page title and metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/FACTS SIS/);
    await expect(page.locator('h1')).toContainText('FACTS SIS');
  });

  test('should display hero section with FACTS logo', async ({ page }) => {
    const heroImage = page.locator('section').first().locator('img');
    await expect(heroImage).toBeVisible();
    await expect(page.getByText('Your Family Portal')).toBeVisible();
  });

  test('should display key features section', async ({ page }) => {
    await expect(page.getByText('View Grades')).toBeVisible();
    await expect(page.getByText('Check Attendance')).toBeVisible();
    await expect(page.getByText('Manage Payments')).toBeVisible();
  });

  test('should have access portal button/link', async ({ page }) => {
    const accessButton = page.getByRole('link', { name: /Access FACTS|Login/i });
    await expect(accessButton).toBeVisible();
    await expect(accessButton).toHaveAttribute('target', '_blank');
    await expect(accessButton).toHaveAttribute('rel', /noopener/);
  });

  test('should display help section', async ({ page }) => {
    await expect(page.getByText(/support|help|contact/i)).toBeVisible();
  });

  test('should have external links that open in new tab', async ({ page }) => {
    const externalLinks = page.locator('a[target="_blank"]');
    const count = await externalLinks.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < Math.min(count, 3); i++) {
      await expect(externalLinks.nth(i)).toHaveAttribute('rel', /noopener/);
    }
  });
});

test.describe('FACTS SIS Page - Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('should be responsive on mobile', async ({ page }) => {
    await page.goto('/resources/facts');
    await expect(page.locator('h1')).toContainText('FACTS SIS');
    await expect(page.getByText('Your Family Portal')).toBeVisible();
  });
});
```

### Estimated Effort

- **Development:** 3-4 hours
- **Testing:** 1 hour
- **Content gathering:** 0.5 hours
- **Complexity:** Simple (straightforward informational page with external link)
- **Total:** 4.5-5.5 hours

---

## Page 2: K-8 Resources (`/resources/k8`)

### Overview
Resource hub for K-8 students and parents with links to educational materials, curriculum information, and student resources. Content extracted from legacy HTML file.

### Files to Create

**Primary Files:**
- `/Users/keithkowalski/projects/cccs/app/resources/k8/page.tsx`
- `/Users/keithkowalski/projects/cccs/tests/resources-k8.spec.ts`

**Content Source:**
- `/Users/keithkowalski/projects/cccs/public/graphics/photos/k-8.html` (extract content and links)

**Assets:**
- Hero image: Extract from k-8.html or use existing school photos

### Acceptance Criteria

#### Functional Requirements
- [ ] Page accessible at `/resources/k8`
- [ ] Displays organized resource categories extracted from k-8.html
- [ ] External resource links work correctly
- [ ] All external links open in new tab with `rel="noopener noreferrer"`
- [ ] Resource cards/sections are clearly organized
- [ ] Navigation from header works correctly

#### Content Requirements
- [ ] Hero title: "K-8 RESOURCES" (all caps)
- [ ] Tagline: "Everything you need" or "Supporting Our K-8 Learners"
- [ ] Resource categories extracted from k-8.html (likely: Google Classroom, educational tools)
- [ ] Links extracted and verified from legacy content
- [ ] Descriptive text for each resource
- [ ] Organized by category or resource type

#### Design Requirements
- [ ] Hero section with K-8 students image
- [ ] Resource cards in grid layout using Card component
- [ ] Icons for different resource types (BookOpen, Pencil, etc.)
- [ ] Consistent spacing and typography
- [ ] Mobile-responsive grid layout (1 column mobile, 2-3 columns desktop)
- [ ] Hover effects on resource cards

#### SEO Requirements
- [ ] Metadata title: "K-8 Resources | Calvary Chapel Christian School"
- [ ] Meta description listing key resource types (150-160 chars)
- [ ] OpenGraph image set to hero image

### Implementation Details

**Component Structure:**
```tsx
import Image from "next/image";
import type { Metadata } from "next";
import { BookOpen, Globe, Pencil, Calculator, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "K-8 Resources | Calvary Chapel Christian School",
  description: "Educational resources, learning tools, and curriculum materials for K-8 students and parents at CCCS.",
  openGraph: {
    title: "K-8 Resources",
    description: "Supporting our K-8 learners with quality educational resources",
    images: ["/graphics/photos/k8-hero.jpg"],
  },
};

export default function K8ResourcesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        {/* Standard hero pattern */}
      </section>

      {/* Resource Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              School Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Resource cards */}
            </div>
          </div>
        </div>
      </section>

      {/* Additional sections as needed */}
    </>
  );
}
```

**Key Sections:**
1. Hero with K-8 students image (extract from HTML or use existing)
2. "Everything you need" tagline
3. Resource categories grid:
   - Google Classroom (confirmed from HTML preview)
   - Additional educational tools extracted from k-8.html
4. External educational links organized by category
5. Parent resources (if present in HTML)

**Content Extraction Strategy:**
From the HTML preview, we can see the page includes:
- Navigation to Google Classroom (classroom.google.com)
- Resource cards with icons, titles, descriptions, and "OPEN" buttons
- Organized by categories (likely "School", "Parent Resources", etc.)

**Resource Card Pattern:**
```tsx
<Card className="p-6 hover:shadow-lg transition-shadow">
  <div className="flex items-start gap-4">
    <div className="p-3 bg-cccs-purple-light rounded-lg">
      <Icon className="h-6 w-6 text-cccs-purple-primary" />
    </div>
    <div className="flex-1">
      <h3 className="font-heading font-semibold text-xl mb-2">
        Resource Title
      </h3>
      <p className="text-muted-foreground mb-4">
        Description text
      </p>
      <a
        href="https://external-url.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-cccs-purple-primary hover:underline"
      >
        OPEN
        <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  </div>
</Card>
```

### Test Requirements

**Test File:** `/Users/keithkowalski/projects/cccs/tests/resources-k8.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

test.describe('K-8 Resources Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/resources/k8');
  });

  test('should have correct page title and metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/K-8 Resources/);
    await expect(page.locator('h1')).toContainText('K-8 RESOURCES');
  });

  test('should display hero section with image', async ({ page }) => {
    const heroImage = page.locator('section').first().locator('img');
    await expect(heroImage).toBeVisible();
    await expect(page.getByText(/Everything you need|Supporting Our K-8 Learners/)).toBeVisible();
  });

  test('should display resource categories', async ({ page }) => {
    // Should have at least 3 resource cards
    const resourceCards = page.locator('a[target="_blank"]');
    const count = await resourceCards.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('should have Google Classroom resource', async ({ page }) => {
    await expect(page.getByText('Google Classroom')).toBeVisible();
  });

  test('should have external links with proper attributes', async ({ page }) => {
    const externalLinks = page.locator('a[target="_blank"]');
    const count = await externalLinks.count();

    for (let i = 0; i < Math.min(count, 5); i++) {
      await expect(externalLinks.nth(i)).toHaveAttribute('rel', /noopener/);
    }
  });

  test('should have resource grid layout', async ({ page }) => {
    // Check for grid layout on desktop
    const grid = page.locator('.grid');
    await expect(grid.first()).toBeVisible();
  });
});

test.describe('K-8 Resources Page - Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('should be responsive on mobile', async ({ page }) => {
    await page.goto('/resources/k8');
    await expect(page.locator('h1')).toContainText('K-8 RESOURCES');
    // Grid should stack to single column
    await expect(page.getByText('Google Classroom')).toBeVisible();
  });
});
```

### Estimated Effort

- **Development:** 5-6 hours (includes content extraction and organization)
- **Testing:** 1.5 hours
- **Content extraction:** 2 hours (parsing HTML, organizing, verifying links)
- **Complexity:** Medium (requires parsing legacy HTML content)
- **Total:** 8.5-9.5 hours

---

## Page 3: HS Resources (`/resources/hs`)

### Overview
Resource hub for high school students and parents with links to college prep, career resources, and academic tools. Content extracted from legacy HTML file.

### Files to Create

**Primary Files:**
- `/Users/keithkowalski/projects/cccs/app/resources/hs/page.tsx`
- `/Users/keithkowalski/projects/cccs/tests/resources-hs.spec.ts`

**Content Source:**
- `/Users/keithkowalski/projects/cccs/public/graphics/photos/hs_resources.html` (extract content and links)

**Assets:**
- Hero image: Extract from hs_resources.html or use existing school photos

### Acceptance Criteria

#### Functional Requirements
- [ ] Page accessible at `/resources/hs`
- [ ] Displays organized resource categories for high school
- [ ] College prep resources section visible
- [ ] Career resources section visible (if in legacy HTML)
- [ ] External links work correctly
- [ ] All external links open in new tab with `rel="noopener noreferrer"`
- [ ] Navigation from header works correctly

#### Content Requirements
- [ ] Hero title: "HIGH SCHOOL RESOURCES" (all caps)
- [ ] Tagline about preparing for college/career or "Everything you need"
- [ ] Resource categories extracted from hs_resources.html
- [ ] Links to Google Classroom (confirmed from HTML preview)
- [ ] SAT/ACT prep resources (if applicable)
- [ ] College application resources (if in HTML)
- [ ] Academic support tools

#### Design Requirements
- [ ] Hero section with high school students image
- [ ] Resource cards organized by category
- [ ] Prominent college/career focus (if applicable)
- [ ] Icons for different resource types
- [ ] Consistent with K-8 resources layout
- [ ] Mobile-responsive grid design

#### SEO Requirements
- [ ] Metadata title: "High School Resources | Calvary Chapel Christian School"
- [ ] Meta description highlighting college prep and resources (150-160 chars)
- [ ] OpenGraph image set to hero image

### Implementation Details

**Component Structure:**
```tsx
import Image from "next/image";
import type { Metadata } from "next";
import { GraduationCap, BookOpen, Globe, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "High School Resources | Calvary Chapel Christian School",
  description: "High school resources including college prep, academic tools, and learning platforms for CCCS students.",
  openGraph: {
    title: "High School Resources",
    description: "Preparing for your future with quality educational resources",
    images: ["/graphics/photos/hs-hero.jpg"],
  },
};

export default function HSResourcesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        {/* Standard hero pattern */}
      </section>

      {/* School Resources Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              School Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Resource cards - Google Classroom, etc. */}
            </div>
          </div>
        </div>
      </section>

      {/* Additional sections based on extracted content */}
    </>
  );
}
```

**Key Sections:**
1. Hero with high school students image (from HTML or existing photos)
2. "Everything you need" or "Preparing for Your Future" tagline
3. School Resources section with Google Classroom (confirmed from preview)
4. Additional resource categories from hs_resources.html
5. College prep resources (if present in HTML)
6. Career resources (if present in HTML)

**Content Extraction Strategy:**
From the HTML preview, the page structure is very similar to K-8:
- Google Classroom link (classroom.google.com)
- Resource cards with icons, titles, descriptions
- "Everything you need" messaging
- "Explore tools and guidance to help navigate every step of the high school journey!"

**Note:** Layout and structure appear nearly identical to K-8 Resources, just with high school-specific content.

### Test Requirements

**Test File:** `/Users/keithkowalski/projects/cccs/tests/resources-hs.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

test.describe('High School Resources Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/resources/hs');
  });

  test('should have correct page title and metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/High School Resources/);
    await expect(page.locator('h1')).toContainText(/HIGH SCHOOL RESOURCES|HS RESOURCES/);
  });

  test('should display hero section with image', async ({ page }) => {
    const heroImage = page.locator('section').first().locator('img');
    await expect(heroImage).toBeVisible();
    await expect(page.getByText(/Everything you need|Preparing for Your Future/)).toBeVisible();
  });

  test('should display resource categories', async ({ page }) => {
    // Should have at least 3 resource cards
    const resourceCards = page.locator('a[target="_blank"]');
    const count = await resourceCards.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('should have Google Classroom resource', async ({ page }) => {
    await expect(page.getByText('Google Classroom')).toBeVisible();
  });

  test('should have school resources section', async ({ page }) => {
    await expect(page.getByText(/School|Academic/i)).toBeVisible();
  });

  test('should have external links with proper attributes', async ({ page }) => {
    const externalLinks = page.locator('a[target="_blank"]');
    const count = await externalLinks.count();

    for (let i = 0; i < Math.min(count, 5); i++) {
      await expect(externalLinks.nth(i)).toHaveAttribute('rel', /noopener/);
    }
  });
});

test.describe('High School Resources Page - Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('should be responsive on mobile', async ({ page }) => {
    await page.goto('/resources/hs');
    await expect(page.locator('h1')).toContainText(/HIGH SCHOOL RESOURCES|HS RESOURCES/);
    await expect(page.getByText('Google Classroom')).toBeVisible();
  });
});
```

### Estimated Effort

- **Development:** 4-5 hours (similar to K-8, can reuse patterns)
- **Testing:** 1.5 hours
- **Content extraction:** 1.5 hours (similar to K-8, faster with established process)
- **Complexity:** Medium (requires parsing legacy HTML content)
- **Total:** 7-8 hours

---

## Page 4: Alumni (`/resources/alumni`)

### Overview
Dedicated page for CCCS alumni featuring community engagement, success stories, and opportunities to stay connected.

### Files to Create

**Primary Files:**
- `/Users/keithkowalski/projects/cccs/app/resources/alumni/page.tsx`
- `/Users/keithkowalski/projects/cccs/tests/resources-alumni.spec.ts`

**Assets:**
- Hero image: `/Users/keithkowalski/projects/cccs/public/graphics/photos/alumni.avif` (existing - 20KB)

### Acceptance Criteria

#### Functional Requirements
- [ ] Page accessible at `/resources/alumni`
- [ ] Displays alumni hero section with alumni.avif image
- [ ] Alumni network information visible
- [ ] Contact method for alumni updates (email link or form)
- [ ] Social media links (if applicable)
- [ ] Navigation from header works correctly

#### Content Requirements
- [ ] Hero title: "ALUMNI" (all caps)
- [ ] Tagline: "Once a Warrior, Always a Warrior" or similar community messaging
- [ ] Alumni network information
- [ ] Success stories or testimonials (if available from stakeholder)
- [ ] How to stay connected section
- [ ] Alumni updates/newsletter information
- [ ] Contact information for alumni coordinator

#### Design Requirements
- [ ] Hero section with alumni.avif image (16:9 aspect ratio)
- [ ] Inspiring and community-focused design
- [ ] Success stories in card format (if applicable)
- [ ] Contact email or social links
- [ ] Social proof elements
- [ ] Mobile-responsive layout
- [ ] Warm, welcoming color scheme

#### SEO Requirements
- [ ] Metadata title: "Alumni | Calvary Chapel Christian School"
- [ ] Meta description about alumni community (150-160 chars)
- [ ] OpenGraph image: alumni.avif

### Implementation Details

**Component Structure:**
```tsx
import Image from "next/image";
import type { Metadata } from "next";
import { Award, Users, Mail, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Alumni | Calvary Chapel Christian School",
  description: "Join the CCCS alumni community. Stay connected, share your story, and give back to your alma mater.",
  openGraph: {
    title: "Alumni",
    description: "Once a Warrior, Always a Warrior",
    images: ["/graphics/photos/alumni.avif"],
  },
};

export default function AlumniPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1
              className="text-[50px] font-heading font-semibold text-center mb-12"
              style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}
            >
              ALUMNI
            </h1>

            <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full aspect-video">
                <Image
                  src="/graphics/photos/alumni.avif"
                  alt="CCCS Alumni community"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 896px, 896px"
                />
              </div>
            </div>

            <div className="bg-white rounded-full px-8 py-6 shadow-lg">
              <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-4">
                  Once a Warrior, Always a Warrior
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  Stay connected with your CCCS family and continue making an impact in your community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alumni Network Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Network information and benefits */}
          </div>
        </div>
      </section>

      {/* Stay Connected Section */}
      <section className="py-20 bg-cccs-purple-light/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Contact email or form */}
          </div>
        </div>
      </section>

      {/* Success Stories (if available) */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Alumni testimonials or achievements */}
          </div>
        </div>
      </section>
    </>
  );
}
```

**Key Sections:**
1. Hero with alumni photo (alumni.avif - 20KB optimized image)
2. "Once a Warrior, Always a Warrior" tagline
3. Alumni network information:
   - Stay connected with fellow alumni
   - Events and gatherings
   - Mentorship opportunities
4. Stay connected section:
   - Email contact for alumni coordinator
   - Social media links (if alumni groups exist)
   - Newsletter signup
5. Success stories section (optional - needs stakeholder input):
   - Alumni achievements
   - Career highlights
   - Testimonials
6. Ways to give back:
   - Mentoring current students
   - Career day participation
   - Donations (link to Give page)

**Content Strategy:**
- **Requires stakeholder input for:**
  - Alumni coordinator contact email
  - Success stories or testimonials
  - Alumni events information
  - Social media groups (if exist)
- **Default content includes:**
  - General alumni network messaging
  - Ways to stay connected
  - Link to donation page (existing)

### Test Requirements

**Test File:** `/Users/keithkowalski/projects/cccs/tests/resources-alumni.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

test.describe('Alumni Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/resources/alumni');
  });

  test('should have correct page title and metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/Alumni/);
    await expect(page.locator('h1')).toContainText('ALUMNI');
  });

  test('should display hero section with alumni image', async ({ page }) => {
    const heroImage = page.locator('section').first().locator('img[alt*="Alumni"]');
    await expect(heroImage).toBeVisible();
    await expect(page.getByText(/Once a Warrior, Always a Warrior/)).toBeVisible();
  });

  test('should display alumni network information', async ({ page }) => {
    await expect(page.getByText(/stay connected|alumni network/i)).toBeVisible();
  });

  test('should have contact section', async ({ page }) => {
    // Should have either email link or contact form
    const contactElements = page.locator('a[href^="mailto:"], form');
    const count = await contactElements.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('should have ways to give back section', async ({ page }) => {
    await expect(page.getByText(/give back|support|mentor/i)).toBeVisible();
  });
});

test.describe('Alumni Page - Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('should be responsive on mobile', async ({ page }) => {
    await page.goto('/resources/alumni');
    await expect(page.locator('h1')).toContainText('ALUMNI');
    await expect(page.getByText(/Once a Warrior, Always a Warrior/)).toBeVisible();
  });
});
```

### Estimated Effort

- **Development:** 3-4 hours
- **Testing:** 1 hour
- **Content gathering:** 1 hour (stakeholder input)
- **Complexity:** Simple to Medium (depends on content availability)
- **Total:** 5-6 hours

**Note:** Timeline may extend if waiting for stakeholder input on success stories and contact information.

---

## Page 5: Careers (`/resources/careers`)

### Overview
Career opportunities page for those interested in joining the CCCS faculty and staff. Includes information about working at CCCS, application process, and school culture.

### Files to Create

**Primary Files:**
- `/Users/keithkowalski/projects/cccs/app/resources/careers/page.tsx`
- `/Users/keithkowalski/projects/cccs/tests/resources-careers.spec.ts`

**Assets:**
- Hero image: `/Users/keithkowalski/projects/cccs/public/graphics/photos/careers.avif` (existing - 119KB)

### Acceptance Criteria

#### Functional Requirements
- [ ] Page accessible at `/resources/careers`
- [ ] Displays careers hero section with careers.avif image
- [ ] Lists current job openings OR "No openings at this time" message
- [ ] Application process information visible
- [ ] Contact information for HR/hiring visible
- [ ] Information about working at CCCS displayed
- [ ] Navigation from header works correctly

#### Content Requirements
- [ ] Hero title: "CAREERS" (all caps)
- [ ] Tagline: "Join Our Team" or "Make a Difference"
- [ ] "Why Work at CCCS" section highlighting mission and values
- [ ] Current job openings section (with fallback for no openings)
- [ ] Application process and requirements
- [ ] Contact information for HR/hiring
- [ ] School mission and values integration

#### Design Requirements
- [ ] Hero section with careers.avif image (16:9 aspect ratio)
- [ ] Job listings in card format (if available)
- [ ] Professional and welcoming design
- [ ] Clear call-to-action for applying
- [ ] Values/benefits highlighted visually
- [ ] Mobile-responsive layout
- [ ] Consistent with other resource pages

#### SEO Requirements
- [ ] Metadata title: "Careers | Calvary Chapel Christian School"
- [ ] Meta description about career opportunities (150-160 chars)
- [ ] OpenGraph image: careers.avif

### Implementation Details

**Component Structure:**
```tsx
import Image from "next/image";
import type { Metadata } from "next";
import { Briefcase, Heart, Users, Mail, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Careers | Calvary Chapel Christian School",
  description: "Join the CCCS team. Explore career opportunities in Christian education and make a lasting impact in students' lives.",
  openGraph: {
    title: "Careers",
    description: "Join our mission to provide Christ-centered education",
    images: ["/graphics/photos/careers.avif"],
  },
};

interface JobListing {
  title: string;
  department: string;
  type: "Full-time" | "Part-time" | "Substitute";
  description: string;
  requirements?: string[];
}

// Placeholder - to be updated by HR
const currentOpenings: JobListing[] = [];

export default function CareersPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1
              className="text-[50px] font-heading font-semibold text-center mb-12"
              style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}
            >
              CAREERS
            </h1>

            <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full aspect-video">
                <Image
                  src="/graphics/photos/careers.avif"
                  alt="CCCS faculty and staff"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 896px, 896px"
                />
              </div>
            </div>

            <div className="bg-white rounded-full px-8 py-6 shadow-lg">
              <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-4">
                  Join Our Team
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  Make a lasting impact by investing in the next generation through Christ-centered education.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work at CCCS Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              Why Work at CCCS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Values cards */}
            </div>
          </div>
        </div>
      </section>

      {/* Current Openings Section */}
      <section className="py-20 bg-cccs-purple-light/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              Current Openings
            </h2>
            {currentOpenings.length > 0 ? (
              <div className="grid gap-6">
                {currentOpenings.map((job, index) => (
                  <Card key={index} className="p-6">
                    {/* Job listing details */}
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center max-w-2xl mx-auto">
                <p className="text-lg text-foreground/80 mb-6">
                  We currently have no open positions. Please check back soon or submit your resume for future opportunities.
                </p>
                {/* Contact email */}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* How to apply, requirements */}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-cccs-purple-light/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* HR contact information */}
          </div>
        </div>
      </section>
    </>
  );
}
```

**Key Sections:**
1. Hero with team/staff photo (careers.avif - 119KB)
2. "Join Our Team" tagline
3. Why Work at CCCS section:
   - Faith-based mission (Heart icon)
   - Supportive community (Users icon)
   - Professional growth (CheckCircle icon)
4. Current job openings:
   - Job cards with title, department, type, description
   - Fallback message: "We currently have no open positions..."
5. Application process:
   - How to apply
   - Required qualifications
   - Background check requirements
6. Contact HR section:
   - Email link for inquiries
   - Phone number (if available)

**Content Strategy:**
- **Requires HR input for:**
  - Current job openings
  - Application process details
  - Contact information
  - Benefits information
- **Default content includes:**
  - Why work at CCCS (mission-driven)
  - Fallback message for no openings
  - General application requirements

**Job Listing Interface:**
```tsx
interface JobListing {
  title: string;
  department: string;
  type: "Full-time" | "Part-time" | "Substitute";
  description: string;
  requirements?: string[];
}
```

### Test Requirements

**Test File:** `/Users/keithkowalski/projects/cccs/tests/resources-careers.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

test.describe('Careers Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/resources/careers');
  });

  test('should have correct page title and metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/Careers/);
    await expect(page.locator('h1')).toContainText('CAREERS');
  });

  test('should display hero section with careers image', async ({ page }) => {
    const heroImage = page.locator('section').first().locator('img[alt*="CCCS"]');
    await expect(heroImage).toBeVisible();
    await expect(page.getByText(/Join Our Team/)).toBeVisible();
  });

  test('should display "Why Work at CCCS" section', async ({ page }) => {
    await expect(page.getByText('Why Work at CCCS')).toBeVisible();
  });

  test('should display job openings section', async ({ page }) => {
    await expect(page.getByText(/Current Openings|Open Positions/)).toBeVisible();

    // Should show either job listings or fallback message
    const hasJobListings = await page.locator('h3').count() > 2;
    const hasFallbackMessage = await page.getByText(/no open positions|check back soon/i).isVisible();

    expect(hasJobListings || hasFallbackMessage).toBeTruthy();
  });

  test('should display application process section', async ({ page }) => {
    await expect(page.getByText(/Application Process|How to Apply/)).toBeVisible();
  });

  test('should have contact information', async ({ page }) => {
    // Should have email link for HR
    const emailLink = page.locator('a[href^="mailto:"]');
    await expect(emailLink.first()).toBeVisible();
  });
});

test.describe('Careers Page - Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('should be responsive on mobile', async ({ page }) => {
    await page.goto('/resources/careers');
    await expect(page.locator('h1')).toContainText('CAREERS');
    await expect(page.getByText(/Join Our Team/)).toBeVisible();
    await expect(page.getByText('Why Work at CCCS')).toBeVisible();
  });
});
```

### Estimated Effort

- **Development:** 3-4 hours
- **Testing:** 1 hour
- **Content gathering:** 1 hour (HR input)
- **Complexity:** Simple (straightforward informational page)
- **Total:** 5-6 hours

**Note:** Timeline may extend if waiting for HR input on job openings and application process.

---

## Common Components & Utilities

### Existing Components to Use

**From Shadcn UI:**
- `Button` - `/components/ui/button.tsx`
- `Card` - `/components/ui/card.tsx`

**From Project:**
- `SectionHeading` - Check if exists, otherwise create simple heading component

**From Lucide React:**
All icons imported from `lucide-react` (per project constraints):
```tsx
import {
  BookOpen,
  GraduationCap,
  Briefcase,
  Award,
  ExternalLink,
  Lightbulb,
  DollarSign,
  Calendar,
  Users,
  Heart,
  Mail,
  Globe,
  Pencil,
  Calculator,
  CheckCircle
} from "lucide-react";
```

### Shared Patterns

**External Link Component Pattern:**
```tsx
<a
  href="https://example.com"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 text-cccs-purple-primary hover:underline"
>
  Link Text
  <ExternalLink className="h-4 w-4" />
</a>
```

**Resource Card Pattern:**
```tsx
<Card className="p-6 hover:shadow-lg transition-shadow">
  <div className="flex items-start gap-4">
    <div className="p-3 bg-cccs-purple-light rounded-lg flex-shrink-0">
      <Icon className="h-6 w-6 text-cccs-purple-primary" />
    </div>
    <div className="flex-1">
      <h3 className="font-heading font-semibold text-xl mb-2">
        Resource Title
      </h3>
      <p className="text-muted-foreground mb-4">
        Description text providing context for this resource.
      </p>
      <a
        href="https://external-url.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-cccs-purple-primary hover:underline font-medium"
      >
        OPEN
        <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  </div>
</Card>
```

**Feature Card Pattern:**
```tsx
<Card className="p-6 text-center">
  <div className="flex justify-center mb-4">
    <div className="p-4 bg-cccs-purple-light rounded-full">
      <Icon className="h-8 w-8 text-cccs-purple-primary" />
    </div>
  </div>
  <h3 className="font-heading font-semibold text-xl mb-2">
    Feature Title
  </h3>
  <p className="text-muted-foreground">
    Feature description text
  </p>
</Card>
```

**Section Heading Pattern:**
```tsx
<h2 className="text-[32px] font-heading font-semibold text-center mb-12">
  Section Title
</h2>
```

### Color Utilities from Tailwind Config

Based on existing pages:
- `bg-cccs-purple-light` - Light purple background for hero sections
- `bg-cccs-purple-primary` - Primary purple color
- `text-cccs-gray-dark` - Dark gray for headings
- `text-foreground/80` - Body text with 80% opacity
- `text-muted-foreground` - Muted text color
- `shadow-lg` - Large shadow for cards
- `shadow-2xl` - Extra large shadow for hero images

---

## Implementation Order & Dependencies

### Phase 1: Simple Pages (Days 1-3)
**Priority:** High
**Estimated Time:** 13-17 hours

#### Day 1: FACTS SIS (5-6 hours)
- Create `/app/resources/facts/page.tsx`
- Write test file
- Verify FACTS portal URL with stakeholder
- Test and refine

**Rationale:** Start with simplest page to establish pattern

#### Day 2: Careers (5-6 hours)
- Create `/app/resources/careers/page.tsx`
- Write test file
- Get HR input on job openings and process
- Test and refine

**Rationale:** Similar complexity to FACTS, existing hero image

#### Day 3: Alumni (5-6 hours)
- Create `/app/resources/alumni/page.tsx`
- Write test file
- Get stakeholder input on success stories (optional)
- Test and refine

**Rationale:** Existing hero image, straightforward content

### Phase 2: Complex Pages (Days 4-6)
**Priority:** Medium
**Estimated Time:** 15-17 hours

#### Day 4-5: K-8 Resources (8.5-9.5 hours)
- Extract content from k-8.html (2 hours)
- Create resource data structure (1 hour)
- Create `/app/resources/k8/page.tsx` (3-4 hours)
- Write test file (1.5 hours)
- Verify all external links (1 hour)

**Rationale:** More complex content extraction, establishes pattern for HS

#### Day 6: HS Resources (7-8 hours)
- Extract content from hs_resources.html (1.5 hours)
- Create resource data structure (reuse K-8 pattern) (0.5 hours)
- Create `/app/resources/hs/page.tsx` (3-4 hours)
- Write test file (1.5 hours)
- Verify all external links (0.5 hours)

**Rationale:** Can reuse K-8 patterns, faster implementation

### Phase 3: Testing & Polish (Day 7)
**Priority:** High
**Estimated Time:** 4-6 hours

#### Day 7: Comprehensive Testing & Polish
- Run all Playwright tests (1 hour)
- Cross-browser testing (Chrome, Safari, Firefox) (1 hour)
- Mobile responsiveness testing on real devices (1 hour)
- Link verification (30 mins)
- Performance testing (Lighthouse) (30 mins)
- Final polish and fixes (1-2 hours)

### Parallel Work Opportunities

**Can be done simultaneously:**
- FACTS SIS and Alumni (no dependencies, different developers)
- Careers and K-8 Resources (no dependencies)
- Test files can be written in parallel after pages are built
- Content gathering can happen in parallel with development

**Sequential dependencies:**
- K-8 Resources should be completed before HS Resources (same extraction process, learn from K-8)
- All pages should be complete before comprehensive testing
- Content extraction should happen before page development for K-8 and HS

**Critical Path:**
1. FACTS SIS (establish pattern)
2. K-8 Resources (content extraction, establish resource page pattern)
3. HS Resources (reuse K-8 pattern)
4. Alumni & Careers (can happen anytime, no dependencies)
5. Comprehensive testing (after all pages complete)

---

## Testing Strategy

### Test File Structure

Each test file follows the pattern from `/tests/scholarships.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test.describe('[Page Name] Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/resources/[route]');
  });

  test('should have correct page title and metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/Expected Title/);
    await expect(page.locator('h1')).toContainText('EXPECTED TITLE');
  });

  test('should display hero section with image', async ({ page }) => {
    const heroImage = page.locator('section').first().locator('img');
    await expect(heroImage).toBeVisible();
    await expect(page.getByText('[Tagline]')).toBeVisible();
  });

  // Page-specific tests...

  test('should have external links that open in new tab', async ({ page }) => {
    const externalLinks = page.locator('a[target="_blank"]');
    const count = await externalLinks.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < Math.min(count, 5); i++) {
      await expect(externalLinks.nth(i)).toHaveAttribute('rel', /noopener/);
    }
  });
});

test.describe('[Page Name] Page - Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('should be responsive on mobile', async ({ page }) => {
    await page.goto('/resources/[route]');
    await expect(page.locator('h1')).toContainText('EXPECTED TITLE');
    // Additional mobile-specific tests...
  });
});
```

### Shared Test Cases (All Pages)

#### 1. Metadata & SEO
- [ ] Page title matches format: "[Page Name] | Calvary Chapel Christian School"
- [ ] Meta description present and under 160 characters
- [ ] H1 heading present and matches expected text
- [ ] OpenGraph tags present

#### 2. Hero Section
- [ ] H1 title visible with correct text (all caps)
- [ ] Hero image loads and displays
- [ ] Hero image has proper alt text
- [ ] Tagline visible in rounded-full white box
- [ ] Hero section has light purple background

#### 3. Layout & Spacing
- [ ] All sections have consistent vertical spacing (py-20)
- [ ] Max-width container (max-w-6xl) applied to content
- [ ] No horizontal scroll on mobile
- [ ] Proper padding on all viewports (px-4)

#### 4. External Links
- [ ] Open in new tab (`target="_blank"`)
- [ ] Have `rel="noopener noreferrer"`
- [ ] Are properly styled and visible
- [ ] Have hover effects

#### 5. Responsive Design
- [ ] Desktop (1920x1080) - full layout
- [ ] Tablet (768x1024) - adjusted layout
- [ ] Mobile (390x844) - stacked layout
- [ ] No layout breaks at any viewport
- [ ] Images scale properly
- [ ] Grid columns adjust correctly

#### 6. Accessibility
- [ ] Proper heading hierarchy (h1 → h2 → h3)
- [ ] Alt text on all images
- [ ] Sufficient color contrast
- [ ] Links are keyboard navigable

### Page-Specific Test Cases

#### FACTS SIS
- [ ] FACTS logo (SVG) visible
- [ ] Login/Access button visible and links correctly
- [ ] Features section displays at least 3 features
- [ ] Help contact information visible

#### K-8 Resources
- [ ] At least 3 resource categories visible
- [ ] Google Classroom resource present
- [ ] Resource cards have icons
- [ ] External resource links work
- [ ] Grid layout responsive (3 cols → 2 cols → 1 col)

#### HS Resources
- [ ] School resources section visible
- [ ] Google Classroom resource present
- [ ] At least 3 resource cards
- [ ] Grid layout responsive
- [ ] Same structure as K-8 Resources

#### Alumni
- [ ] Alumni image (alumni.avif) displays correctly
- [ ] "Once a Warrior, Always a Warrior" tagline visible
- [ ] Network information visible
- [ ] Stay connected section visible
- [ ] Contact method available (email or form)

#### Careers
- [ ] Careers image (careers.avif) displays correctly
- [ ] "Why Work at CCCS" section visible with values
- [ ] Job openings section visible (handles both cases: with/without jobs)
- [ ] Application process section visible
- [ ] Contact information visible (email link)

### Test Execution Commands

**Run all resource tests:**
```bash
npx playwright test tests/resources-*.spec.ts
```

**Run specific page test:**
```bash
npx playwright test tests/resources-facts.spec.ts
npx playwright test tests/resources-k8.spec.ts
npx playwright test tests/resources-hs.spec.ts
npx playwright test tests/resources-alumni.spec.ts
npx playwright test tests/resources-careers.spec.ts
```

**Run with UI mode:**
```bash
npm run test:ui
```

**Run all tests (including resources):**
```bash
npm run test
```

### Browser Testing Matrix

Test on all devices/browsers per project test configuration:

| Browser | Viewport | Device |
|---------|----------|--------|
| Desktop Chrome | 1920x1080 | Desktop |
| Mobile Chrome | 390x844 | Pixel 5 |
| Mobile Safari | 390x844 | iPhone 12 |

### Performance Testing

**Metrics to verify:**
- [ ] Page load time < 2 seconds (on 3G)
- [ ] Hero images optimized (using Next.js Image component)
- [ ] No unnecessary JavaScript bundles
- [ ] Lighthouse score > 90 for:
  - Performance
  - Accessibility
  - Best Practices
  - SEO

**Test with:**
```bash
npm run build
npm run start
# Then run Lighthouse in Chrome DevTools
```

---

## Content Requirements & Sources

### Content To Gather from Stakeholders

#### FACTS SIS
- [ ] CCCS-specific FACTS portal URL
- [ ] Login instructions for new families
- [ ] Help/support contact information
- [ ] Key features list (if different from standard FACTS)

**Default/Fallback:**
- Use generic factsmgt.com link
- Standard FACTS features (grades, attendance, payments, family info)
- Use contact page email for support

#### Alumni
- [ ] Alumni coordinator name and email
- [ ] Success stories or testimonials (optional)
- [ ] Alumni newsletter signup information
- [ ] Social media group links (if exist)
- [ ] Alumni events information

**Default/Fallback:**
- Use contact page email for alumni inquiries
- Generic "Once a Warrior, Always a Warrior" messaging
- No success stories section (can be added later)

#### Careers
- [ ] Current job openings (if any)
- [ ] Application process details
- [ ] HR contact email/phone
- [ ] Benefits information (if shareable)
- [ ] Required qualifications/certifications

**Default/Fallback:**
- "No openings at this time" message
- Generic application process (email resume)
- Use contact page email for career inquiries

### Content To Extract from Legacy HTML

#### K-8 Resources (from k-8.html)

**Extraction Process:**
1. Open k-8.html in browser and manually review
2. Extract all external links:
   - Google Classroom (confirmed)
   - Additional educational resources
   - Parent resources
   - Student tools
3. Extract resource descriptions and categories
4. Organize into logical groups
5. Verify all links are still active
6. Create TypeScript data structure:

```typescript
interface Resource {
  title: string;
  description: string;
  url: string;
  icon: LucideIcon;
  category: "School" | "Parent" | "Student" | "Academic";
}

const k8Resources: Resource[] = [
  {
    title: "Google Classroom",
    description: "A digital platform that streamlines assignments, communication, and collaboration for students and teachers.",
    url: "https://classroom.google.com",
    icon: Globe,
    category: "School"
  },
  // Additional resources from HTML...
];
```

#### HS Resources (from hs_resources.html)

**Extraction Process:**
1. Same process as K-8 Resources
2. Extract Google Classroom and other school resources
3. Look for high school-specific resources:
   - College prep tools
   - Career planning resources
   - SAT/ACT prep
4. Organize into categories
5. Reuse K-8 data structure

**Expected Categories:**
- School Resources (Google Classroom, etc.)
- College Preparation (if present)
- Career Planning (if present)
- Academic Support

### Image Requirements

#### Existing Assets (Ready to Use)

✅ **Available:**
- `/public/graphics/photos/alumni.avif` (20KB) - Alumni page hero
- `/public/graphics/photos/careers.avif` (119KB) - Careers page hero
- `/public/graphics/photos/facts.svg` (10KB) - FACTS SIS page hero

#### Missing Assets (Need to Source)

❌ **Required:**
- K-8 Resources hero image
  - **Options:**
    1. Extract from k-8.html (check for image references)
    2. Use existing school photos from `/public/graphics/photos/`
    3. Request from stakeholder
  - **Fallback:** Use a generic classroom or students photo

- HS Resources hero image
  - **Options:**
    1. Extract from hs_resources.html (check for image references)
    2. Use existing high school photos
    3. Request from stakeholder
  - **Fallback:** Use a generic high school classroom photo

**Action:** Check k-8.html and hs_resources.html for embedded images or image references during content extraction.

#### Image Guidelines

**Hero Images:**
- Aspect ratio: 16:9 (using `aspect-video` class)
- Max display width: 896px (`max-w-4xl`)
- Format: AVIF preferred, JPG/PNG acceptable
- Optimization: Always use Next.js Image component with:
  - `fill` prop
  - `className="object-cover"` (or `object-contain` for SVG)
  - `priority` for above-fold images
  - `sizes` prop: `"(max-width: 768px) 100vw, (max-width: 1200px) 896px, 896px"`
- Alt text: Descriptive and specific to page content

**Icon Usage (Lucide React):**
- Consistent size:
  - `h-4 w-4` for inline icons (external links)
  - `h-6 w-6` for card icons
  - `h-8 w-8` for feature cards
- Color:
  - `text-cccs-purple-primary` for primary actions
  - `text-muted-foreground` for secondary elements
- Always import from `lucide-react`

---

## SEO & Metadata Requirements

### Metadata Template

```typescript
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Page Title] | Calvary Chapel Christian School",
  description: "[Compelling 150-160 character description with relevant keywords]",
  openGraph: {
    title: "[Page Title]",
    description: "[OG description - can differ slightly from meta description]",
    images: ["/graphics/photos/[hero-image].avif"],
  },
};
```

### Specific Metadata for Each Page

#### FACTS SIS
```typescript
export const metadata: Metadata = {
  title: "FACTS SIS | Calvary Chapel Christian School",
  description: "Access student information, grades, attendance, and family management through FACTS Student Information System at CCCS.",
  openGraph: {
    title: "FACTS SIS",
    description: "Student Information System for CCCS families - access grades, attendance, and more",
    images: ["/graphics/photos/facts.svg"],
  },
};
```

#### K-8 Resources
```typescript
export const metadata: Metadata = {
  title: "K-8 Resources | Calvary Chapel Christian School",
  description: "Educational resources, learning tools, and curriculum materials for K-8 students and parents at Calvary Chapel Christian School.",
  openGraph: {
    title: "K-8 Resources",
    description: "Supporting our K-8 learners with quality educational resources and tools",
    images: ["/graphics/photos/k8-hero.jpg"],
  },
};
```

#### HS Resources
```typescript
export const metadata: Metadata = {
  title: "High School Resources | Calvary Chapel Christian School",
  description: "High school resources including academic tools, college prep, and learning platforms for CCCS students preparing for their future.",
  openGraph: {
    title: "High School Resources",
    description: "Preparing for your future with quality educational resources and college prep tools",
    images: ["/graphics/photos/hs-hero.jpg"],
  },
};
```

#### Alumni
```typescript
export const metadata: Metadata = {
  title: "Alumni | Calvary Chapel Christian School",
  description: "Join the CCCS alumni community. Stay connected with fellow Warriors, share your story, and give back to your alma mater.",
  openGraph: {
    title: "Alumni",
    description: "Once a Warrior, Always a Warrior - Stay connected with CCCS",
    images: ["/graphics/photos/alumni.avif"],
  },
};
```

#### Careers
```typescript
export const metadata: Metadata = {
  title: "Careers | Calvary Chapel Christian School",
  description: "Join the CCCS team. Explore career opportunities in Christian education and make a lasting impact in students' lives in Tucson, Arizona.",
  openGraph: {
    title: "Careers",
    description: "Join our mission to provide Christ-centered education at CCCS",
    images: ["/graphics/photos/careers.avif"],
  },
};
```

### SEO Best Practices

**Title Format:**
- Pattern: `[Page Name] | Calvary Chapel Christian School`
- Keep under 60 characters
- Include primary keyword
- Maintain brand consistency

**Description Best Practices:**
- 150-160 characters optimal (Google truncates at ~160)
- Include relevant keywords naturally
- Compelling and action-oriented
- Accurately represents page content
- No keyword stuffing
- Include location (Tucson, Arizona) where relevant

**URL Structure:**
Clean, semantic URLs under `/resources/` route:
- `/resources/facts` (not `/resources/facts-sis`)
- `/resources/k8` (not `/resources/k-8-resources`)
- `/resources/hs` (not `/resources/high-school`)
- `/resources/alumni`
- `/resources/careers`

**Heading Hierarchy:**
- One H1 per page (page title)
- H2 for major sections
- H3 for subsections
- Logical hierarchy maintained

---

## Quality Checklist

### Before Submitting PR

#### Code Quality
- [ ] All TypeScript types defined (no `any`)
- [ ] Component follows exact patterns from admissions pages
- [ ] Uses existing UI components (Card, Button from Shadcn)
- [ ] Follows Tailwind CSS v4 conventions (@import syntax)
- [ ] Uses Lucide React icons exclusively
- [ ] No console errors or warnings in browser
- [ ] ESLint passes: `npm run lint`
- [ ] TypeScript compiles: `npm run build`

#### Content
- [ ] All placeholder text replaced with real content
- [ ] External links verified and working
- [ ] Image alt text descriptive and specific
- [ ] Content reviewed for grammar and spelling
- [ ] Stakeholder content integrated (if applicable)
- [ ] No Lorem Ipsum or TODO comments

#### Design
- [ ] Matches existing design system exactly
- [ ] Hero section follows established pattern (admissions pages)
- [ ] Consistent spacing (py-20 for sections)
- [ ] Responsive on all viewports (390px, 768px, 1920px)
- [ ] No layout breaks or horizontal overflow
- [ ] Images optimized and load quickly
- [ ] Typography matches (font-heading, text-[50px], etc.)
- [ ] Colors match design system (cccs-purple-light, etc.)
- [ ] Shadows match (shadow-lg, shadow-2xl)

#### Testing
- [ ] All test cases pass: `npm run test`
- [ ] Mobile responsive tests pass (390x844 viewport)
- [ ] External link tests pass (target="_blank", rel="noopener")
- [ ] Accessibility tests pass (basic - headings, alt text, contrast)
- [ ] Cross-browser tested (Chrome, Safari, Firefox)
- [ ] Tested on real mobile device (iOS and/or Android)

#### SEO
- [ ] Metadata complete and accurate
- [ ] Page title follows format: "[Page] | Calvary Chapel Christian School"
- [ ] Description 150-160 characters
- [ ] OpenGraph tags set correctly (title, description, images)
- [ ] Images have proper alt text
- [ ] Proper heading hierarchy (h1 → h2 → h3)

#### Performance
- [ ] Page loads in < 2 seconds (test with Network throttling)
- [ ] Images use Next.js Image component with proper props
- [ ] No unnecessary dependencies imported
- [ ] Lighthouse score > 90 for:
  - Performance
  - Accessibility
  - Best Practices
  - SEO

#### Navigation
- [ ] Page accessible from header Resources dropdown
- [ ] URL matches header href exactly
- [ ] Page renders without 404 errors
- [ ] Navigation back to home works

---

## Deployment & Verification

### Pre-Deployment Checklist

#### Local Testing
```bash
# Development mode
npm run dev
# Visit http://localhost:3000/resources/[page]

# Run tests
npm run test

# Lint code
npm run lint

# Build for production
npm run build

# Test production build
npm run start
```

#### Manual Testing
- [ ] Test all 5 pages in dev environment
- [ ] Verify all external links work and open in new tab
- [ ] Test on real mobile devices (iOS + Android)
- [ ] Test in multiple browsers (Chrome, Safari, Firefox)
- [ ] Test navigation from header dropdown
- [ ] Verify images load on all pages
- [ ] Check for console errors

#### Review Process
- [ ] Code review by team (if applicable)
- [ ] Content review by stakeholder (especially Alumni, Careers)
- [ ] Design review (matches existing patterns)
- [ ] Test review (all tests passing)

### Deployment Steps

For Cloudflare Workers deployment:

```bash
# Build for Cloudflare Pages
npm run pages:build

# Preview locally (optional)
npm run pages:dev

# Deploy to Cloudflare Workers
npm run pages:deploy
```

### Post-Deployment Verification

**Immediate (within 1 hour of deployment):**
- [ ] All 5 pages accessible at correct URLs:
  - https://[domain]/resources/facts
  - https://[domain]/resources/k8
  - https://[domain]/resources/hs
  - https://[domain]/resources/alumni
  - https://[domain]/resources/careers
- [ ] Header navigation links work correctly from all pages
- [ ] All external links work and open in new tab
- [ ] All images load correctly (no 404s)
- [ ] No console errors in production
- [ ] Mobile rendering correct on actual devices

**Within 24 hours:**
- [ ] Analytics tracking working (if configured)
- [ ] SEO metadata indexed by search engines (check Search Console)
- [ ] Mobile performance verified (Lighthouse on mobile)
- [ ] No broken links reported (use link checker tool)
- [ ] User feedback collected (if applicable)

**Within 1 week:**
- [ ] Monitor page views for each resource page
- [ ] Check for any error reports
- [ ] Verify external links still active
- [ ] Monitor page load performance

### Rollback Plan

If critical issues found post-deployment:

1. **Immediate Response:**
   - Document the issue
   - Assess severity (broken page vs minor styling)
   - Notify stakeholders

2. **For Critical Issues (page broken, major functionality down):**
   - Revert PR/commit immediately
   - Investigate issue locally
   - Fix and test thoroughly
   - Re-deploy when confirmed working

3. **For Minor Issues (styling, content typos):**
   - Create hotfix branch
   - Fix issue
   - Test fix
   - Deploy patch

4. **Communication:**
   - Update GitHub issue with status
   - Notify team of rollback/hotfix
   - Document lessons learned

---

## Success Metrics

### Completion Criteria

**Development Complete:**
- [ ] All 5 resource pages built and functional
- [ ] All pages follow established design patterns
- [ ] All external links verified working
- [ ] All images optimized and loading correctly

**Testing Complete:**
- [ ] All test files created (5 total)
- [ ] All tests passing (100% pass rate)
- [ ] Cross-browser testing complete
- [ ] Mobile responsive testing complete
- [ ] Performance benchmarks met (Lighthouse > 90)

**Content Complete:**
- [ ] All placeholder text replaced
- [ ] Stakeholder content integrated (Alumni, Careers)
- [ ] Content reviewed and approved
- [ ] External links verified and documented

**Deployment Complete:**
- [ ] Deployed to production
- [ ] Post-deployment verification passed
- [ ] No critical issues reported
- [ ] Header navigation working correctly

### Quality Metrics

**Technical Quality:**
- 0 TypeScript errors
- 0 ESLint errors/warnings
- 100% test pass rate
- Lighthouse Performance > 90
- Lighthouse Accessibility > 90
- Lighthouse SEO > 90

**User Experience:**
- Page load time < 2 seconds
- No layout shifts (CLS score)
- All interactive elements working
- Mobile-friendly (responsive design)
- No broken links

**Content Quality:**
- All content reviewed and approved
- No spelling/grammar errors
- Consistent tone and voice
- Accurate information
- Clear calls-to-action

### Post-Launch Monitoring (Optional)

If analytics are configured:

**Week 1:**
- Track page views for each resource page
- Monitor bounce rate
- Track external link click-through rates
- Monitor for 404 errors

**Month 1:**
- Analyze user engagement
- Collect user feedback (if mechanism exists)
- Monitor page performance (Core Web Vitals)
- Track SEO rankings for resource-related keywords

**Ongoing:**
- Quarterly link verification (ensure external links still work)
- Annual content review (update as needed)
- Performance monitoring (ensure fast load times)

---

## Total Effort Summary

### Detailed Time Breakdown

| Task | Estimated Hours | Complexity |
|------|----------------|------------|
| **FACTS SIS** | 4.5-5.5 | Simple |
| Development | 3-4 | |
| Testing | 1 | |
| Content gathering | 0.5 | |
| **K-8 Resources** | 8.5-9.5 | Medium |
| Content extraction | 2 | |
| Data structure | 1 | |
| Development | 3-4 | |
| Testing | 1.5 | |
| Link verification | 1 | |
| **HS Resources** | 7-8 | Medium |
| Content extraction | 1.5 | |
| Data structure | 0.5 | |
| Development | 3-4 | |
| Testing | 1.5 | |
| Link verification | 0.5 | |
| **Alumni** | 5-6 | Simple-Medium |
| Development | 3-4 | |
| Testing | 1 | |
| Content gathering | 1 | |
| **Careers** | 5-6 | Simple |
| Development | 3-4 | |
| Testing | 1 | |
| Content gathering | 1 | |
| **Testing & Polish** | 4-6 | - |
| Comprehensive testing | 2-3 | |
| Cross-browser testing | 1-2 | |
| Performance testing | 1 | |
| **TOTAL** | **35-41 hours** | |

### By Phase

| Phase | Tasks | Hours | Days (6h/day) |
|-------|-------|-------|---------------|
| Phase 1 | FACTS, Alumni, Careers | 14-17 | 2.5-3 |
| Phase 2 | K-8, HS Resources | 15.5-17.5 | 2.5-3 |
| Phase 3 | Testing & Polish | 4-6 | 1 |
| **TOTAL** | **All phases** | **33.5-40.5** | **6-7 days** |

### Realistic Timeline

**Single Developer (6 hours/day):**
- Week 1 (Days 1-3): Phase 1 - Simple pages
- Week 2 (Days 4-6): Phase 2 - Complex pages
- Week 2 (Day 7): Phase 3 - Testing & polish
- **Total: 7 working days, 2 calendar weeks**

**With Stakeholder Dependencies:**
- Add 1-3 days buffer for:
  - Alumni success stories input
  - Careers job listings input
  - FACTS portal URL confirmation
- **Total with buffer: 8-10 working days**

### Complexity Rating

| Page | Complexity | Reason |
|------|------------|--------|
| FACTS SIS | ⭐ Simple | Single external link, clear requirements |
| Alumni | ⭐⭐ Simple-Medium | Depends on stakeholder content availability |
| Careers | ⭐ Simple | Straightforward structure, fallback for no jobs |
| K-8 Resources | ⭐⭐⭐ Medium | Content extraction, link verification |
| HS Resources | ⭐⭐ Medium | Similar to K-8, can reuse patterns |

**Overall Project Complexity: Medium**

Reasons:
- Established design patterns to follow (reduces complexity)
- Legacy content extraction required (increases complexity)
- Multiple stakeholder dependencies (moderate complexity)
- Straightforward tech stack (Next.js 15, TypeScript, Tailwind)

---

## Notes & Assumptions

### Assumptions

1. **Parent Portal** is already configured as external link in header navigation (verified in code) - no page implementation needed
2. Legacy HTML files (k-8.html, hs_resources.html) contain usable, up-to-date content
3. External links in legacy HTML are mostly still active (will verify during extraction)
4. Stakeholder input will be available for:
   - Alumni success stories (optional, can launch without)
   - Careers job listings (can use "no openings" fallback)
   - FACTS portal URL (can use generic factsmgt.com)
5. Existing image assets (alumni.avif, careers.avif, facts.svg) are high quality and suitable for hero sections
6. Hero images for K-8 and HS can be extracted from HTML files or sourced from existing photos
7. Design patterns from admissions pages (apply, scholarships) are approved and should be replicated exactly
8. All pages should be mobile-first and responsive
9. All external links should open in new tab
10. Performance benchmarks: Lighthouse > 90 for all metrics

### Known Constraints

**Technical:**
- Must use Lucide React icons only (no other icon libraries)
- Must use Tailwind CSS v4 with @import syntax
- Must use Shadcn UI (New York style) components
- Must use Next.js 15 with App Router
- Deployment target: Cloudflare Workers

**Content:**
- Legacy HTML files are very large (265KB and 322KB) - will need manual extraction
- Some external links may be broken/outdated - will need verification
- Stakeholder content may not be immediately available

**Timeline:**
- If stakeholder input is delayed, can launch with fallback content
- Content extraction for K-8/HS is time-consuming but necessary

### Open Questions

#### For Stakeholders
1. **FACTS SIS:**
   - What is the exact CCCS-specific FACTS portal URL?
   - Who should families contact for FACTS support? (email/phone)

2. **K-8 & HS Resources:**
   - Are there preferred hero images for these pages?
   - Are all resources from legacy HTML still relevant?
   - Any new resources to add?

3. **Alumni:**
   - Who is the alumni coordinator? (name/email)
   - Are there specific success stories to feature?
   - Does an alumni social media group exist?
   - Is there an alumni newsletter?

4. **Careers:**
   - Are there any current job openings?
   - What is the application process? (email resume, online form, etc.)
   - Who is the HR contact? (name/email/phone)
   - What benefits can be shared publicly?

5. **All Pages:**
   - Should there be a "Back to Top" button for long pages?
   - Any specific calls-to-action to include?

#### Technical Questions
1. Should resource data for K-8/HS be in separate data files or inline in components?
2. Should we create a shared ResourceCard component or keep it inline?
3. Should we implement dynamic job listings (future enhancement) or static content for now?

### Future Enhancements (Post-MVP)

**Phase 2 Features (Future):**
- Alumni directory/database with search
- Job application form integration for Careers page
- Dynamic job listings from CMS or admin panel
- Newsletter signup integration for Alumni
- Resource bookmarking for K-8/HS pages
- Search functionality across all resource pages
- PDF downloads for resources
- Video tutorials for FACTS SIS
- Alumni spotlight/featured stories rotation
- Career testimonials from current staff
- Parent testimonials for resources

**Technical Improvements:**
- Implement CMS for easier content updates
- Add analytics tracking for resource usage
- Implement link checking automation
- Create admin panel for job postings
- Add email notification system for new jobs
- Implement alumni database

---

## References & Documentation

### Project Documentation
- **Main README:** `/Users/keithkowalski/projects/cccs/README.md`
- **Claude Instructions:** `/Users/keithkowalski/projects/cccs/CLAUDE.md`
- **This Plan:** `/Users/keithkowalski/projects/cccs/plans/gh_issue_13.md`

### Code Patterns to Follow
- **Apply Page:** `/Users/keithkowalski/projects/cccs/app/admissions/apply/page.tsx`
- **Scholarships Page:** `/Users/keithkowalski/projects/cccs/app/admissions/scholarships/page.tsx`
- **Header Navigation:** `/Users/keithkowalski/projects/cccs/components/layout/header.tsx`

### Test Patterns
- **Scholarships Test:** `/Users/keithkowalski/projects/cccs/tests/scholarships.spec.ts`
- **Homepage Test:** `/Users/keithkowalski/projects/cccs/tests/homepage.spec.ts`

### External Resources
- **Lucide Icons:** https://lucide.dev/icons/
- **Tailwind CSS v4:** https://tailwindcss.com/docs
- **Next.js 15:** https://nextjs.org/docs
- **Playwright:** https://playwright.dev/docs/intro
- **FACTS Management:** https://factsmgt.com/

### Content Sources
- **K-8 Resources:** `/Users/keithkowalski/projects/cccs/public/graphics/photos/k-8.html`
- **HS Resources:** `/Users/keithkowalski/projects/cccs/public/graphics/photos/hs_resources.html`
- **Hero Images:** `/Users/keithkowalski/projects/cccs/public/graphics/photos/`

---

## Implementation Checklist

Use this high-level checklist to track overall progress:

### Setup & Planning
- [ ] Review this implementation plan
- [ ] Gather stakeholder content for FACTS, Alumni, Careers
- [ ] Extract and organize content from k-8.html
- [ ] Extract and organize content from hs_resources.html
- [ ] Source/identify hero images for K-8 and HS
- [ ] Set up development branch

### Phase 1: Simple Pages
- [ ] Create FACTS SIS page
- [ ] Create FACTS SIS tests
- [ ] Create Alumni page
- [ ] Create Alumni tests
- [ ] Create Careers page
- [ ] Create Careers tests

### Phase 2: Complex Pages
- [ ] Create K-8 Resources page
- [ ] Create K-8 Resources tests
- [ ] Create HS Resources page
- [ ] Create HS Resources tests

### Phase 3: Testing & Quality
- [ ] Run all Playwright tests
- [ ] Cross-browser testing
- [ ] Mobile device testing
- [ ] Performance testing (Lighthouse)
- [ ] Link verification
- [ ] Content review
- [ ] Code review

### Deployment
- [ ] Final local build test
- [ ] Deploy to Cloudflare Workers
- [ ] Post-deployment verification
- [ ] Monitor for issues

### Documentation
- [ ] Update README if needed
- [ ] Document any new components
- [ ] Close GitHub Issue #13
- [ ] Create follow-up issues for future enhancements (if any)

---

## Summary

This implementation plan provides a complete, production-ready roadmap for building all 5 resource pages required by GitHub Issue #13.

### Key Deliverables

**5 New Pages:**
1. FACTS SIS - Student information system portal
2. K-8 Resources - Elementary/Junior High resources
3. HS Resources - High School resources
4. Alumni - Alumni community and engagement
5. Careers - Employment opportunities

**5 Test Files:**
- Comprehensive Playwright tests for each page
- Mobile responsiveness tests
- External link validation tests

**Total Effort:** 35-41 hours (6-7 working days with 6 hours/day)

### Success Criteria

- [ ] All 5 pages accessible and functional
- [ ] 100% test pass rate
- [ ] Lighthouse score > 90 across all metrics
- [ ] Mobile responsive on all devices
- [ ] All external links working
- [ ] Content approved by stakeholders
- [ ] Deployed to production successfully

### Implementation Approach

**Phase 1 (Days 1-3):** Build simple pages (FACTS, Alumni, Careers) to establish patterns and gain momentum

**Phase 2 (Days 4-6):** Tackle complex pages (K-8, HS Resources) with content extraction and organization

**Phase 3 (Day 7):** Comprehensive testing, polish, and deployment

### Risk Mitigation

**Known Risks:**
- Stakeholder content delays → Use fallback content, can update later
- Legacy HTML links broken → Verify all links, remove broken ones
- Missing hero images → Use existing photos or create placeholders

**Mitigation Strategy:**
- Start with simple pages to establish patterns
- Build fallback content for stakeholder-dependent pages
- Verify links early in extraction process
- Use existing photos as fallbacks for missing images

### Next Steps

1. **Review and approve this plan** with team/stakeholders
2. **Gather initial content** from stakeholders (FACTS URL, Alumni coordinator, HR contact)
3. **Begin Phase 1** with FACTS SIS page (simplest, establishes pattern)
4. **Extract content** from k-8.html and hs_resources.html in parallel
5. **Implement pages** following the phased approach
6. **Test thoroughly** before deployment
7. **Deploy and verify** post-deployment

---

**Ready to implement!** This plan is complete and provides all necessary details for successful implementation of GitHub Issue #13.
