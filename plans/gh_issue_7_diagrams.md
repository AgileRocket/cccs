# GitHub Issue #7: Architecture Diagrams

## Component Hierarchy Diagram

```
┌─────────────────────────────────────────────────────────────┐
│ app/schools/elementary/page.tsx (Data Orchestration)        │
│                                                               │
│ export default function ElementaryPage() {                   │
│   const school = schoolData.elementary;                      │
│   return (                                                    │
│     <>                                                        │
│       <SchoolHero school={school} />                         │
│       <PhotoTickerSection photos={school.photos} />          │
│       <FeatureGrid features={school.features} />             │
│       <CurriculumGrid curriculum={school.curriculum} />      │
│       <SchoolCTA school={school} />                          │
│     </>                                                       │
│   );                                                          │
│ }                                                             │
└────────────────────┬──────────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
        ▼                         ▼
┌───────────────┐         ┌──────────────────┐
│ School        │         │ Photo Ticker     │
│ Components    │         │ System           │
├───────────────┤         ├──────────────────┤
│ • SchoolHero  │         │ PhotoTicker      │
│ • Overview    │         │ Section          │
│ • FeatureGrid │         │      │           │
│ • Curriculum  │         │      └──>        │
│ • CTA         │         │  PhotoTicker     │
└───────────────┘         │  Container       │
                          │      │           │
                          │      └──>        │
                          │  PhotoTicker     │
                          │  Row (x3)        │
                          │      │           │
                          │      └──>        │
                          │  Next.js         │
                          │  Image (x10)     │
                          └──────────────────┘
```

## Data Flow Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                      Data Layer                               │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  lib/school-data.ts                                          │
│  ┌────────────────────────────────────────────────────┐     │
│  │ export const schoolData = {                        │     │
│  │   elementary: SchoolConfig,                        │     │
│  │   'jr-high': SchoolConfig,                         │     │
│  │   'high-school': SchoolConfig                      │     │
│  │ }                                                   │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  lib/school-photo-config.ts                                  │
│  ┌────────────────────────────────────────────────────┐     │
│  │ export const schoolPhotos = {                      │     │
│  │   elementary: {                                    │     │
│  │     ticker1: ['/Schools/Elementary/...'],          │     │
│  │     ticker2: ['/Schools/Elementary/...']           │     │
│  │   }                                                 │     │
│  │ }                                                   │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
└───────────────────────┬───────────────────────────────────────┘
                        │
                        │ Import
                        ▼
┌──────────────────────────────────────────────────────────────┐
│                  Presentation Layer                           │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  app/schools/elementary/page.tsx                             │
│  ┌────────────────────────────────────────────────────┐     │
│  │ import { schoolData } from '@/lib/school-data'     │     │
│  │                                                     │     │
│  │ function ElementaryPage() {                        │     │
│  │   const school = schoolData.elementary;            │     │
│  │   // ... render components with school data        │     │
│  │ }                                                   │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
└───────────────────────┬───────────────────────────────────────┘
                        │
                        │ Props
                        ▼
┌──────────────────────────────────────────────────────────────┐
│                  Component Layer                              │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  components/schools/photo-ticker-section.tsx                 │
│  components/schools/feature-grid.tsx                         │
│  components/schools/school-hero.tsx                          │
│                                                               │
└───────────────────────┬───────────────────────────────────────┘
                        │
                        │ Props
                        ▼
┌──────────────────────────────────────────────────────────────┐
│                   UI Primitives Layer                         │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  components/ui/photo-ticker-row.tsx                          │
│  components/ui/photo-ticker-container.tsx                    │
│  components/ui/section-heading.tsx                           │
│  components/ui/cta-button.tsx                                │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

## Photo Ticker Animation Flow

