# GitHub Issue #3: Fine Tune Home Page and Footer

**Issue Title:** Fine Tune Home Page and Footer
**Issue Number:** #3
**Status:** In Progress
**Priority:** High
**Created:** 2025-11-18
**Updated:** 2025-11-18

## IMPLEMENTATION NOTE (2025-11-18)

**IMPORTANT:** Per client direction, Task 1 (moving mission video to top) was NOT implemented. The books section remains at the top of the foreground. Only footer improvements (Tasks 2, 3, 7) were completed.

**Completed Tasks:**
- ✅ Task 2: Removed broken "Careers" link from footer
- ✅ Task 3: Standardized brand naming in footer (now shows "Calvary Christian School" with school motto)
- ✅ Task 7: Verified all footer links are valid
- ✅ All Playwright tests passing

**Not Implemented:**
- ❌ Task 1: Home page reordering (books remains at top per client request)

---

## Issue Description

Apply updates and adjustments to the home page content and footer. ~~The top of the 'foreground' should be the mission video and description (currently the books image is first).~~ **[CANCELLED - Books to remain at top]**

### Visual Reference
~~The requirement shows that the mission video section should be positioned immediately after the hero section at the top of the scrollable foreground content.~~ **[CANCELLED]**

---

## Overview

This issue requires ~~two~~ **one** main change~~s~~:
1. ~~**Home Page Reordering:** Move the mission video section to the top of the foreground (first scrollable section after the hero)~~ **[CANCELLED]**
2. **Footer Fine-Tuning:** Fix broken links, improve navigation consistency, and enhance footer content **[COMPLETED]**

---

## Task Breakdown

### Task 1: Reorder Home Page Content - Move Mission Video to Top

**Files:**
- `app/page.tsx`

**Acceptance Criteria:**
- Mission video section is the first visible content in the scrollable foreground (immediately after the 300px padding-top)
- Books image section is moved to second position
- Core Values section remains in order
- Schools section remains in order
- CTA section remains at the bottom
- All animations and transitions continue to work properly
- No layout shifts or broken styling
- Responsive behavior maintained on all breakpoints

**Implementation Details:**

Current section order:
```
1. HeroSection (fixed)
2. Foreground (paddingTop: 300px)
   a. BooksImage (line 28)
   b. Core Values (lines 31-67)
   c. Schools (lines 70-96)
   d. Mission Video (lines 99-117) ← Move this
   e. CTA (lines 120-140)
```

Required section order:
```
1. HeroSection (fixed)
2. Foreground (paddingTop: 300px)
   a. Mission Video ← New position (from line 99-117)
   b. BooksImage
   c. Core Values
   d. Schools
   e. CTA
```

**Changes Required:**
1. In `app/page.tsx`:
   - Cut lines 99-117 (entire Mission Video section including comments)
   - Insert after line 27 (after the foreground section opening, before BooksImage)
   - Update comment at line 28 from "Books image at the top of scrolling content" to "Books section"
   - Add comment before Mission Video: "Mission Video at the top of scrolling content"

**Testing:**
- [ ] Desktop view (1920x1080): Mission video appears first in scrollable content
- [ ] Tablet view (768x1024): Layout remains responsive with proper spacing
- [ ] Mobile view (375x667): Video player maintains aspect ratio and proper sizing
- [ ] Video controls work properly
- [ ] Background color transitions are smooth (purple → white → light purple → white)
- [ ] No z-index conflicts with fixed hero section
- [ ] 300px padding-top maintains proper spacing from fixed header
- [ ] BooksCTAButtons still function properly in their new position
- [ ] All section padding (py-20) maintains visual consistency

**Estimated Effort:** 15 minutes (low complexity - pure JSX reordering)

---

### Task 2: Fix Broken Careers Link in Footer

**Files:**
- `components/layout/footer.tsx`
- Potentially: Create new page at `app/careers/page.tsx` OR remove link entirely

**Acceptance Criteria:**
- Careers link either:
  - Option A: Points to valid existing page (`/careers`)
  - Option B: Is removed from footer navigation until page is created
- No 404 errors when clicking footer navigation links
- Footer navigation is tested on all pages
- Decision documented on which approach was taken

**Implementation Details:**

**Current Issue:**
```typescript
// In components/layout/footer.tsx lines 4-12
const footerNavigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Schools", href: "/schools" },
    { name: "Admissions", href: "/admissions" },
    { name: "Contact", href: "/contact" },
    { name: "Careers", href: "/careers" },  // ← BROKEN: Page doesn't exist
  ],
}
```

