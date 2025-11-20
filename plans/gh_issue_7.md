# GitHub Issue #7: Edit School Pages - Implementation Plan

**Issue:** [#7 Edit School Pages](https://github.com/user/repo/issues/7)
**Created:** 2025-11-18
**Status:** Planning
**Assignee:** TBD
**Estimated Effort:** 56 hours over 3-4 weeks

---

## Issue Summary

Edit the three school pages (elementary, jr-high, high-school) to include infinitely scrolling photo tickers in opposite directions per row. The screenshots show a modern, photo-rich design with multiple horizontal photo carousels interspersed between content sections.

---

## Tasks Breakdown

### Phase 1: Photo Ticker Component Development (Week 1)
**Estimated Effort:** 12 hours

#### Task 1.1: Create PhotoTickerRow Component
**Files:**
- `components/ui/photo-ticker-row.tsx` (new)
- `app/globals.css` (edit - add animations)

**Acceptance Criteria:**
- Component accepts `images[]`, `direction`, `speed` props
- Infinite scroll animation using CSS `@keyframes`
- Smooth 60fps performance
- Responds to `prefers-reduced-motion`
- TypeScript types defined
- Works with Next.js Image component

**Tests:**
- Playwright test: ticker scrolls continuously
- Playwright test: direction prop works (left/right)
- Playwright test: respects reduced motion preference
- Visual regression test for animation smoothness

**Effort:** 6 hours

---

#### Task 1.2: Create PhotoTickerContainer Component
**Files:**
- `components/ui/photo-ticker-container.tsx` (new)

**Acceptance Criteria:**
- Manages multiple PhotoTickerRow instances
- Alternates direction automatically
- Handles responsive heights (200px mobile, 350px desktop)
- Edge fade mask effect applied
- Full-bleed layout (breaks out of container)

**Tests:**
- Playwright test: renders multiple rows
- Playwright test: alternating directions work
- Playwright test: responsive heights on mobile/desktop
- Visual test: edge fade masks visible

**Effort:** 4 hours

---

#### Task 1.3: Add CSS Animations
**Files:**
- `app/globals.css` (edit)

**Acceptance Criteria:**
- `@keyframes scroll-left` animation defined
- `@keyframes scroll-right` animation defined
- GPU-accelerated transforms used
- `prefers-reduced-motion` media query support
- Edge fade gradient masks

**Tests:**
- Manual test: animations are smooth
- Lighthouse test: no layout shifts from animations
- Accessibility test: reduced motion works

**Effort:** 2 hours

---

### Phase 2: Data Layer & Configuration (Week 1-2)
**Estimated Effort:** 10 hours

#### Task 2.1: Create Photo Configuration
**Files:**
- `lib/school-photo-config.ts` (new)
- `public/Schools/Elementary/` (organize existing images)
- `public/Schools/Jr-High/` (organize existing images)
- `public/Schools/High-School/` (organize existing images)

**Acceptance Criteria:**
- TypeScript interface `SchoolPhotoConfig` defined
- Arrays of photo paths for each school
- Photos organized and named consistently
- At least 8-10 photos per school ticker row
- WebP format with JPEG fallback

**Tests:**
- Unit test: all photo paths exist
- Unit test: photo config exports correct structure
- Build test: no missing image warnings

**Effort:** 4 hours

---

#### Task 2.2: Create School Data Structure
**Files:**
- `lib/school-data.ts` (new)

**Acceptance Criteria:**
- TypeScript interface `SchoolPageData` defined
- Data objects for elementary, jr-high, high-school
- Includes: hero content, features, curriculum, CTA text
- Icons imported from lucide-react
- Type-safe exports

**Tests:**
- Unit test: all schools have complete data
- TypeScript: no type errors
- Build test: tree-shaking works correctly

**Effort:** 6 hours

---

### Phase 3: Shared Component Extraction (Week 2)
**Estimated Effort:** 14 hours

#### Task 3.1: Create SchoolHero Component
**Files:**
- `components/school/school-hero.tsx` (new)

**Acceptance Criteria:**
- Accepts school data props (title, subtitle, grades, video path)
- 60vh height video hero
- Video autoplay, loop, muted
- Responsive text sizing
- CTA button integrated
- TypeScript props interface

**Tests:**
- Playwright test: video loads and plays
- Playwright test: responsive on mobile/desktop
- Visual test: overlay and text contrast

**Effort:** 3 hours

---

#### Task 3.2: Create FeatureGrid Component
**Files:**
- `components/school/feature-grid.tsx` (new)

**Acceptance Criteria:**
- Accepts array of features with icon, title, description
- 2x2 grid on desktop, 1 column on mobile
- Purple background cards with white content
- Lucide icons rendered correctly
- SectionHeading integration

**Tests:**
- Playwright test: renders 4 feature cards
- Playwright test: responsive grid layout
- Visual test: spacing and alignment

**Effort:** 3 hours

---

#### Task 3.3: Create CurriculumGrid Component
**Files:**
- `components/school/curriculum-grid.tsx` (new)

**Acceptance Criteria:**
- Accepts 3 curriculum columns with title and bullet list
- 3-column layout on desktop, 1 column on mobile
- Consistent styling across all schools
- Bullet point formatting

**Tests:**
- Playwright test: renders 3 columns
- Playwright test: mobile stacking works
- Visual test: text alignment

**Effort:** 3 hours

---

#### Task 3.4: Create SchoolCTA Component
**Files:**
- `components/school/school-cta.tsx` (new)

**Acceptance Criteria:**
- Purple background section
- White text with heading and description
- Two CTA buttons (tour + apply)
- Responsive button layout (stack on mobile)

**Tests:**
- Playwright test: both buttons visible
- Playwright test: links navigate correctly
- Visual test: color contrast WCAG AA

**Effort:** 2 hours

---

#### Task 3.5: Create PhotoTickerSection Component
**Files:**
- `components/school/photo-ticker-section.tsx` (new)

**Acceptance Criteria:**
- Wrapper for PhotoTickerContainer
- Handles spacing between sections
- Manages loading states
- Error boundary for missing images

**Tests:**
- Playwright test: graceful image loading
- Playwright test: error handling for missing images
- Performance test: no CLS from image loading

**Effort:** 3 hours

---

### Phase 4: Page Refactoring (Week 2-3)
**Estimated Effort:** 12 hours

#### Task 4.1: Refactor Elementary School Page
**Files:**
- `app/schools/elementary/page.tsx` (edit)

**Acceptance Criteria:**
- Uses SchoolHero component
- PhotoTickerSection added between content sections
- Uses FeatureGrid, CurriculumGrid, SchoolCTA
- Data imported from school-data.ts
- Photos from school-photo-config.ts
- Code reduced from 219 to ~130 lines
- No duplication with other school pages

**Tests:**
- Playwright test: all sections render correctly
- Playwright test: photo tickers scroll
- Playwright test: responsive on all devices
- Visual regression test vs. baseline
- Lighthouse score: FCP < 1.2s, LCP < 2.0s

**Effort:** 4 hours

---

#### Task 4.2: Refactor Jr-High School Page
**Files:**
- `app/schools/jr-high/page.tsx` (edit)

**Acceptance Criteria:**
- Same component structure as elementary
- Different data and photos
- Code reduced from 250 to ~130 lines
- Unique content preserved

**Tests:**
- All tests from Task 4.1
- Visual test: distinct from elementary page

**Effort:** 4 hours

---

#### Task 4.3: Refactor High School Page
**Files:**
- `app/schools/high-school/page.tsx` (edit)

**Acceptance Criteria:**
- Same component structure as others
- College/career partnership section preserved
- GCU and JTED logo integration maintained
- Code reduced from 324 to ~140 lines

**Tests:**
- All tests from Task 4.1
- Playwright test: partner logos render
- Visual test: distinct from other pages

**Effort:** 4 hours

---

### Phase 5: Testing, Optimization & Deployment (Week 3-4)
**Estimated Effort:** 8 hours

#### Task 5.1: Image Optimization
**Files:**
- All images in `/public/Schools/**/` (edit)

**Acceptance Criteria:**
- All photos converted to WebP with JPEG fallback
- Images compressed to < 200KB each
- Consistent aspect ratio (16:9 or 4:3)
- Alt text added for accessibility
- Lazy loading implemented

**Tests:**
- Lighthouse test: image optimization score > 90
- Network test: total image payload < 3MB per page
- Visual test: no quality degradation

**Effort:** 3 hours

---

#### Task 5.2: Performance Testing
**Files:**
- N/A (testing only)

**Acceptance Criteria:**
- First Contentful Paint < 1.2s
- Largest Contentful Paint < 2.0s
- Time to Interactive < 2.5s
- Cumulative Layout Shift < 0.1
- Animation frame rate = 60fps
- Bundle size < 100KB per page

**Tests:**
- Lighthouse CI tests
- WebPageTest.org audit
- Chrome DevTools Performance profiling
- Real device testing (iPhone, Android)

**Effort:** 2 hours

---

#### Task 5.3: Accessibility Audit
**Files:**
- All school page components

**Acceptance Criteria:**
- WCAG 2.1 AA compliance
- Keyboard navigation works
- Screen reader announces tickers appropriately
- Color contrast > 4.5:1
- Focus indicators visible
- `prefers-reduced-motion` respected

**Tests:**
- axe DevTools audit: 0 violations
- NVDA/VoiceOver testing
- Keyboard-only navigation test
- Playwright accessibility tests

**Effort:** 2 hours

---

#### Task 5.4: Cross-Browser Testing
**Files:**
- N/A (testing only)

**Acceptance Criteria:**
- Works in Chrome, Safari, Firefox, Edge (latest)
- Works in iOS Safari, Android Chrome
- Animation performance acceptable on all platforms
- No visual regressions

**Tests:**
- BrowserStack test matrix
- Playwright multi-browser tests
- Manual testing on 3+ browsers

**Effort:** 1 hour

---

## File Changes Summary

### New Files (10)
1. `components/ui/photo-ticker-row.tsx`
2. `components/ui/photo-ticker-container.tsx`
3. `components/school/school-hero.tsx`
4. `components/school/feature-grid.tsx`
5. `components/school/curriculum-grid.tsx`
6. `components/school/school-cta.tsx`
7. `components/school/photo-ticker-section.tsx`
8. `lib/school-data.ts`
9. `lib/school-photo-config.ts`
10. `tests/schools.spec.ts`

### Edited Files (4)
1. `app/schools/elementary/page.tsx` (219 → ~130 lines, -41%)
2. `app/schools/jr-high/page.tsx` (250 → ~130 lines, -48%)
3. `app/schools/high-school/page.tsx` (324 → ~140 lines, -57%)
4. `app/globals.css` (add ticker animations)

### Image Files
- Organize ~80+ existing images in `/public/Schools/`
- Convert to WebP format
- Optimize file sizes

---

## Acceptance Criteria (Overall)

### Functional Requirements
- ✅ Photo tickers scroll infinitely in opposite directions
- ✅ All three school pages updated with new design
- ✅ Responsive across desktop, tablet, mobile (Chrome Desktop, Pixel 5, iPhone 12)
- ✅ Brand consistency (CCCS purple theme) maintained
- ✅ All existing content preserved

### Technical Requirements
- ✅ Code duplication < 10% (reduced from 85%)
- ✅ TypeScript with no errors
- ✅ ESLint passing
- ✅ All Playwright tests passing
- ✅ Cloudflare Workers build succeeds (`npm run pages:build`)
- ✅ Bundle size < 100KB per page
- ✅ First Contentful Paint < 1.2s
- ✅ Largest Contentful Paint < 2.0s

### Quality Requirements
- ✅ WCAG 2.1 AA accessible
- ✅ 60fps animations
- ✅ No console errors or warnings
- ✅ Visual regression tests approved
- ✅ Works with JavaScript disabled (graceful degradation)
- ✅ Professional, modern appearance

---

## Testing Strategy

### Unit Tests (Jest/Vitest)
- Photo config exports valid paths
- School data structure is complete
- Component prop validation

### Integration Tests (Playwright)
- Photo tickers scroll continuously
- Direction alternation works
- Responsive layouts function
- All CTA buttons navigate correctly
- Video heroes autoplay

### End-to-End Tests (Playwright)
```bash
npm run test tests/schools.spec.ts
```

Test matrix:
- Desktop Chrome 1920x1080
- Mobile Chrome (Pixel 5) 393x851
- Mobile Safari (iPhone 12) 390x844

### Visual Regression Tests
- Before/after screenshots of all 3 pages
- Animation frame captures
- Mobile vs desktop comparisons

### Performance Tests
```bash
npm run build
npm run pages:build
lighthouse https://staging.example.com/schools/elementary
```

Metrics:
- FCP, LCP, TTI, CLS
- Bundle size analysis
- Animation frame rate

---

## Risks & Mitigation

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Infinite scroll performance issues | High | Medium | Use CSS-only animations (no JS), GPU acceleration, lazy loading |
| Large image payload slows page load | High | High | WebP conversion, compression, lazy loading, CDN caching |
| Animation causes motion sickness | Medium | Low | Implement `prefers-reduced-motion`, slower speeds |
| Cloudflare Workers compatibility | High | Low | Test early, avoid Node.js APIs, use edge-compatible code |
| Photos not available for all schools | Medium | Medium | Use placeholder images, stock photos as backup |
| Breaking existing functionality | Medium | Low | Comprehensive Playwright tests before deployment |
| Cross-browser animation inconsistencies | Medium | Medium | Test on BrowserStack, graceful degradation |

---

## Dependencies

### Technical Dependencies
- Next.js 15 (existing)
- Tailwind CSS v4 (existing)
- Lucide React (existing)
- TypeScript 5 (existing)
- Playwright (existing)

### External Dependencies
- **Photos:** Need 8-10 photos per school (24-30 total)
  - Source: Client-provided or stock photos
  - Format: High-resolution, landscape orientation
- **Design Approval:** Screenshots provided in issue as reference
- **Stakeholder Sign-off:** Before production deployment

---

## Deployment Plan

### Staging Deployment
```bash
# Build and test
npm run build
npm run pages:build
npm run test

# Deploy to staging
npm run pages:deploy -- --env staging
```

**Validation:**
- Manual QA on staging URL
- Performance audit
- Accessibility check
- Client approval

### Production Deployment
```bash
# After staging approval
npm run pages:deploy -- --env production
```

**Post-Deploy:**
- Monitor Cloudflare Workers logs
- Check performance metrics
- User acceptance testing
- Document lessons learned

---

## Success Metrics

### Quantitative
- Page load time reduced by 15%
- Code duplication reduced from 85% to < 10%
- Animation frame rate = 60fps
- Lighthouse score > 90
- 0 accessibility violations

### Qualitative
- Client approval of design
- Positive user feedback
- Professional appearance matches brand
- Modern, engaging photo presentation

---

## Future Enhancements (Out of Scope)

1. **CMS Integration:** Allow non-technical users to update photos
2. **Video Tickers:** Replace some photo tickers with video clips
3. **Interactive Galleries:** Click photo to open lightbox
4. **Testimonials:** Add student/parent testimonials in tickers
5. **Analytics:** Track which schools get most engagement

---

## Timeline

| Phase | Duration | Dependencies | Deliverable |
|-------|----------|--------------|-------------|
| Phase 1: Components | Week 1 (2-3 days) | None | Working photo ticker components |
| Phase 2: Data Layer | Week 1-2 (2 days) | Photos organized | Type-safe data structures |
| Phase 3: Shared Components | Week 2 (3-4 days) | Phase 1 complete | Reusable school components |
| Phase 4: Page Refactoring | Week 2-3 (3 days) | Phase 2-3 complete | All 3 pages refactored |
| Phase 5: Testing & Deploy | Week 3-4 (2 days) | Phase 4 complete | Production deployment |

**Total Timeline:** 3-4 weeks (12-15 working days)
**Total Effort:** 56 hours

---

## Related Documentation

This plan references detailed documentation in `/plans/`:

1. **Index:** `gh_issue_7_index.md` - Navigation guide
2. **Executive Summary:** `gh_issue_7_summary.md` - High-level overview
3. **Detailed Architecture:** `gh_issue_7_architecture.md` - Full technical spec
4. **Visual Diagrams:** `gh_issue_7_diagrams.md` - Component/data flow diagrams
5. **Quick Reference:** `gh_issue_7_quick_reference.md` - Code snippets & troubleshooting

---

## Sign-off

- [ ] Technical Lead Review
- [ ] Designer/UX Review
- [ ] Stakeholder Approval
- [ ] Security Review (if needed)
- [ ] Ready for Implementation

---

**Last Updated:** 2025-11-18
**Next Review:** Upon phase completion
