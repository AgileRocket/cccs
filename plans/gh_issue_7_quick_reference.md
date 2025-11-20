# GitHub Issue #7: Quick Reference Guide

## TL;DR

**Problem:** Three school pages with 85% duplicated code, need to add photo tickers

**Solution:**
- Extract shared components (75% code reduction)
- Build CSS-only photo ticker (60fps, Cloudflare-friendly)
- Data-driven architecture (centralized content management)

**Effort:** 56 hours over 3-4 weeks

**Key Benefit:** Single component update affects all school pages

---

## Photo Ticker: Technical Implementation

### Core Component Structure

```tsx
// components/ui/photo-ticker-row.tsx
export function PhotoTickerRow({
  images,
  direction = 'left',
  speed = 50, // pixels per second
  height = 300
}: PhotoTickerRowProps) {
  // Duplicate array for seamless loop
  const duplicatedImages = [...images, ...images];

  // Calculate animation duration
  const totalWidth = images.length * 400; // Assuming 400px per image
  const duration = totalWidth / speed;

  return (
    <div className="overflow-hidden" style={{ height }}>
      <div
        className={cn(
          "flex gap-4 w-fit",
          direction === 'left' ? "animate-scroll-left" : "animate-scroll-right"
        )}
        style={{
          animationDuration: `${duration}s`,
          willChange: 'transform'
        }}
      >
        {duplicatedImages.map((image, index) => (
          <div key={index} className="flex-shrink-0">
            <Image
              src={image}
              alt=""
              width={400}
              height={height}
              className="rounded-lg object-cover"
              loading={index < 5 ? 'eager' : 'lazy'}
              quality={80}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
```

### CSS Animations (Add to globals.css)

```css
@keyframes scroll-left {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes scroll-right {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}

.animate-scroll-left {
  animation: scroll-left linear infinite;
}

.animate-scroll-right {
  animation: scroll-right linear infinite;
}

/* Pause on hover for better UX */
.animate-scroll-left:hover,
.animate-scroll-right:hover {
  animation-play-state: paused;
}

/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  .animate-scroll-left,
  .animate-scroll-right {
    animation-play-state: paused;
  }
}
```

### Usage Example

```tsx
// app/schools/elementary/page.tsx
import { PhotoTickerSection } from '@/components/schools/photo-ticker-section';
import { schoolPhotos } from '@/lib/school-photo-config';

export default function ElementaryPage() {
  return (
    <>
      {/* ... other sections ... */}

      <PhotoTickerSection
        photos={schoolPhotos.elementary}
      />

      {/* ... rest of page ... */}
    </>
  );
}
```

---

## Data Configuration

### School Data Structure

```typescript
// lib/school-data.ts
import { Heart, BookOpen, Users, Sparkles } from 'lucide-react';

export interface SchoolConfig {
  slug: 'elementary' | 'jr-high' | 'high-school';
  name: string;
  tagline: string;
  grades: string;
  ageRange: string;
  video: {
    src: string;
    poster: string;
  };
  overview: {
    heading: string;
    description: string;
  };
  features: Array<{
    icon: typeof Heart; // Lucide icon component
    title: string;
    description: string;
  }>;
  curriculum: {
    heading: string;
    sections: Array<{
      title: string;
      items: string[];
    }>;
  };
  cta: {
    heading: string;
    description: string;
  };
}

export const schoolData: Record<string, SchoolConfig> = {
  elementary: {
    slug: 'elementary',
    name: 'Elementary School',
    tagline: 'Building Foundations of Faith and Learning',
    grades: 'Grades K-5',
    ageRange: 'Ages 5-11',
    video: {
      src: '/videos/elementary_compressed.mp4',
      poster: '/videos/elementary-poster.jpeg'
    },
    overview: {
      heading: 'Where Learning Comes Alive',
      description: 'Our elementary program creates a nurturing environment...'
    },
    features: [
      {
        icon: Heart,
        title: 'Nurturing Environment',
        description: 'Small class sizes ensure every child receives...'
      },
      {
        icon: BookOpen,
        title: 'Strong Academics',
        description: 'Rigorous curriculum in reading, math, science...'
      },
      {
        icon: Users,
        title: 'Faith Formation',
        description: 'Daily Bible instruction, chapel services...'
      },
      {
        icon: Sparkles,
        title: 'Creative Learning',
        description: 'Art, music, physical education...'
      }
    ],
    curriculum: {
      heading: 'Curriculum Highlights',
      sections: [
        {
          title: 'Core Subjects',
          items: [
            'Language Arts & Reading',
            'Mathematics',
            'Science & Discovery',
            'Social Studies',
            'Bible & Character Education'
          ]
        },
        {
          title: 'Enrichment',
          items: [
            'Music & Worship',
            'Art & Creativity',
            'Physical Education',
            'Technology & STEM',
            'Library & Research Skills'
          ]
        },
        {
          title: 'Spiritual Growth',
          items: [
            'Daily Bible Instruction',
            'Weekly Chapel Services',
            'Scripture Memory',
            'Prayer & Devotions',
            'Service & Missions Focus'
          ]
        }
      ]
    },
    cta: {
      heading: 'Give Your Child a Strong Start',
      description: 'Discover how our elementary program can nurture your child\'s faith, character, and love for learning.'
    }
  },

  'jr-high': {
    // Similar structure for jr-high...
  },

  'high-school': {
    // Similar structure for high school...
  }
};
```