**Option A - Create Careers Page:**
1. Create new file: `app/careers/page.tsx`
2. Implement careers page with:
   - Page title and heading
   - Job listings section (can be empty placeholder initially)
   - Contact information for HR/applications
   - Link back to main site
   - Proper metadata

**Option B - Remove Careers Link:**
1. Remove `{ name: "Careers", href: "/careers" }` from `footerNavigation.main` array
2. Also check and remove from header navigation if present

**Recommendation:** Option B (remove link) until client provides careers page content and requirements.

**Testing:**
- [ ] Click every footer link from homepage - verify no 404s
- [ ] Click every footer link from `/about` page - verify no 404s
- [ ] Click every footer link from `/schools` pages - verify no 404s
- [ ] Click every footer link from `/admissions` pages - verify no 404s
- [ ] Click every footer link from `/contact` page - verify no 404s
- [ ] Mobile navigation: all footer links accessible and functional
- [ ] If careers page created: Page renders correctly and matches site design

**Estimated Effort:**
- Option A (create page): 2-3 hours (including content gathering and design)
- Option B (remove link): 5 minutes

---

### Task 3: Standardize Brand Naming in Footer

**Files:**
- `components/layout/footer.tsx`

**Acceptance Criteria:**
- Footer brand name matches header brand name
- Copyright text uses consistent school name
- Tagline/motto is consistent with header
- No conflicting references to "CCCS Warriors" vs "Calvary Christian School"

**Implementation Details:**

**Current Inconsistency:**
- Footer brand section: "CCCS Warriors" with tagline "Excellence in Christian Education"
- Footer copyright: "© {year} Calvary Christian School. All rights reserved."
- Header: Shows "Calvary Christian School" as primary with "CCCS Warriors" as athletic/school nickname
- Header motto: "Love God • Love People • Love Out Loud" (not in footer)

**Recommended Changes:**
```typescript
// In components/layout/footer.tsx lines 28-33
{/* Brand */}
<div>
  <h3 className="text-2xl font-heading font-bold mb-4">
    Calvary Christian School
  </h3>
  <p className="text-sm text-white/80 mb-2">
    Excellence in Christian Education
  </p>
  <p className="text-sm text-white/70 italic">
    Love God • Love People • Love Out Loud
  </p>
</div>
```

```typescript
// In components/layout/footer.tsx line 77
<p className="text-center text-sm text-white/60">
  © {currentYear} Calvary Christian School. All rights reserved.
</p>
```

**Testing:**
- [ ] Footer brand section displays "Calvary Christian School" consistently
- [ ] School motto appears in footer
- [ ] Copyright text matches brand section name
- [ ] Typography and spacing remain visually balanced
- [ ] Mobile view: Text wraps properly and remains readable

**Estimated Effort:** 15 minutes

---

### Task 4: Add Social Media Links to Footer

**Files:**
- `components/layout/footer.tsx`

**Acceptance Criteria:**
- Social media icons displayed in footer (platform TBD by client)
- Icons link to correct social media profiles
- Icons use proper Lucide React icons
- Hover states work properly
- Links open in new tab with proper security attributes
- Icons are accessible with proper aria-labels

**Implementation Details:**

**Required Information from Client:**
- Which social platforms does the school use? (Instagram, Facebook, Twitter, YouTube, LinkedIn)
- What are the exact URLs for each platform?

**Proposed Implementation:**
Add new social links section to footer navigation config:

```typescript
// In components/layout/footer.tsx
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react";

const footerNavigation = {
  main: [...],
  contact: [...],
  social: [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/cccswarriors", ariaLabel: "Visit our Facebook page" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/cccswarriors", ariaLabel: "Follow us on Instagram" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com/@cccswarriors", ariaLabel: "Subscribe to our YouTube channel" },
  ],
};
```

Add new social section to footer JSX:
```typescript
{/* Social Media */}
<div className="md:col-span-3 flex justify-center md:justify-start gap-4 pt-4 border-t border-white/20 md:border-0">
  {footerNavigation.social.map((item) => (
    <a
      key={item.name}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={item.ariaLabel}
      className="text-white/80 hover:text-white transition-colors"
    >
      <item.icon className="h-6 w-6" />
    </a>
  ))}
</div>
```