```
┌────────────────────────────────────────────────────────────────┐
│                    PhotoTickerSection                          │
│                                                                 │
│  Receives: photos = {                                          │
│    ticker1: ['photo1.jpg', 'photo2.jpg', ...],                │
│    ticker2: ['photo10.jpg', 'photo11.jpg', ...],              │
│    ticker3?: ['photo20.jpg', ...]                             │
│  }                                                              │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       │ Maps to PhotoTickerContainer
                       ▼
┌────────────────────────────────────────────────────────────────┐
│                  PhotoTickerContainer                          │
│                                                                 │
│  Renders multiple rows:                                        │
│  ┌──────────────────────────────────────────────────────┐     │
│  │ <PhotoTickerRow                                      │     │
│  │   images={photos.ticker1}                            │     │
│  │   direction="right"                                  │     │
│  │   speed={50}                                         │     │
│  │ />                                                    │     │
│  │                                                       │     │
│  │ <PhotoTickerRow                                      │     │
│  │   images={photos.ticker2}                            │     │
│  │   direction="left"                                   │     │
│  │   speed={60}                                         │     │
│  │ />                                                    │     │
│  │                                                       │     │
│  │ {photos.ticker3 && (                                 │     │
│  │   <PhotoTickerRow                                    │     │
│  │     images={photos.ticker3}                          │     │
│  │     direction="right"                                │     │
│  │     speed={55}                                       │     │
│  │   />                                                  │     │
│  │ )}                                                    │     │
│  └──────────────────────────────────────────────────────┘     │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       │ Each row independently
                       ▼
┌────────────────────────────────────────────────────────────────┐
│                    PhotoTickerRow                              │
│                                                                 │
│  Algorithm:                                                     │
│  1. Duplicate images array: [...images, ...images]            │
│  2. Calculate animation duration based on speed                │
│  3. Apply CSS animation                                        │
│                                                                 │
│  ┌──────────────────────────────────────────────────────┐     │
│  │ <div className="ticker-wrapper">                     │     │
│  │   <div                                                │     │
│  │     className={cn(                                   │     │
│  │       "ticker-content",                              │     │
│  │       direction === 'left' ? 'scroll-left' :         │     │
│  │                              'scroll-right'           │     │
│  │     )}                                                │     │
│  │     style={{                                         │     │
│  │       animationDuration: `${duration}s`              │     │
│  │     }}                                                │     │
│  │   >                                                   │     │
│  │     {duplicatedImages.map((img, i) => (              │     │
│  │       <Image src={img} ... />                        │     │
│  │     ))}                                               │     │
│  │   </div>                                              │     │
│  │ </div>                                                │     │
│  └──────────────────────────────────────────────────────┘     │
│                                                                 │
│  CSS:                                                           │
│  @keyframes scroll-left {                                      │
│    from { transform: translateX(0); }                         │
│    to { transform: translateX(-50%); }                        │
│  }                                                              │
│                                                                 │
│  @keyframes scroll-right {                                     │
│    from { transform: translateX(-50%); }                      │
│    to { transform: translateX(0); }                           │
│  }                                                              │
└────────────────────────────────────────────────────────────────┘
```

## Current vs Proposed File Structure

### BEFORE (Current Architecture)

```
app/schools/
├── elementary/
│   └── page.tsx ────────────────────> 219 lines
│       ├── Hero (inline)                 85% duplicated
│       ├── Overview (inline)             across all 3
│       ├── Features (inline)             school pages
│       ├── Curriculum (inline)
│       └── CTA (inline)
│
├── jr-high/
│   └── page.tsx ────────────────────> 250 lines
│       ├── Hero (inline)
│       ├── Overview (inline)
│       ├── Features (inline)
│       ├── Curriculum (inline)
│       ├── Student Life (inline)
│       └── CTA (inline)
│
└── high-school/
    └── page.tsx ────────────────────> 324 lines
        ├── Hero (inline)
        ├── Overview (inline)
        ├── Features (inline)
        ├── Curriculum (inline)
        ├── Partnerships (inline)
        ├── Student Life (inline)
        └── CTA (inline)

Total Lines: 793
Duplication: ~85%
Maintainability: Poor
Scalability: Low
```

### AFTER (Proposed Architecture)