### Photo Configuration

```typescript
// lib/school-photo-config.ts
export interface SchoolPhotos {
  ticker1: string[]; // Scroll right
  ticker2: string[]; // Scroll left
  ticker3?: string[]; // Optional third row
}

export const schoolPhotos: Record<string, SchoolPhotos> = {
  elementary: {
    ticker1: [
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-001.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-002.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-003.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-004.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-005.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-006.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-007.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-008.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-009.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-010.jpg'
    ],
    ticker2: [
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-020.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-021.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-022.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-023.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-024.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-025.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-026.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-027.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-028.jpg',
      '/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-029.jpg'
    ]
  },

  'jr-high': {
    ticker1: [
      '/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-036.jpg',
      '/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-037.jpg',
      // ... more photos
    ],
    ticker2: [
      '/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-050.jpg',
      // ... more photos
    ]
  },

  'high-school': {
    ticker1: [
      '/Schools/High School/Calvary Photos Mar 2023.jpg',
      '/Schools/High School/Calvary Photos Mar 2023 (1).jpg',
      // ... more photos
    ],
    ticker2: [
      '/Schools/High School/Calvary Photos Mar 2023 (7).jpg',
      // ... more photos
    ]
  }
};
```

---

## Component Checklist

### New Components to Create

- [ ] `/components/ui/photo-ticker-row.tsx` - Single scrolling row
- [ ] `/components/ui/photo-ticker-container.tsx` - Multi-row wrapper
- [ ] `/components/schools/school-hero.tsx` - Video hero section
- [ ] `/components/schools/school-overview.tsx` - Intro text section
- [ ] `/components/schools/feature-grid.tsx` - 4-card feature display
- [ ] `/components/schools/curriculum-grid.tsx` - 3-column curriculum
- [ ] `/components/schools/school-cta.tsx` - Bottom CTA
- [ ] `/components/schools/photo-ticker-section.tsx` - Complete ticker section

### Data Files to Create

- [ ] `/lib/school-data.ts` - School configuration
- [ ] `/lib/school-photo-config.ts` - Photo paths by school

### Pages to Refactor

- [ ] `/app/schools/elementary/page.tsx` - Reduce to ~50 lines
- [ ] `/app/schools/jr-high/page.tsx` - Reduce to ~50 lines
- [ ] `/app/schools/high-school/page.tsx` - Reduce to ~60 lines

### Tests to Write

- [ ] `/tests/photo-ticker.spec.ts` - Ticker animation tests
- [ ] `/tests/school-pages-refactored.spec.ts` - Updated school page tests
- [ ] Visual regression tests for all three schools

---

## Implementation Priority Order

### Phase 1: Foundation (Week 1)

1. Create `PhotoTickerRow` component
2. Create `PhotoTickerContainer` component
3. Add CSS animations to `globals.css`
4. Test ticker in isolation (create test page: `/app/test-ticker/page.tsx`)
5. Create `school-photo-config.ts` with photo paths

### Phase 2: Data Layer (Week 1-2)

1. Create `school-data.ts` with TypeScript interfaces
2. Migrate elementary data first
3. Validate data structure
4. Add type safety checks

### Phase 3: Component Extraction (Week 2)

1. Create `SchoolHero` component
2. Create `FeatureGrid` component
3. Create `CurriculumGrid` component
4. Create `SchoolCTA` component
5. Create `PhotoTickerSection` component

### Phase 4: Page Refactoring (Week 2-3)

1. Refactor Elementary page (pilot)
   - Replace inline hero with `SchoolHero`
   - Replace feature cards with `FeatureGrid`
   - Add `PhotoTickerSection`
   - Test thoroughly
2. Apply to Jr-High page
3. Apply to High School page

### Phase 5: Polish (Week 3-4)

1. Image optimization (WebP conversion)
2. Animation timing refinement
3. Accessibility audit
4. Performance testing
5. Cross-browser testing

---

## Performance Checklist

### Image Optimization

- [ ] All images use Next.js `<Image>` component
- [ ] Images have proper `width` and `height` attributes
- [ ] Images have appropriate `sizes` attribute
- [ ] Above-fold images use `loading="eager"`
- [ ] Below-fold images use `loading="lazy"`
- [ ] Images use `quality={80}` (good balance)