**Testing:**
- [ ] Icons render correctly on desktop and mobile
- [ ] Each link opens correct social profile in new tab
- [ ] Hover states work (icon brightens from white/80 to white)
- [ ] Icons have proper spacing (gap-4 = 1rem)
- [ ] Aria-labels present for screen readers
- [ ] Links have rel="noopener noreferrer" for security
- [ ] Mobile: Icons remain visible and touchable (44x44px minimum)

**Estimated Effort:** 45 minutes (pending social media URLs from client)

---

### Task 5: Add "Give" Button/Link to Footer

**Files:**
- `components/layout/footer.tsx`

**Acceptance Criteria:**
- "Give" or "Donate" link/button appears in footer
- Link points to same donation platform used in header
- Visual styling matches footer design (purple background, white text)
- Button stands out as a call-to-action
- Link opens in new tab with proper security attributes

**Implementation Details:**

**Context:**
The header includes a "Give" button that links to an external donation platform. The footer should include this same link for accessibility and conversion optimization.

**Required Information:**
- Confirm donation platform URL from header implementation
- Check if header uses button or link component

**Proposed Implementation:**
Add Give button to Quick Links section or create separate CTA section:

```typescript
// Option A: Add to Quick Links
const footerNavigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Schools", href: "/schools" },
    { name: "Admissions", href: "/admissions" },
    { name: "Contact", href: "/contact" },
    { name: "Give", href: "https://example.com/donate", external: true }, // Use actual URL
  ],
  // ...
};
```

```typescript
// In JSX, update link rendering to handle external links:
<Link
  href={item.href}
  className="text-sm text-white/80 hover:text-white transition-colors"
  {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
>
  {item.name}
</Link>
```

**Option B: Dedicated CTA Section**
Add prominent Give button above copyright section:

```typescript
{/* Give CTA */}
<div className="mt-8 text-center">
  <a
    href="https://example.com/donate"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center px-6 py-3 bg-white text-cccs-purple-primary font-semibold rounded-md hover:bg-white/90 transition-colors"
  >
    Support Our Mission
  </a>
</div>
```

**Testing:**
- [ ] Give link appears in footer
- [ ] Link opens donation platform in new tab
- [ ] Visual styling is consistent with footer design
- [ ] Button/link has proper hover state
- [ ] Mobile view: Button remains visible and accessible
- [ ] Link has rel="noopener noreferrer" for security

**Estimated Effort:** 30 minutes (pending donation URL confirmation)

---

### Task 6: Improve Footer Responsive Behavior

**Files:**
- `components/layout/footer.tsx`

**Acceptance Criteria:**
- Footer displays properly on all screen sizes (320px to 2560px+)
- Proper spacing and padding on mobile devices
- Text remains readable at all breakpoints
- Touch targets meet minimum 44x44px on mobile
- No horizontal scrolling on small screens
- Grid collapses gracefully on mobile

**Implementation Details:**

**Current Responsive Setup:**
```typescript
<div className="grid grid-cols-1 gap-8 md:grid-cols-3">
```

**Potential Improvements:**

1. **Add intermediate breakpoint for tablets:**
```typescript
<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
```

2. **Optimize padding for mobile:**
```typescript
<div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
```

3. **Adjust gap spacing for small screens:**
```typescript
<div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
```

4. **Make contact info more compact on mobile:**
```typescript
<li className="flex items-start space-x-2 text-sm sm:text-base">
  <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-cccs-purple-accent flex-shrink-0 mt-0.5" />
  {/* ... */}
</li>
```

**Testing:**
- [ ] iPhone SE (375x667): Footer readable, no horizontal scroll
- [ ] iPhone 12 (390x844): Footer displays properly
- [ ] iPad (768x1024): 2-column layout appears (if implemented)
- [ ] Desktop (1920x1080): 3-column layout displays correctly
- [ ] Ultra-wide (2560x1440): Footer centered with max-width
- [ ] Test orientation changes on mobile (portrait/landscape)
- [ ] Verify touch targets are minimum 44x44px
- [ ] Check text readability at all breakpoints
- [ ] Verify spacing is consistent and not too cramped on small screens

**Estimated Effort:** 1 hour

---

### Task 7: Verify All Footer Links Are Valid

**Files:**
- `components/layout/footer.tsx`
- Entire `app/` directory for page verification

**Acceptance Criteria:**
- Every link in footer navigation points to existing page
- All tel:, mailto:, and https: links work correctly
- No 404 errors from footer links
- External links open in new tab with proper security
- Map link opens correct location in Google Maps

