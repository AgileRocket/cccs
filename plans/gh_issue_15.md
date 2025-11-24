# Implementation Plan: GitHub Issue #15

**Issue**: Build 'Get to Know Us' Page
**Status**: Ready for Implementation
**Priority**: Medium
**Estimated Total Effort**: 4-6 hours

---

## Overview

Build an interactive "Get to Know Us" page featuring teacher profiles with placeholder images. Each teacher card opens a dialog for detailed information (content to be added later).

**Design Reference**: 6484px tall page mockup (attached to issue)
**Route**: `/about/get-to-know-us`
**Pattern**: Follows existing CCCS page structure (HeroSection → Content → CTA)

---

## Task Breakdown

### Task 1: Create Teacher Data Structure

**Files**:
- `lib/people-data.ts` (NEW)

**Acceptance Criteria**:
- [ ] TypeScript interface `Teacher` with fields: id, name, role, image, schoolLevel, bio (optional)
- [ ] Export `teachers` array with 6-8 placeholder teacher entries
- [ ] Helper function `getTeachersBySchool(level: string)` implemented
- [ ] All fields properly typed
- [ ] Data structure supports future expansion (bio, education, specialties)

**Tests**:
- None required (data file)

**Estimated Effort**: 30 minutes

---

### Task 2: Build TeacherCard Component

**Files**:
- `components/ui/teacher-card.tsx` (NEW)

**Acceptance Criteria**:
- [ ] Component accepts props: id, name, role, image, onClick
- [ ] Displays teacher image with object-cover and rounded styling
- [ ] Shows teacher name and role in overlay
- [ ] Full card is clickable button using shadcn Button component
- [ ] Hover state: subtle shadow increase + image zoom effect
- [ ] Responsive: maintains aspect ratio on all screen sizes
- [ ] Accessible: proper ARIA labels and keyboard navigation
- [ ] Uses CCCS purple theme colors for overlay/text

**Tests**:
- Playwright test: Card renders with all content visible
- Playwright test: Card is clickable
- Playwright test: Hover states work
- Playwright test: Keyboard accessible (Tab, Enter)

**Estimated Effort**: 1-1.5 hours

---

### Task 3: Build TeacherDialog Component

**Files**:
- `components/ui/teacher-dialog.tsx` (NEW)

**Acceptance Criteria**:
- [ ] Component uses shadcn Dialog primitives (Dialog, DialogContent, DialogHeader, DialogTitle)
- [ ] Accepts props: isOpen, onOpenChange, teacher object
- [ ] Displays teacher image (larger size than card)
- [ ] Displays teacher name, role, and bio (if available)
- [ ] Prepared structure for future fields (education, specialties, years)
- [ ] Close button functional
- [ ] Responsive: scales properly on mobile, tablet, desktop
- [ ] Accessible: focus trap, ESC key closes, proper ARIA roles

**Tests**:
- Playwright test: Dialog opens when triggered
- Playwright test: Dialog displays correct teacher data
- Playwright test: Close button works
- Playwright test: ESC key closes dialog
- Playwright test: Focus returns to trigger button on close
- Playwright test: Responsive on mobile viewport

**Estimated Effort**: 1-1.5 hours

---

### Task 4: Build TeacherGrid Component

**Files**:
- `app/about/get-to-know-us/_components/teacher-grid.tsx` (NEW)

**Acceptance Criteria**:
- [ ] Client component ("use client")
- [ ] Manages dialog state (selectedTeacher, isDialogOpen)
- [ ] Renders grid of TeacherCard components
- [ ] Grid responsive: 1 col (mobile), 2 cols (tablet), 3 cols (desktop)
- [ ] Opens TeacherDialog with selected teacher on card click
- [ ] Optional: Organizes teachers by school level (Elementary, Jr High, High School)
- [ ] Uses container/max-width pattern from existing pages

**Tests**:
- Playwright test: Grid renders all teacher cards
- Playwright test: Click card opens dialog with correct teacher
- Playwright test: Grid is responsive (1/2/3 columns)
- Playwright test: Multiple card clicks work correctly

**Estimated Effort**: 1 hour

---

### Task 5: Build Main Page

**Files**:
- `app/about/get-to-know-us/page.tsx` (NEW)
- `app/about/get-to-know-us/metadata.ts` (optional metadata export)

**Acceptance Criteria**:
- [ ] Page includes Next.js Metadata export (title, description)
- [ ] HeroSection with appropriate background image
- [ ] H1 heading: "Get to Know Us" or "Meet Our Teachers"
- [ ] SectionHeading for teacher grid section
- [ ] TeacherGrid component integrated
- [ ] Optional: CTA section linking to /contact or /admissions/apply
- [ ] Follows existing CCCS page structure and styling
- [ ] Server component (default)

**Tests**:
- Playwright test: Page loads without errors
- Playwright test: Page has correct title metadata
- Playwright test: HeroSection visible
- Playwright test: Teacher grid visible
- Playwright test: All sections render correctly

**Estimated Effort**: 1 hour

---

### Task 6: Collect Placeholder Images

**Files**:
- `public/about/teachers/placeholder-1.jpg` through `placeholder-8.jpg` (NEW)

**Acceptance Criteria**:
- [ ] 6-8 placeholder teacher images added to public/about/teachers/
- [ ] Images are optimized (compressed, web-friendly format)
- [ ] Consistent aspect ratio (e.g., 4:5 portrait or 1:1 square)
- [ ] Recommended size: 400x500px or 600x600px
- [ ] Image names match references in lib/people-data.ts
- [ ] Professional, appropriate placeholder images

**Tests**:
- Playwright test: All images load without 404 errors
- Visual test: Images display correctly in cards

**Estimated Effort**: 30 minutes

---