### Animation Performance

- [ ] Use `transform` instead of `left/right/margin`
- [ ] Apply `will-change: transform` to animating elements
- [ ] Use `animation-play-state: paused` on hover
- [ ] Implement `prefers-reduced-motion` support
- [ ] Limit to 3 concurrent animations max
- [ ] Test on low-end devices (Chrome DevTools throttling)

### Bundle Size

- [ ] Photo ticker adds < 10KB JavaScript
- [ ] CSS animations add < 3KB
- [ ] No third-party animation libraries
- [ ] Monitor with `next/bundle-analyzer`

---

## Testing Commands

```bash
# Run all tests
npm run test

# Run specific test file
npx playwright test tests/school-pages.spec.ts

# Run tests in UI mode (debugging)
npm run test:ui

# Run tests for specific browser
npx playwright test --project=chromium

# Run visual regression tests
npx playwright test --update-snapshots  # Update baselines
npx playwright test                      # Compare against baselines

# Performance testing
npx playwright test tests/performance.spec.ts

# Accessibility testing
npx playwright test tests/accessibility.spec.ts
```

---

## Common Issues & Solutions

### Issue 1: Animation Not Smooth

**Symptoms:** Choppy scrolling, low FPS

**Solutions:**
- Ensure `will-change: transform` is applied
- Use `transform: translateX()` not `margin-left`
- Check for too many images (limit to 15 per row)
- Reduce image sizes (400px width max)
- Test GPU acceleration: Chrome DevTools > Rendering > FPS meter

### Issue 2: Images Not Loading

**Symptoms:** Broken image placeholders

**Solutions:**
- Verify photo paths in `school-photo-config.ts`
- Check images exist in `/public/Schools/`
- Ensure paths start with `/Schools/` not `./Schools/`
- Check Next.js Image optimization is enabled

### Issue 3: Cloudflare Workers Build Fails

**Symptoms:** Build errors during `npm run pages:build`

**Solutions:**
- Remove any Node.js API usage (`fs`, `path`, etc.)
- Use only edge-compatible APIs
- Ensure all images are in `/public/` directory
- Check for dynamic imports that need static analysis

### Issue 4: Layout Shift (CLS)

**Symptoms:** Content jumps during load

**Solutions:**
- Always provide `width` and `height` to `<Image>`
- Use `aspect-ratio` CSS for containers
- Avoid dynamically changing heights
- Preload critical images

---

## Quick Copy-Paste Code Snippets

### Responsive Photo Ticker Section

```tsx
// components/schools/photo-ticker-section.tsx
import { PhotoTickerRow } from '@/components/ui/photo-ticker-row';
import { SchoolPhotos } from '@/lib/school-photo-config';

interface PhotoTickerSectionProps {
  photos: SchoolPhotos;
}

export function PhotoTickerSection({ photos }: PhotoTickerSectionProps) {
  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="space-y-6">
        {photos.ticker1 && (
          <PhotoTickerRow
            images={photos.ticker1}
            direction="right"
            speed={50}
            height={300}
          />
        )}

        {photos.ticker2 && (
          <PhotoTickerRow
            images={photos.ticker2}
            direction="left"
            speed={60}
            height={300}
          />
        )}

        {photos.ticker3 && (
          <PhotoTickerRow
            images={photos.ticker3}
            direction="right"
            speed={55}
            height={300}
          />
        )}
      </div>
    </section>
  );
}
```

### Refactored Page Template

```tsx
// app/schools/elementary/page.tsx
import { Metadata } from 'next';
import { schoolData } from '@/lib/school-data';
import { schoolPhotos } from '@/lib/school-photo-config';
import { SchoolHero } from '@/components/schools/school-hero';
import { SchoolOverview } from '@/components/schools/school-overview';
import { PhotoTickerSection } from '@/components/schools/photo-ticker-section';
import { FeatureGrid } from '@/components/schools/feature-grid';
import { CurriculumGrid } from '@/components/schools/curriculum-grid';
import { SchoolCTA } from '@/components/schools/school-cta';

export const metadata: Metadata = {
  title: 'Elementary School',
  description: 'Building foundations of faith and learning at CCCS Elementary School.'
};

export default function ElementaryPage() {
  const school = schoolData.elementary;
  const photos = schoolPhotos.elementary;

  return (
    <>
      <SchoolHero school={school} />
      <SchoolOverview school={school} />
      <PhotoTickerSection photos={photos} />
      <FeatureGrid
        features={school.features}
        title="Elementary Distinctives"
        subtitle="What makes our elementary program special"
      />
      <CurriculumGrid curriculum={school.curriculum} />
      <SchoolCTA school={school} />
    </>
  );
}
```

### Playwright Test Example