**Implementation Details:**

**Current Footer Links:**
```typescript
main: [
  { name: "Home", href: "/" },          // ✓ Exists
  { name: "About", href: "/about" },    // ✓ Exists
  { name: "Schools", href: "/schools" }, // ✓ Exists
  { name: "Admissions", href: "/admissions" }, // ✓ Exists
  { name: "Contact", href: "/contact" }, // ✓ Exists
  { name: "Careers", href: "/careers" }, // ✗ DOES NOT EXIST
]
```

**Verification Steps:**
1. Check all internal links against existing pages in `app/` directory
2. Test all tel: links dial correctly
3. Test all mailto: links open email client
4. Test Google Maps link opens correct school location
5. Verify no typos in URLs

**Pages Confirmed to Exist:**
- `/` - app/page.tsx
- `/about` - app/about/page.tsx
- `/schools` - app/schools/page.tsx
- `/schools/elementary` - app/schools/elementary/page.tsx
- `/schools/jr-high` - app/schools/jr-high/page.tsx
- `/schools/high-school` - app/schools/high-school/page.tsx
- `/admissions` - app/admissions/page.tsx
- `/admissions/apply` - app/admissions/apply/page.tsx
- `/contact` - app/contact/page.tsx

**Pages That Do NOT Exist:**
- `/careers` - No file found

**Testing:**
- [ ] Click "Home" from every page - loads correctly
- [ ] Click "About" from every page - loads correctly
- [ ] Click "Schools" from every page - loads correctly
- [ ] Click "Admissions" from every page - loads correctly
- [ ] Click "Contact" from every page - loads correctly
- [ ] Click phone number - opens dialer on mobile
- [ ] Click email address - opens email client
- [ ] Click map address - opens Google Maps at correct location
- [ ] Verify map coordinates match school location: 8725 E Speedway Blvd, Tucson, AZ 85710
- [ ] No console errors when navigating footer links

**Estimated Effort:** 30 minutes

---

## Testing Strategy

### Unit Testing
No new unit tests required - this is primarily layout/content changes. Existing component tests should continue to pass.

### Integration Testing
Run Playwright tests to verify:
```bash
npm run test
```

Expected test files to update/verify:
- `tests/homepage.spec.ts` - May need updates for new section order
- `tests/responsive.spec.ts` - Verify responsive behavior maintained
- `tests/navigation.spec.ts` - Ensure footer links work

### Manual Testing Checklist

**Home Page:**
- [ ] Mission video appears first in scrollable content (after 300px padding)
- [ ] Books section appears second
- [ ] All sections maintain proper spacing (py-20)
- [ ] Background color transitions are smooth
- [ ] No layout shifts or CLS issues
- [ ] Video controls functional
- [ ] Desktop (1920x1080), Tablet (768x1024), Mobile (375x667)

**Footer:**
- [ ] Brand section displays correct school name and motto
- [ ] Quick Links all navigate correctly (no 404s)
- [ ] Contact info clickable (phone, email, map)
- [ ] Social media links work (if implemented)
- [ ] Give button/link works (if implemented)
- [ ] Copyright displays current year
- [ ] Footer displays on all pages
- [ ] Responsive behavior works on all breakpoints

**Cross-Browser Testing:**
- [ ] Chrome Desktop
- [ ] Firefox Desktop
- [ ] Safari Desktop
- [ ] Chrome Mobile (Android)
- [ ] Safari Mobile (iOS)

**Accessibility Testing:**
- [ ] Screen reader: Footer navigation is accessible
- [ ] Keyboard navigation: Can tab through all footer links
- [ ] Color contrast: White text on purple meets WCAG AA
- [ ] Touch targets: All interactive elements minimum 44x44px

---

## Deployment Checklist

Before deploying to production:

1. **Code Review:**
   - [ ] All tasks completed and tested
   - [ ] Code follows project conventions
   - [ ] No console errors or warnings
   - [ ] TypeScript types are correct

2. **Testing:**
   - [ ] All Playwright tests pass: `npm run test`
   - [ ] Manual testing completed on all devices
   - [ ] Accessibility testing passed
   - [ ] Performance testing (no regressions)

3. **Build Verification:**
   - [ ] `npm run build` completes without errors
   - [ ] `npm run pages:build` (Cloudflare) completes successfully
   - [ ] Preview deployment tested on Cloudflare Workers