```
lib/
├── school-data.ts ──────────────────> 300 lines (all school data)
│   ├── SchoolConfig interface
│   ├── elementary data
│   ├── jr-high data
│   └── high-school data
│
└── school-photo-config.ts ──────────> 100 lines (photo paths)
    ├── elementary photos
    ├── jr-high photos
    └── high-school photos

components/schools/
├── school-hero.tsx ─────────────────> 50 lines
├── school-overview.tsx ─────────────> 40 lines
├── feature-grid.tsx ────────────────> 80 lines
├── curriculum-grid.tsx ─────────────> 60 lines
├── school-cta.tsx ──────────────────> 50 lines
└── photo-ticker-section.tsx ────────> 40 lines

components/ui/
├── photo-ticker-container.tsx ──────> 50 lines
└── photo-ticker-row.tsx ────────────> 100 lines

app/schools/
├── elementary/
│   └── page.tsx ────────────────────> 50 lines (data + composition)
├── jr-high/
│   └── page.tsx ────────────────────> 50 lines (data + composition)
└── high-school/
    └── page.tsx ────────────────────> 60 lines (data + composition)

Total Lines: 1,030 (vs 793 before)
But... duplicated code: <10% (vs 85% before)
New features added: Photo tickers, partnerships section
Maintainability: Excellent
Scalability: High
Change impact: Single component update affects all schools
```

## Rendering Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│              Browser Request: /schools/elementary            │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│               Next.js Server (RSC Mode)                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Load app/schools/elementary/page.tsx                    │
│  2. Import schoolData.elementary                             │
│  3. Render components to HTML                                │
│  4. Serialize photo paths                                    │
│  5. Generate static CSS for animations                       │
│                                                               │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                 Cloudflare Workers Edge                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Serve HTML from edge cache (if cached)                  │
│  2. Serve optimized images from Cloudflare CDN              │
│  3. CSS animations run on client GPU                         │
│  4. No JavaScript execution needed for ticker               │
│                                                               │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Client Browser                             │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Parse HTML                                               │
│  2. Load CSS (contains @keyframes animations)               │
│  3. Lazy load images (Intersection Observer)                │
│  4. GPU-accelerated transform animations                    │
│  5. No JS required for core functionality                   │
│                                                               │
│  Timeline:                                                   │
│  ───────────────────────────────────────────>               │
│  0ms     HTML parsed                                         │
│  100ms   First paint                                         │
│  200ms   CSS loaded                                          │
│  300ms   First images loaded (eager)                         │
│  500ms   Animations start                                    │
│  1000ms  All above-fold content loaded                       │
│  2000ms  Below-fold images lazy loaded                       │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## State Management (Minimal)

```
┌─────────────────────────────────────────────────────────────┐
│                  No Complex State Management                 │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  All data is static and compile-time:                        │
│                                                               │
│  ┌─────────────────────────────────────────────────┐        │
│  │ // No useState, useEffect, or client state      │        │
│  │ // Everything is server-rendered                │        │
│  │                                                  │        │
│  │ export default function ElementaryPage() {      │        │
│  │   const school = schoolData.elementary; // ←─── │        │
│  │                                         static   │        │
│  │   return <SchoolHero school={school} />; // ←── │        │
│  │ }                                       server   │        │
│  │                                         rendered │        │
│  └─────────────────────────────────────────────────┘        │
│                                                               │
│  Benefits:                                                    │
│  • No hydration mismatch issues                              │
│  • Faster initial render                                     │
│  • Better SEO (content in HTML)                              │
│  • Simpler debugging                                         │
│  • Cloudflare Workers friendly                               │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Image Optimization Pipeline

```
┌─────────────────────────────────────────────────────────────┐
│               Source Images (JPEG, 1-3MB each)               │
│                  /public/Schools/Elementary/                 │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                Next.js Image Component                       │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  <Image                                                       │
│    src="/Schools/Elementary/calvary-001.jpg"                │
│    width={800}                                               │
│    height={600}                                              │
│    sizes="(max-width: 768px) 90vw, 400px"                   │
│    loading="lazy"                                            │
│    quality={80}                                              │
│  />                                                           │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│             Next.js Image Optimization API                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Automatic optimizations:                                    │
│  1. Convert to WebP (60-80% smaller)                        │
│  2. Resize to requested width                                │
│  3. Apply quality compression                                │
│  4. Generate srcset for responsive                           │
│  5. Add JPEG fallback for older browsers                    │
│                                                               │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Cloudflare CDN Cache                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Optimized images cached at edge:                            │
│                                                               │
│  Original:  calvary-001.jpg (2.5MB, JPEG)                   │
│  Optimized: calvary-001.webp (400KB, WebP, 800px)           │
│  Fallback:  calvary-001.jpg (600KB, JPEG, 800px)            │
│                                                               │
│  Cache Headers:                                               │
│  Cache-Control: public, max-age=31536000, immutable         │
│                                                               │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Client Browser                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Receives optimized image:                                   │
│  • WebP on Chrome/Firefox/Edge                               │
│  • JPEG on Safari < 14                                       │
│  • Correct size for viewport                                 │
│  • Lazy loaded if below fold                                 │
│                                                               │
│  Result: 80% bandwidth savings vs original                   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Performance Budget Breakdown