```typescript
// tests/photo-ticker.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Photo Ticker', () => {
  test('should animate smoothly', async ({ page }) => {
    await page.goto('/schools/elementary');

    const ticker = page.locator('[data-testid="photo-ticker-row"]').first();

    // Get initial transform
    const transform1 = await ticker.evaluate(
      el => getComputedStyle(el).transform
    );

    // Wait for animation to progress
    await page.waitForTimeout(500);

    // Get new transform
    const transform2 = await ticker.evaluate(
      el => getComputedStyle(el).transform
    );

    // Transform should have changed
    expect(transform1).not.toBe(transform2);
  });

  test('should respect reduced motion', async ({ page }) => {
    // Emulate reduced motion preference
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/schools/elementary');

    const ticker = page.locator('[data-testid="photo-ticker-row"]').first();

    // Animation should be paused
    const animationState = await ticker.evaluate(
      el => getComputedStyle(el).animationPlayState
    );

    expect(animationState).toBe('paused');
  });
});
```

---

## Decision Reference Table

| Question | Recommendation | Rationale |
|----------|----------------|-----------|
| Animation library? | CSS-only | Hardware-accelerated, Cloudflare-friendly, minimal JS |
| Photo format? | WebP with JPEG fallback | 60-80% size reduction, Next.js handles automatically |
| Photo size? | 400px width, lazy load | Good quality, reasonable bandwidth, responsive |
| Component structure? | Data-driven with shared components | DRY principle, single source of truth, easy updates |
| Data location? | Centralized config files | Type-safe, easy to migrate to CMS later |
| Number of ticker rows? | 2-3 rows | Visual interest without overwhelming, good performance |
| Animation speed? | 50-60 px/sec | Readable, not too slow/fast |
| Testing strategy? | Playwright E2E + visual regression | Catches rendering and animation issues |

---

## File Checklist Before PR

- [ ] All TypeScript files have proper type definitions
- [ ] No `any` types used
- [ ] All components have proper prop interfaces
- [ ] CSS animations added to `globals.css`
- [ ] All images use Next.js `<Image>` component
- [ ] Accessibility attributes added (ARIA labels, alt text)
- [ ] Reduced motion support implemented
- [ ] All Playwright tests passing
- [ ] No console errors in browser
- [ ] ESLint passing (`npm run lint`)
- [ ] Build succeeds (`npm run pages:build`)
- [ ] Performance metrics meet targets (FCP < 1.2s, LCP < 2.0s)

---

## Git Commit Strategy

```bash
# Phase 1: Foundation
git commit -m "feat: add PhotoTickerRow component with CSS animations"
git commit -m "feat: add PhotoTickerContainer component"
git commit -m "chore: add school photo configuration data"

# Phase 2: Data Layer
git commit -m "feat: create centralized school data configuration"
git commit -m "feat: add TypeScript interfaces for school data"

# Phase 3: Component Extraction
git commit -m "feat: extract SchoolHero component from school pages"
git commit -m "feat: extract FeatureGrid component from school pages"
git commit -m "feat: extract CurriculumGrid component from school pages"

# Phase 4: Page Refactoring
git commit -m "refactor: migrate elementary page to data-driven architecture"
git commit -m "refactor: migrate jr-high page to data-driven architecture"
git commit -m "refactor: migrate high-school page to data-driven architecture"

# Phase 5: Testing & Polish
git commit -m "test: add Playwright tests for photo ticker"
git commit -m "perf: optimize images and animation performance"
git commit -m "a11y: add accessibility improvements to photo ticker"
```

---

## Emergency Rollback

If issues arise in production:

```bash
# Option 1: Revert last commit
git revert HEAD
git push origin main

# Option 2: Restore specific page
git checkout HEAD~1 -- app/schools/elementary/page.tsx
git commit -m "rollback: restore original elementary page"
git push origin main

# Option 3: Full rollback to before refactor
git log  # Find commit hash before refactor
git revert <commit-hash>
git push origin main
```

Keep backup files during migration:
```bash
cp app/schools/elementary/page.tsx app/schools/elementary/page.tsx.backup
```

---

## Success Metrics

Track these metrics before and after:

| Metric | Current | Target | Measurement |
|--------|---------|--------|-------------|
| Code duplication | 85% | < 10% | SonarQube or manual inspection |
| Lines of code (school pages) | 793 | ~200 | `wc -l` command |
| First Contentful Paint | ~1.5s | < 1.2s | Lighthouse or WebPageTest |
| Largest Contentful Paint | ~2.5s | < 2.0s | Lighthouse or WebPageTest |
| Bundle size (page) | ~80KB | < 100KB | `next/bundle-analyzer` |
| Accessibility score | ? | 100/100 | Lighthouse accessibility audit |

Run Lighthouse audit:
```bash
npm run build
npm run start
# Open Chrome DevTools > Lighthouse > Run audit
```
