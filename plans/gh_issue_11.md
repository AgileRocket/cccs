# GitHub Issue #11: Build Scholarships Page

## Overview
Build `/scholarships` page using the same layout as `/apply` page. Reference content from live site at `https://cccswarriors.org/admissions/scholarships`.

---

## Task 1: Create Scholarships Page Structure

**Files:**
- `app/admissions/scholarships/page.tsx` (new)

**Acceptance Criteria:**
- [ ] Page renders at `/admissions/scholarships`
- [ ] Uses same hero layout as `/apply` page (purple background, centered title, hero image)
- [ ] Hero image uses `scholarships.jpg` from `/public/graphics/photos/scholarships_files/`
- [ ] Includes metadata for SEO (title, description, openGraph)
- [ ] "Scholarships Made Simple" tagline in pill/rounded container

**Tests:**
- Page loads without errors
- Hero section displays correctly on desktop/mobile
- Metadata is correct

**Effort:** Small

---

## Task 2: Create Scholarship Content Sections

**Files:**
- `app/admissions/scholarships/_components/scholarship-info.tsx` (new)

**Acceptance Criteria:**
- [ ] Section explaining scholarship overview
- [ ] Required: approved enrollment status for applying
- [ ] CCS Tuition Organization info (converts donations to scholarships)
- [ ] Foundation scholarships via Arizona Corporate Income Tuition Tax Credit
- [ ] Clean card-based or accordion layout for each scholarship type

**Tests:**
- Content sections render correctly
- Responsive on all devices
- Text is readable and accessible

**Effort:** Medium

---

## Task 3: Add Scholarship Provider Cards/Links

**Files:**
- `app/admissions/scholarships/_components/scholarship-providers.tsx` (new)

**Acceptance Criteria:**
- [ ] Cards for each scholarship provider:
  - CCS Tuition Organization
  - Foundation (Arizona Corporate Tax Credit)
- [ ] External links to apply for scholarships
- [ ] Visual icons/images for each provider (use images from `scholarships_files/`)

**Tests:**
- Cards display provider information
- Links work and open in new tabs
- Hover states work correctly

**Effort:** Medium

---

## Task 4: Reuse Photo Ticker Component

**Files:**
- `app/admissions/scholarships/page.tsx`
- Potentially share `app/admissions/apply/_components/shared/photo-ticker.tsx`

**Acceptance Criteria:**
- [ ] Photo ticker displays between hero and content sections (same as /apply)
- [ ] Component is either reused or properly shared between pages

**Tests:**
- Ticker animates correctly
- Images load without errors

**Effort:** Small

---

## Task 5: Add CTA Section

**Files:**
- `app/admissions/scholarships/_components/scholarship-cta.tsx` (new)

**Acceptance Criteria:**
- [ ] Clear call-to-action for applying
- [ ] Link to `/admissions/apply` for enrollment
- [ ] Contact info for scholarship questions

**Tests:**
- CTA buttons navigate correctly
- Section is visually prominent

**Effort:** Small

---

## Task 6: Create Playwright Tests

**Files:**
- `tests/scholarships.spec.ts` (new)

**Acceptance Criteria:**
- [ ] Page loads successfully
- [ ] Hero section visible
- [ ] Scholarship info sections visible
- [ ] Responsive tests (Desktop Chrome, Mobile Chrome, Mobile Safari)
- [ ] Links functional

**Tests:** N/A (this IS the test task)

**Effort:** Small

---

## Summary

| Task | Effort | Priority |
|------|--------|----------|
| 1. Create Page Structure | Small | High |
| 2. Scholarship Content Sections | Medium | High |
| 3. Provider Cards/Links | Medium | Medium |
| 4. Photo Ticker Integration | Small | Medium |
| 5. CTA Section | Small | Low |
| 6. Playwright Tests | Small | High |

**Total Estimated Effort:** Medium-Large (comparable to Apply page)

## Reference Files
- Layout reference: `app/admissions/apply/page.tsx`
- Shared components: `app/admissions/apply/_components/shared/photo-ticker.tsx`
- Images: `/public/graphics/photos/scholarships_files/`
- Live reference: https://cccswarriors.org/admissions/scholarships
