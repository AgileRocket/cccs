# GitHub Issue #5: Build Contact Page

**Issue Title:** Build Contact Page
**Issue Number:** #5
**Status:** Open
**Priority:** Medium
**Created:** 2025-11-18

---

## Issue Description

Create the contact page based on existing content from the live site (https://cccswarriors.org/contact) with an improved layout design. The current implementation already exists at `app/contact/page.tsx` but needs to be updated to remove the contact form (per requirement) and potentially enhance the design and content based on the live site.

### Key Requirements

1. Capture and migrate all content from existing contact page
2. Maintain accuracy of contact information (address, phone, email, hours, etc.)
3. **Remove contact form** - site does not utilize form submissions
4. Redesign layout for better visual hierarchy
5. Ensure responsive design across all devices
6. Maintain brand consistency with rest of site

---

## Current State Analysis

The contact page currently exists at `app/contact/page.tsx` with:
- Hero section with background image
- Contact information cards (Phone, Email, Address, Office Hours)
- **Contact form (NEEDS TO BE REMOVED)**
- Embedded Google Maps iframe

Contact information currently shown:
- **Phone:** (520) 731-2100
- **Email:** office@cccswarriors.org
- **Address:** 8725 E Speedway Blvd, Tucson, AZ 85710
- **Office Hours:** Monday - Friday, 8:00 AM - 4:00 PM

---

## Task Breakdown

### Task 1: Scrape and Document Live Site Content

**Files:**
- Create temporary documentation file (to be removed after completion)

**Acceptance Criteria:**
- All contact information from live site is documented
- Any additional locations/campuses are noted
- Operating hours are captured
- Any special notes or messages are recorded
- Compare with current implementation to identify gaps

**Implementation Details:**
1. Use Playwright or WebFetch to capture content from https://cccswarriors.org/contact
2. Document all contact details in a temporary file
3. Note any differences from current implementation
4. Identify any missing information or additional campuses
5. Document current design/layout structure

**Testing:**
- Manual verification that all content is captured
- Cross-reference with current implementation

**Estimated Effort:** 1-2 hours

---

### Task 2: Remove Contact Form from Page

**Files:**
- `app/contact/page.tsx` (lines 122-214)

**Acceptance Criteria:**
- Contact form section completely removed
- No form-related imports remain (if not used elsewhere)
- Layout adjusts to single-column or full-width contact info
- Page remains visually balanced without the form
- No broken styling or layout issues
- Responsive design maintained

**Implementation Details:**
1. Remove the entire contact form section (lines 122-214 in current implementation)
2. Adjust the grid layout in the "Contact Info & Form" section:
   - Change from `grid-cols-1 lg:grid-cols-2` to single column or restructured layout
   - Consider full-width contact info cards or centered layout
3. Update section styling for better visual hierarchy
4. Ensure contact information cards remain prominent and easy to read

**Changes Required:**
```tsx
// BEFORE (lines 31-217):
<section className="py-20 bg-white">
  <div className="container mx-auto px-4">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        {/* Contact Form - TO BE REMOVED */}
      </div>
    </div>
  </div>
</section>

// AFTER - Option A (Centered Single Column):
<section className="py-20 bg-white">
  <div className="container mx-auto px-4">
    <div className="max-w-3xl mx-auto">
      {/* Contact Information Cards */}
    </div>
  </div>
</section>

// AFTER - Option B (Two-column grid of contact cards):
<section className="py-20 bg-white">
  <div className="container mx-auto px-4">
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Information Cards in 2x2 grid */}
      </div>
    </div>
  </div>
</section>
```

**Testing:**
- Desktop view (1920x1080): Contact info is prominent and well-spaced
- Tablet view (768x1024): Layout remains readable
- Mobile view (375x667): Cards stack properly, touch targets are adequate
- Visual hierarchy is clear
- No layout shifts or broken spacing
- Contact links (phone, email, address) are clickable and functional

**Estimated Effort:** 1 hour

---

### Task 3: Update Content Based on Live Site

**Files:**
- `app/contact/page.tsx`

**Acceptance Criteria:**
- All contact information matches live site exactly
- Any additional campuses/locations are included
- Office hours are accurate
- Hero section imagery/text matches brand
- Any missing sections from live site are added
- Metadata (title, description) is optimized

**Implementation Details:**
1. Update phone numbers, emails, addresses to match live site
2. Add any additional campus locations if present on live site
3. Update office hours if different
4. Verify hero section text and imagery alignment
5. Add any additional content sections present on live site
6. Update page metadata for SEO

**Potential Content Additions:**
- Multiple campus locations (if applicable)
- Department-specific contact information
- Social media links
- FAQ section
- Directions/parking information
- Staff directory links

**Testing:**
- All contact information is accurate
- Links open correctly (phone, email, maps)
- Hero image loads properly
- Text content is free of typos
- Metadata appears correctly in browser tab and search results

**Estimated Effort:** 2-3 hours

---

### Task 4: Enhance Visual Design and Layout

**Files:**
- `app/contact/page.tsx`
- Potentially new component files if creating reusable components

**Acceptance Criteria:**
- Visual hierarchy is improved over current implementation
- Design is consistent with other pages (about, admissions)
- Contact information is easy to scan and find
- Layout is visually appealing and modern
- Spacing and typography follow design system
- Color scheme uses CCCS brand colors (purple primary/accent)
- Icons are appropriate and enhance readability

**Implementation Details:**
1. Review design patterns from `app/about/page.tsx` and `app/admissions/page.tsx`
2. Consider layout options:
   - **Option A:** Large contact cards in 2x2 grid
   - **Option B:** Vertical stack of contact items with larger icons
   - **Option C:** Split layout with contact details and embedded map side-by-side
3. Enhance contact card design:
   - Larger, more prominent icons
   - Better visual separation between items
   - Consider hover effects for interactive elements
   - Add visual interest with subtle shadows or backgrounds
4. Improve section headings and descriptions
5. Ensure proper use of `SectionHeading` component
6. Add any additional visual elements (dividers, decorative elements)

**Design Consistency Checklist:**
- Uses `HeroSection` component with appropriate height
- Uses `SectionHeading` component for section titles
- Uses Lucide React icons (Mail, Phone, MapPin, Clock, etc.)
- Color palette: `cccs-purple-primary`, `cccs-purple-accent`, `cccs-purple-light`
- Typography: `font-heading` for headings, proper text sizes
- Spacing: `py-20` for sections, consistent padding/margins
- Responsive: Proper breakpoints (sm, md, lg)

**Testing:**
- Desktop view: Professional and polished appearance
- Tablet view: Layout adapts gracefully
- Mobile view: Touch-friendly and readable
- Visual consistency with about/admissions pages
- All interactive elements have proper hover states
- No accessibility issues (color contrast, focus states)

**Estimated Effort:** 3-4 hours

---

### Task 5: Optimize Google Maps Embed

**Files:**
- `app/contact/page.tsx` (lines 220-232)

**Acceptance Criteria:**
- Map embed uses correct location coordinates
- Map is properly sized and responsive
- Loading is optimized (lazy loading)
- Accessibility attributes are present
- Map controls work properly
- Mobile view is user-friendly

**Implementation Details:**
1. Verify the Google Maps embed URL has correct coordinates
2. Current implementation uses placeholder coordinates - update to actual location
3. Consider using multiple maps if multiple campuses exist
4. Optimize iframe attributes:
   - Ensure `loading="lazy"` is present
   - Verify `referrerPolicy="no-referrer-when-downgrade"`
   - Add proper `title` attribute for accessibility
5. Test map responsiveness on different screen sizes
6. Consider map height on different devices

**Current Map Embed (needs verification):**
```tsx
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3374.8676!2d-110.8356!3d32.2367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86d671c5e5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2s8725%20E%20Speedway%20Blvd%2C%20Tucson%2C%20AZ%2085710!5e0!3m2!1sen!2sus!4v1234567890"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="CCCS Warriors Location"
/>
```

**Testing:**
- Map loads correctly on all devices
- Location pin is accurate
- Map controls (zoom, street view) work
- Mobile users can open in Google Maps app
- Lazy loading works (doesn't block page load)
- Proper height on mobile devices (not too tall/short)

**Estimated Effort:** 1 hour

---

### Task 6: Create Playwright Test Suite for Contact Page

**Files:**
- `tests/contact.spec.ts` (new file)

**Acceptance Criteria:**
- Tests verify professional, presentable appearance
- Desktop and mobile responsiveness tests
- Contact link functionality tests
- Map embed loads correctly
- All critical elements are visible
- Tests run successfully with dev server

**Implementation Details:**
1. Create new test file: `tests/contact.spec.ts`
2. Follow patterns from `tests/homepage.spec.ts`
3. Test suite should include:
   - Page title and metadata
   - Hero section visibility
   - All contact information cards present
   - Contact links are clickable (phone, email, maps)
   - Map embed loads
   - Responsive layout (desktop, tablet, mobile)
   - No console errors
   - Proper visual appearance

**Test Cases:**
```typescript
// Desktop Tests
- Contact page loads successfully
- Hero section is visible with correct title
- Phone number is displayed and clickable
- Email address is displayed and clickable
- Physical address is displayed and clickable
- Office hours are displayed
- Google Maps iframe is present and loads
- All Lucide icons render correctly
- Layout is professional and well-spaced

// Mobile Tests (375x667)
- Contact cards stack vertically
- Touch targets are adequate size
- Text is readable without zooming
- Map is appropriately sized
- No horizontal scroll

// Tablet Tests (768x1024)
- Layout adapts appropriately
- Contact cards display in optimal grid

// Interaction Tests
- Phone link has correct tel: protocol
- Email link has correct mailto: protocol
- Address link opens Google Maps in new tab
- Map embed is interactive
```

**Testing:**
- Run test suite: `npm run test tests/contact.spec.ts`
- Verify all tests pass
- Tests accurately validate visual quality
- Tests catch potential regressions

**Estimated Effort:** 2-3 hours

---

### Task 7: Remove Unused Email API Route (Optional Cleanup)

**Files:**
- `app/api/send-email/route.ts`

**Acceptance Criteria:**
- If email API is not used elsewhere, remove the route
- Remove Resend dependency if not needed
- Update environment variable documentation
- No broken imports or references

**Implementation Details:**
1. Search codebase for usage of `/api/send-email` endpoint
2. If only used by removed contact form, delete the file
3. Check if Resend is used elsewhere
4. If not needed:
   - Remove `resend` from package.json dependencies
   - Remove `RESEND_API_KEY` from environment variables documentation
   - Update README/CLAUDE.md if it mentions email functionality
5. If email functionality is needed in future, document the decision

**Testing:**
- Build succeeds: `npm run build`
- No import errors
- Application runs without issues
- Environment variables are updated appropriately

**Estimated Effort:** 30 minutes - 1 hour

---

## Summary of Changes

### Files to Modify
1. `app/contact/page.tsx` - Major updates (remove form, update content, enhance design)
2. `tests/contact.spec.ts` - New file (create test suite)
3. `app/api/send-email/route.ts` - Potential deletion (if not used elsewhere)
4. `package.json` - Potential update (remove resend if unused)

### Files to Reference
- `app/about/page.tsx` - Design patterns and component usage
- `app/admissions/page.tsx` - Layout inspiration
- `components/ui/hero-section.tsx` - Hero component usage
- `components/ui/section-heading.tsx` - Section heading component
- `tests/homepage.spec.ts` - Test pattern reference

---

## Total Effort Estimate

| Task | Estimated Effort | Priority |
|------|------------------|----------|
| Task 1: Scrape Live Site Content | 1-2 hours | High |
| Task 2: Remove Contact Form | 1 hour | High |
| Task 3: Update Content | 2-3 hours | High |
| Task 4: Enhance Visual Design | 3-4 hours | Medium |
| Task 5: Optimize Maps Embed | 1 hour | Medium |
| Task 6: Create Test Suite | 2-3 hours | High |
| Task 7: Remove Email API (Optional) | 0.5-1 hour | Low |

**Total Estimated Effort:** 10.5 - 14 hours

---

## Implementation Order

1. **Task 1** - Scrape and document live site content (prerequisite for other tasks)
2. **Task 2** - Remove contact form (quick win, unblocks layout work)
3. **Task 3** - Update content based on live site (core requirement)
4. **Task 4** - Enhance visual design (improves user experience)
5. **Task 5** - Optimize maps embed (polish)
6. **Task 6** - Create test suite (validation and regression prevention)
7. **Task 7** - Remove email API if unused (cleanup)

---

## Risk Assessment

### Low Risk
- Removing contact form (clear requirement)
- Updating contact information (straightforward content change)
- Creating test suite (no production impact)

### Medium Risk
- Design enhancements (subjective, may need client feedback)
- Maps embed optimization (need to verify correct coordinates)

### Mitigation Strategies
1. **Design approval:** Create mockups or get client feedback before major visual changes
2. **Content verification:** Double-check all contact information with client
3. **Progressive implementation:** Complete high-priority tasks first, iterate on design
4. **Testing:** Comprehensive Playwright tests to catch regressions

---

## Success Criteria

✅ Contact form is completely removed
✅ All contact information is accurate and matches live site
✅ Page design is visually improved with better hierarchy
✅ Layout is fully responsive (desktop, tablet, mobile)
✅ Design is consistent with other pages (about, admissions)
✅ Google Maps embed is functional and optimized
✅ All Playwright tests pass
✅ No console errors or accessibility issues
✅ Page loads quickly and performs well
✅ Contact links (phone, email, maps) are functional

---

## Notes

- The contact page already exists, so this is primarily a refinement task
- Main focus is removing the form and enhancing the design
- Consider checking with client about whether they want to keep the email API route for future use
- The existing implementation already follows the correct component patterns (HeroSection, SectionHeading, etc.)
- Consider whether multiple campuses need to be shown (Elementary vs Jr/High School locations)