```
┌─────────────────────────────────────────────────────────────┐
│              Page Load Performance Budget                    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  HTML (initial)                     ████░░░░░░ 15KB          │
│  CSS (global + page)                ████████░░ 35KB          │
│  JavaScript (Next.js + components)  ██████████ 45KB          │
│  Photo Ticker JS                    ██░░░░░░░░  5KB          │
│  Images (above fold, eager)         ████████░░ 200KB         │
│  Images (below fold, lazy)          ████████████ 800KB       │
│                                                               │
│  Total Above Fold: ~300KB                                    │
│  Total Page Load: ~1.1MB                                     │
│                                                               │
│  Target Metrics:                                             │
│  First Contentful Paint:  < 1.2s  ✓                         │
│  Largest Contentful Paint: < 2.0s  ✓                        │
│  Time to Interactive:     < 2.5s  ✓                         │
│  Cumulative Layout Shift: < 0.1   ✓                         │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Accessibility Flow

```
┌─────────────────────────────────────────────────────────────┐
│               Accessibility Considerations                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Semantic HTML                                            │
│     <section role="region" aria-label="Photo gallery">       │
│                                                               │
│  2. Keyboard Navigation                                      │
│     ↹ Tab through images → Focus visible rings              │
│                                                               │
│  3. Screen Reader Support                                    │
│     <Image alt="Students in classroom" />                   │
│     aria-label="Elementary school photo gallery"            │
│                                                               │
│  4. Reduced Motion                                           │
│     @media (prefers-reduced-motion: reduce) {               │
│       .ticker-content {                                      │
│         animation-play-state: paused;                       │
│       }                                                       │
│     }                                                         │
│                                                               │
│  5. Color Contrast                                           │
│     All text meets WCAG 2.1 AA (4.5:1 ratio)                │
│                                                               │
│  6. Touch Targets (Mobile)                                   │
│     Images: 44x44px minimum touch area                      │
│     CTAs: 48x48px buttons                                    │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Error Handling & Fallbacks