4. **Content Verification:**
   - [ ] Mission video plays correctly
   - [ ] All images load properly
   - [ ] All links functional
   - [ ] Copy/text is accurate

5. **Performance:**
   - [ ] No new layout shifts (CLS)
   - [ ] Video loading doesn't block page render
   - [ ] Footer doesn't cause performance issues

---

## Rollback Plan

If issues arise post-deployment:

1. **Immediate Issues (Critical):**
   - Revert PR via GitHub
   - Redeploy previous version to Cloudflare Workers
   - Notify team of rollback

2. **Minor Issues:**
   - Create hotfix branch
   - Apply minimal fix
   - Fast-track review and deploy

3. **Rollback Command:**
   ```bash
   git revert <commit-hash>
   npm run pages:build
   npm run pages:deploy
   ```

---

## Dependencies

**Required:**
- None - all changes use existing dependencies

**Blocked By:**
- Task 4 (Social Media Links): Requires social media URLs from client
- Task 5 (Give Button): Requires confirmation of donation platform URL
- Task 2 (Careers Page): Requires decision from client (create page or remove link)

**Blocking:**
- None

---

## Notes and Considerations

### Design Considerations
1. **Mission Video Prominence:** Moving mission video to the top prioritizes the school's mission messaging, which aligns with typical Christian school website best practices.

2. **Books Image Demotion:** Moving books section to second position reduces its prominence. Consider if this needs a design enhancement to maintain visual impact.

3. **Footer Expansion:** Adding social media and Give button will make footer more feature-rich. Consider if 3-column layout is sufficient or if 4-column would be better.

### Technical Considerations
1. **Video Loading:** Mission video at top of foreground means it loads earlier. Ensure video file is optimized (`mission_compressed.mp4` already indicates compression).

2. **Z-Index Hierarchy:** Fixed hero (z-30) and scrollable foreground (z-30) are at same level. This works because hero is fixed and foreground scrolls underneath. No changes needed.

3. **Cloudflare Workers:** No edge runtime concerns - all changes are client-side rendering.

### Future Enhancements
1. **Mission Video Auto-Play:** Consider adding muted auto-play option (with controls visible) to increase engagement.

2. **Books Section Enhancement:** If demoted to second position reduces engagement, consider adding animation or interactive elements.

3. **Footer Newsletter:** Consider adding email signup for school newsletter.

4. **Footer Map Embed:** Consider embedding Google Map directly in footer instead of just link.

---

## Success Metrics

**Key Performance Indicators:**
1. Mission video engagement rate (play button clicks)
2. Books section CTA click-through rate (Tour/Apply/Contact)
3. Footer link click rate (especially Give button if implemented)
4. Mobile bounce rate (should not increase)
5. Page load time (should not regress)

**Acceptance Criteria:**
- ✅ Mission video appears first in foreground scrollable content
- ✅ All footer links functional (no 404s)
- ✅ Brand naming consistent throughout site
- ✅ All Playwright tests passing
- ✅ No console errors or warnings
- ✅ Responsive behavior maintained on all devices
- ✅ Client approval of changes

---

## Timeline Estimate

**Total Estimated Effort:** 6-8 hours

**Breakdown:**
- Task 1 (Mission Video Reorder): 15 min
- Task 2 (Careers Link Fix): 5 min (remove) or 2-3 hours (create page)
- Task 3 (Brand Naming): 15 min
- Task 4 (Social Media): 45 min (pending URLs)
- Task 5 (Give Button): 30 min (pending URL)
- Task 6 (Responsive): 1 hour
- Task 7 (Link Verification): 30 min
- Testing & QA: 2 hours
- Documentation & Review: 1 hour

**Recommended Approach:**
- **Phase 1 (2 hours):** Complete Tasks 1, 3, 7 - Core fixes
- **Phase 2 (2-3 hours):** Complete Task 2 - Careers decision and implementation
- **Phase 3 (2 hours):** Complete Tasks 4, 5, 6 - Enhancements
- **Phase 4 (2 hours):** Testing, review, deployment

---

## Related Issues

- None identified

---

## Contact/Questions

For questions or clarifications regarding this implementation plan:
- Review GitHub issue #3 comments
- Contact project maintainer
- Reference CLAUDE.md for project conventions

---

**Plan Created:** 2025-11-18
**Plan Author:** Claude Code (AI Assistant)
**Last Updated:** 2025-11-18