### Task 7: Update Navigation

**Files**:
- `components/layout/header.tsx` (MODIFY - update navigation link)
- `app/page.tsx` (MODIFY - line 59, update CTA button href)

**Acceptance Criteria**:
- [ ] Homepage CTA "Get to Know Us" button links to `/about/get-to-know-us`
- [ ] Optional: Add "Get to Know Us" to main navigation menu
- [ ] Links are accessible and keyboard navigable
- [ ] Active state styling works if applicable

**Tests**:
- Playwright test: Homepage CTA button links to correct page
- Playwright test: Navigation link works (if added)
- Playwright test: Clicking link navigates to new page

**Estimated Effort**: 15 minutes

---

### Task 8: Responsive Design & Polish

**Files**:
- All component files (refinements)
- `app/globals.css` (if custom animations needed)

**Acceptance Criteria**:
- [ ] Mobile (375px): Single column grid, touch-friendly buttons
- [ ] Tablet (768px): Two column grid
- [ ] Desktop (1200px+): Three column grid
- [ ] Cards maintain consistent aspect ratio
- [ ] Dialog scrolls properly on small screens
- [ ] Animations smooth (60fps)
- [ ] Hover states disabled on touch devices
- [ ] Loading states handled gracefully

**Tests**:
- Playwright test: Mobile viewport (iPhone 12)
- Playwright test: Tablet viewport (iPad)
- Playwright test: Desktop viewport (1920px)
- Playwright test: Cards stack/grid properly at each breakpoint
- Playwright test: Dialog scrollable on small screens

**Estimated Effort**: 1-1.5 hours

---

### Task 9: Accessibility Audit

**Files**:
- All components (review and fix)

**Acceptance Criteria**:
- [ ] All interactive elements keyboard accessible
- [ ] Focus indicators visible
- [ ] ARIA labels on card buttons ("View [Teacher Name]'s profile")
- [ ] Dialog has proper aria-labelledby and aria-describedby
- [ ] Color contrast meets WCAG 2.1 AA standards
- [ ] Screen reader announces dialog state changes
- [ ] Tab order logical
- [ ] Focus trap working in dialog

**Tests**:
- Playwright test: Keyboard navigation works (Tab, Enter, ESC)
- Playwright test: Focus indicators visible
- Manual test: Screen reader test (VoiceOver/NVDA)
- Automated: Lighthouse accessibility score 95+

**Estimated Effort**: 30 minutes

---

### Task 10: Create Playwright Tests

**Files**:
- `tests/get-to-know-us.spec.ts` (NEW)

**Acceptance Criteria**:
- [ ] Test file follows existing pattern (see tests/contact.spec.ts)
- [ ] Desktop Chrome tests (12+ test cases)
- [ ] Mobile viewport tests (6+ test cases)
- [ ] All acceptance criteria from tasks 1-9 covered
- [ ] Tests run without errors
- [ ] Tests pass on CI/CD pipeline

**Test Cases**:
1. Page loads without errors
2. Page has correct metadata/title
3. HeroSection visible
4. All teacher cards render
5. Teacher cards clickable
6. Dialog opens with correct teacher
7. Dialog close button works
8. ESC key closes dialog
9. Responsive: mobile 1 column
10. Responsive: tablet 2 columns
11. Responsive: desktop 3 columns
12. Images load without 404
13. Keyboard navigation works
14. Focus trap in dialog
15. Console has no errors

**Estimated Effort**: 1 hour

---

## Summary

### Files Created (7 new files)
1. `lib/people-data.ts`
2. `components/ui/teacher-card.tsx`
3. `components/ui/teacher-dialog.tsx`
4. `app/about/get-to-know-us/_components/teacher-grid.tsx`
5. `app/about/get-to-know-us/page.tsx`
6. `public/about/teachers/placeholder-[1-8].jpg`
7. `tests/get-to-know-us.spec.ts`

### Files Modified (2 files)
1. `app/page.tsx` (line 59 - update CTA href)
2. `components/layout/header.tsx` (optional - add nav link)

### Total Effort by Phase
- **Setup & Data**: 30 min (Task 1)
- **Components**: 3-4 hours (Tasks 2-4)
- **Integration**: 1.5 hours (Tasks 5-7)
- **Polish**: 2 hours (Tasks 8-9)
- **Testing**: 1 hour (Task 10)

**Total: 4-6 hours**

### Risk Assessment
- **Risk Level**: LOW
- **Blockers**: None identified
- **Dependencies**: All required components already installed
- **Complexity**: Moderate (standard CRUD + dialog pattern)

### Success Criteria
- [ ] Page accessible at `/about/get-to-know-us`
- [ ] 6-8 teacher cards displayed in responsive grid
- [ ] Clicking card opens dialog with teacher info
- [ ] All Playwright tests passing (15+ test cases)
- [ ] Mobile, tablet, desktop responsive
- [ ] Lighthouse score: Performance 85+, Accessibility 95+
- [ ] No console errors or warnings
- [ ] Follows CCCS design system (purple theme, fonts, spacing)

---

## Notes

### Future Enhancements (Not in Scope)
- CMS integration for teacher data
- Real teacher bios and photos
- Search/filter functionality
- Pagination for large teacher lists
- Teacher profile pages (individual routes)

### References
- **Similar Page**: `app/about/page.tsx`
- **Dialog Pattern**: `components/ui/dialog.tsx`
- **Test Pattern**: `tests/contact.spec.ts`
- **Responsive Grid**: `app/admissions/scholarships/page.tsx`

### Technical Constraints
- Next.js 15 App Router (Server Components default)
- Tailwind CSS v4
- Shadcn UI (New York style)
- Cloudflare Workers deployment (no Node.js APIs)
- Lucide React icons only