```
┌─────────────────────────────────────────────────────────────┐
│                   Error Scenarios                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Image Load Failure                                       │
│     ┌─────────────────────────────────────────┐             │
│     │ <Image                                  │             │
│     │   src={photo}                           │             │
│     │   onError={(e) => {                     │             │
│     │     e.target.src = '/fallback.jpg'      │             │
│     │   }}                                    │             │
│     │ />                                       │             │
│     └─────────────────────────────────────────┘             │
│                                                               │
│  2. No Photos Available                                      │
│     ┌─────────────────────────────────────────┐             │
│     │ {photos.length > 0 ? (                  │             │
│     │   <PhotoTicker photos={photos} />       │             │
│     │ ) : (                                    │             │
│     │   <StaticImageGrid />                   │             │
│     │ )}                                       │             │
│     └─────────────────────────────────────────┘             │
│                                                               │
│  3. Browser Doesn't Support Animations                       │
│     ┌─────────────────────────────────────────┐             │
│     │ @supports not (animation: none) {       │             │
│     │   .ticker-content {                     │             │
│     │     display: grid;                      │             │
│     │     grid-template-columns: repeat(3,1fr);│             │
│     │   }                                      │             │
│     │ }                                        │             │
│     └─────────────────────────────────────────┘             │
│                                                               │
│  4. Cloudflare Workers Build Error                           │
│     - All components are edge-compatible                     │
│     - No Node.js APIs used                                   │
│     - Static generation fallback                             │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Testing Strategy Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Testing Pyramid                           │
│                                                               │
│                        /\                                     │
│                       /  \    E2E Tests                       │
│                      /    \   (Playwright)                    │
│                     / 5    \  • Full user flows              │
│                    /________\ • Cross-browser                │
│                   /          \                                │
│                  /            \                               │
│                 / Integration  \ (Component Tests)           │
│                /      15        \ • PhotoTicker renders       │
│               /                  \ • Data flow works          │
│              /____________________\                           │
│             /                      \                          │
│            /                        \                         │
│           /          Unit            \ (80 tests)            │
│          /           Tests            \ • Pure functions      │
│         /                              \ • Config validation  │
│        /________________________________\ • Type checking     │
│                                                               │
│  Focus Areas:                                                 │
│  1. Visual regression (screenshot comparison)                │
│  2. Animation smoothness (FPS measurement)                   │
│  3. Image loading (lazy load verification)                   │
│  4. Responsive behavior (viewport testing)                   │
│  5. Accessibility (ARIA, keyboard nav)                       │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Deployment Pipeline

```
┌─────────────────────────────────────────────────────────────┐
│                  CI/CD Pipeline Flow                         │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
                ┌────────────────┐
                │  Git Push      │
                │  (main branch) │
                └────────┬───────┘
                         │
                         ▼
                ┌────────────────┐
                │  GitHub Actions│
                │  Triggered     │
                └────────┬───────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
   ┌─────────┐    ┌──────────┐    ┌──────────┐
   │ Lint    │    │ Type     │    │ Unit     │
   │ ESLint  │    │ Check    │    │ Tests    │
   └────┬────┘    └─────┬────┘    └────┬─────┘
        │               │              │
        └───────────────┼──────────────┘
                        │ All pass?
                        ▼
                ┌────────────────┐
                │ Build for      │
                │ Cloudflare     │
                │ pages:build    │
                └────────┬───────┘
                         │
                         ▼
                ┌────────────────┐
                │ Playwright     │
                │ E2E Tests      │
                │ (3 browsers)   │
                └────────┬───────┘
                         │
                         ▼
                ┌────────────────┐
                │ Visual         │
                │ Regression     │
                │ Tests          │
                └────────┬───────┘
                         │
                         ▼
                ┌────────────────┐
                │ Deploy to      │
                │ Cloudflare     │
                │ Preview        │
                └────────┬───────┘
                         │
                         ▼
                ┌────────────────┐
                │ Manual QA      │
                │ Approval       │
                └────────┬───────┘
                         │
                         ▼
                ┌────────────────┐
                │ Deploy to      │
                │ Production     │
                │ (CF Workers)   │
                └────────────────┘
```

---

## Key Architecture Principles Visualized

### 1. Single Responsibility

```
❌ BEFORE: Page does everything
┌─────────────────────────────┐
│  elementary/page.tsx        │
│  • Renders hero             │
│  • Renders features         │
│  • Renders curriculum       │
│  • Contains all data        │
│  • Handles styling          │
│  • 219 lines of mixed code  │
└─────────────────────────────┘

✅ AFTER: Separation of concerns
┌─────────────────────────────┐
│  elementary/page.tsx        │
│  • Orchestrates components  │
│  • Imports data             │
│  • 50 lines                 │
└─────────────────────────────┘
         ▼
┌─────────────────────────────┐
│  Components (reusable)      │
│  • SchoolHero               │
│  • FeatureGrid              │
│  • PhotoTicker              │
└─────────────────────────────┘
         ▼
┌─────────────────────────────┐
│  Data (centralized)         │
│  • school-data.ts           │
│  • school-photo-config.ts   │
└─────────────────────────────┘
```

### 2. DRY Principle

```
❌ BEFORE: Copy-paste code
elementary/page.tsx (219 lines)
  └─ Hero section code (40 lines)
jr-high/page.tsx (250 lines)
  └─ Hero section code (40 lines) ← DUPLICATE
high-school/page.tsx (324 lines)
  └─ Hero section code (40 lines) ← DUPLICATE

Total: 120 lines of duplicated hero code

✅ AFTER: Single source of truth
components/schools/school-hero.tsx (50 lines)
  ├─ Used by elementary
  ├─ Used by jr-high
  └─ Used by high-school

Total: 50 lines (70 lines saved)
Change once, update everywhere
```

### 3. Data-Driven Design

```
❌ BEFORE: Hard-coded in JSX
<h3>Nurturing Environment</h3>
<p>Small class sizes ensure every child...</p>

✅ AFTER: Driven by data
const features = schoolData.elementary.features;
features.map(feature => (
  <FeatureCard {...feature} />
))

Benefits:
• Content updates without touching components
• Type-safe data structure
• Easy to add/remove features
• Can be moved to CMS later
```
