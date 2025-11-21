# Apply Page - Implementation Plan

## Executive Summary

GitHub Issue #9 requires building an improved Apply page with a smooth, non-choppy 6-step application process feature. This document provides a concrete implementation plan using shadcn/ui components.

## Problem Statement

**Current Issues**:
- Static 3-step "What Happens Next?" section (needs to be 6 steps)
- Native HTML form inputs (inconsistent with design system)
- No smooth transitions or animations
- Old version was choppy and needs improvement
- Missing visual progress indicators

**Goals**:
- Match the layout screenshot from GitHub issue
- Create smooth, professional 6-step application process
- Use shadcn/ui components for consistency
- Maintain mobile responsiveness
- Improve user experience with clear progress tracking

---

## Required Shadcn Components

### High Priority (Core Functionality)
1. **Tabs** - Main component for 6-step navigation
2. **Card** - Container for steps and form sections
3. **Select** - Replace native dropdowns (grade, start date)

### Medium Priority (Enhanced UX)
4. **Badge** - Step number indicators
5. **Progress** - Visual progress bar
6. **Accordion** - Mobile-friendly alternative to tabs

### Low Priority (Polish)
7. **Separator** - Visual section dividers
8. **Skeleton** - Loading states
9. **ScrollArea** - Smooth scrolling optimization

### Already Installed
- Button ✓
- Input ✓
- Textarea ✓
- Form ✓
- Alert ✓
- Label ✓

---

## Installation Command

```bash
npx shadcn@latest add tabs card badge progress select separator accordion skeleton scroll-area
```

---

## Implementation Phases

### Phase 1: Setup & Dependencies (30 minutes)
**Tasks**:
1. Install shadcn components (9 components)
2. Verify components render in isolation
3. Create application data structure file
4. Set up Zod validation schema

**Files to Create**:
- `/lib/application-data.ts` - Step content and configuration
- `/lib/schemas/application-schema.ts` - Zod validation

**Success Criteria**:
- All components install without errors
- Can import and render each component
- Data structure matches requirements

---

### Phase 2: Build 6-Step Feature (2-3 hours)
**Tasks**:
1. Create reusable step components
2. Implement Tabs component with 6 steps
3. Add Progress indicator
4. Implement smooth transitions (CSS animations)
5. Add Next/Previous navigation
6. Track step completion state

**Files to Create/Modify**:
- `/components/apply/application-steps.tsx` - Main 6-step component
- `/components/apply/step-card.tsx` - Individual step display
- `/app/admissions/apply/page.tsx` - Integrate new component

**Key Features**:
```tsx
// State management
const [currentStep, setCurrentStep] = useState(1);
const [highestStepReached, setHighestStepReached] = useState(1);
const [completedSteps, setCompletedSteps] = useState<number[]>([]);

// Smooth transitions
- Fade-in animations (0.3s cubic-bezier)
- Progress bar animation (0.5s ease)
- No layout shifts
- GPU-accelerated transforms
```

**Success Criteria**:
- All 6 steps display with placeholder content
- Smooth transitions between steps (no choppiness)
- Progress bar updates correctly
- Navigation works (Next/Previous, tab clicks)
- Responsive on all devices

---

### Phase 3: Refactor Application Form (2 hours)
**Tasks**:
1. Integrate React Hook Form
2. Replace native inputs with shadcn components
3. Replace selects with shadcn Select
4. Add Zod validation
5. Improve error message display
6. Add loading states

**Components to Replace**:
```tsx
// Before: Native HTML
<input type="text" name="parentFirstName" required />
<select name="studentGrade" required>...</select>

// After: Shadcn + React Hook Form
<FormField
  control={form.control}
  name="parentFirstName"
  render={({ field }) => (
    <FormItem>
      <FormLabel>First Name *</FormLabel>
      <FormControl>
        <Input {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>

<FormField
  control={form.control}
  name="studentGrade"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Grade *</FormLabel>
      <Select onValueChange={field.onChange} defaultValue={field.value}>
        <FormControl>
          <SelectTrigger>
            <SelectValue placeholder="Select Grade" />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          <SelectItem value="K">Kindergarten</SelectItem>
          {/* ... */}
        </SelectContent>
      </Select>
      <FormMessage />
    </FormItem>
  )}
/>
```

**Success Criteria**:
- All form fields use shadcn components
- Validation works on all fields
- Error messages display correctly
- Form submits successfully
- Loading state shows during submission

---

### Phase 4: Polish & Animations (1-2 hours)
**Tasks**:
1. Add CSS animations for smoothness
2. Implement hover effects
3. Add loading skeletons
4. Optimize images (Next.js Image component)
5. Add micro-interactions
6. Fine-tune responsive behavior

**Animation Specifications**:
```css
/* globals.css additions */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.tab-content-enter {
  animation: fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.step-card {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.step-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(67, 39, 74, 0.12);
}
```

**Success Criteria**:
- 60fps animations (verified in DevTools)
- No janky transitions
- Smooth hover effects
- Loading states implemented
- Images optimized

---

### Phase 5: Testing & Accessibility (2 hours)
**Tasks**:
1. Write Playwright tests
2. Test keyboard navigation
3. Screen reader testing
4. Color contrast validation
5. Mobile device testing
6. Performance audit

**Test Checklist**:
- [ ] Keyboard navigation (Tab, Arrow keys, Enter)
- [ ] Screen reader compatibility (VoiceOver, NVDA)
- [ ] Focus management
- [ ] WCAG 2.1 AA compliance
- [ ] Desktop Chrome (full flow)
- [ ] Mobile Chrome (Pixel 5)
- [ ] Mobile Safari (iPhone 12)
- [ ] Lighthouse score ≥ 90

**Success Criteria**:
- All tests pass
- No accessibility violations
- Works on all tested devices
- Performance benchmarks met

---

## File Structure

```
project-root/
├── app/
│   └── admissions/
│       └── apply/
│           └── page.tsx (refactored with shadcn)
│
├── components/
│   ├── ui/ (shadcn components)
│   │   ├── tabs.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── progress.tsx
│   │   ├── select.tsx
│   │   ├── separator.tsx
│   │   ├── accordion.tsx
│   │   ├── skeleton.tsx
│   │   └── scroll-area.tsx
│   │
│   └── apply/
│       ├── application-steps.tsx (NEW - 6-step feature)
│       ├── step-card.tsx (NEW - individual step)
│       └── application-form.tsx (NEW - refactored form)
│
├── lib/
│   ├── application-data.ts (NEW - step content)
│   └── schemas/
│       └── application-schema.ts (NEW - Zod validation)
│
└── design-docs/
    └── apply-page/
        ├── requirements.md
        ├── component-mapping.md
        └── IMPLEMENTATION_PLAN.md (this file)
```

---

## Code Snippets

### 1. Application Data Structure

**File**: `/lib/application-data.ts`

```typescript
export interface ApplicationStep {
  id: number;
  title: string;
  description: string;
  image: string;
  content: string;
  icon?: string;
}

export const applicationSteps: ApplicationStep[] = [
  {
    id: 1,
    title: "Learn About CCCS",
    description: "Discover our mission, values, and Christ-centered approach to education.",
    image: "/apply/placeholder-step-1.jpg",
    content: "Explore our website to learn about our devotional, relational, missional, and reproducible approach to Christian education. Watch videos, read testimonials, and discover what makes CCCS Warriors special.",
    icon: "BookOpen"
  },
  {
    id: 2,
    title: "Schedule a Campus Visit",
    description: "Experience our campus firsthand and meet our dedicated faculty.",
    image: "/apply/placeholder-step-2.jpg",
    content: "Call us at (520) 731-2100 to schedule a personalized tour during school hours. Walk through our classrooms, see our facilities, and meet teachers who are passionate about Christ-centered education.",
    icon: "Calendar"
  },
  {
    id: 3,
    title: "Submit Your Application",
    description: "Complete the online application form with student and family information.",
    image: "/apply/placeholder-step-3.jpg",
    content: "Fill out our comprehensive application form below. Provide parent/guardian information, student details, and tell us about your family's educational goals and faith journey.",
    icon: "ClipboardList"
  },
  {
    id: 4,
    title: "Family Interview",
    description: "Meet with our admissions team to discuss your family's vision and goals.",
    image: "/apply/placeholder-step-4.jpg",
    content: "We'll contact you within 1-2 business days to schedule a family interview. This is an opportunity for us to get to know your family, answer questions, and ensure CCCS is the right fit.",
    icon: "Users"
  },
  {
    id: 5,
    title: "Application Review",
    description: "Our team reviews your application and conducts any necessary assessments.",
    image: "/apply/placeholder-step-5.jpg",
    content: "Our admissions team carefully reviews each application, considering academic records, faith commitment, and family alignment with our mission. Additional assessments may be scheduled if needed.",
    icon: "FileCheck"
  },
  {
    id: 6,
    title: "Welcome to CCCS!",
    description: "Complete enrollment and join the CCCS Warriors family!",
    image: "/apply/placeholder-step-6.jpg",
    content: "Once accepted, we'll guide you through the enrollment process, including registration, tuition details, uniforms, and orientation. Welcome to the Warriors family!",
    icon: "PartyPopper"
  }
];
```

---

### 2. Zod Validation Schema

**File**: `/lib/schemas/application-schema.ts`

```typescript
import * as z from "zod";

export const applicationFormSchema = z.object({
  // Parent/Guardian Information
  parentFirstName: z.string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "First name can only contain letters, spaces, hyphens, and apostrophes"),

  parentLastName: z.string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name can only contain letters, spaces, hyphens, and apostrophes"),

  email: z.string()
    .email("Please enter a valid email address")
    .min(1, "Email is required"),

  phone: z.string()
    .regex(
      /^\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})$/,
      "Please enter a valid phone number (e.g., 520-731-2100)"
    ),

  // Student Information
  studentFirstName: z.string()
    .min(2, "Student first name must be at least 2 characters")
    .max(50, "Student first name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "First name can only contain letters, spaces, hyphens, and apostrophes"),

  studentLastName: z.string()
    .min(2, "Student last name must be at least 2 characters")
    .max(50, "Student last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name can only contain letters, spaces, hyphens, and apostrophes"),

  studentGrade: z.string()
    .min(1, "Please select a grade"),

  studentAge: z.coerce.number()
    .min(4, "Student must be at least 4 years old")
    .max(19, "Student must be under 19 years old"),

  // Additional Information
  startDate: z.string()
    .min(1, "Please select a desired start date"),

  howDidYouHear: z.string().optional(),

  message: z.string()
    .max(500, "Message must be less than 500 characters")
    .optional(),
});

export type ApplicationFormData = z.infer<typeof applicationFormSchema>;
```

---

### 3. Main Apply Page Structure

**File**: `/app/admissions/apply/page.tsx` (skeleton)

```tsx
"use client";

import { useState } from "react";
import { ApplicationSteps } from "@/components/apply/application-steps";
import { ApplicationForm } from "@/components/apply/application-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function ApplyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Apply to CCCS Warriors
            </h1>
            <p className="text-xl md:text-2xl">
              Take the first step toward a Christ-centered education
            </p>
          </div>
        </div>
      </section>

      {/* Campus Tour CTA */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-none shadow-xl">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-3xl font-heading">Schedule a Campus Tour</CardTitle>
                <CardDescription className="text-lg">
                  We'd love to show you around! Experience our classrooms, meet our teachers,
                  and see what makes CCCS Warriors special.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-lg">
                  Call us at{" "}
                  <a href="tel:5207312100" className="text-cccs-purple-accent hover:underline font-semibold">
                    (520) 731-2100
                  </a>{" "}
                  to schedule your personalized campus tour.
                </p>
                <CTAButton href="tel:5207312100" variant="primary" size="lg">
                  Call to Schedule Tour
                </CTAButton>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 6-Step Application Process - NEW FEATURE */}
      <ApplicationSteps />

      {/* Application Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <ApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
```

---

## Key Design Decisions

### Why Tabs over Stepper?
**Chosen**: Tabs component
**Alternative**: Custom stepper component

**Reasoning**:
1. Tabs provides built-in smooth transitions
2. Accessible by default (ARIA attributes)
3. Keyboard navigation out of the box
4. Consistent with shadcn design patterns
5. Easy to customize with Progress component
6. Less code to maintain

### Why Card for everything?
**Reasoning**:
1. Consistent visual hierarchy
2. Built-in shadow and border utilities
3. Semantic structure (Header, Content, Footer)
4. Responsive by default
5. Matches existing design system

### Mobile Strategy: Tabs or Accordion?
**Decision**: Show Tabs on tablet+, Accordion on mobile

**Reasoning**:
1. Tabs work well with horizontal space (tablet/desktop)
2. Accordion better for small screens (vertical stacking)
3. Both provide smooth animations
4. Maintain functionality across devices
5. Progressive enhancement approach

---

## Performance Targets

| Metric | Target | Current | Notes |
|--------|--------|---------|-------|
| First Contentful Paint | < 1.5s | TBD | Measure after implementation |
| Largest Contentful Paint | < 2.5s | TBD | Optimize images |
| Time to Interactive | < 3.0s | TBD | Minimize JS bundle |
| Cumulative Layout Shift | < 0.1 | TBD | Reserve space for images |
| Lighthouse Performance | ≥ 90 | TBD | Run audit after completion |
| Animation Frame Rate | 60fps | TBD | Check DevTools Performance |

---

## Risk Mitigation

### Risk 1: Choppy Animations
**Mitigation**:
- Use CSS transforms (GPU-accelerated)
- Avoid animating expensive properties (width/height)
- Use `will-change` sparingly
- Test on low-end devices
- Implement fallback animations

### Risk 2: Form Complexity
**Mitigation**:
- Break into smaller components
- Use React Hook Form for performance
- Implement proper error boundaries
- Add loading states
- Test with various input combinations

### Risk 3: Mobile UX
**Mitigation**:
- Test on real devices (not just emulators)
- Implement touch-friendly targets (min 44x44px)
- Use Accordion alternative for small screens
- Optimize image sizes
- Test with slow network conditions

### Risk 4: Accessibility Issues
**Mitigation**:
- Follow WCAG 2.1 AA guidelines
- Test with keyboard only
- Use screen readers (VoiceOver, NVDA)
- Validate color contrast
- Add proper ARIA labels
- Implement focus management

---

## Success Criteria

### Functional Requirements
- ✅ All 6 steps display with content
- ✅ Smooth transitions between steps (no choppiness)
- ✅ Progress indicator updates correctly
- ✅ Form validation works on all fields
- ✅ Form submits successfully
- ✅ Success/error messages display properly
- ✅ Navigation works (Next/Previous, tabs)

### Non-Functional Requirements
- ✅ Lighthouse Performance Score ≥ 90
- ✅ WCAG 2.1 AA compliant
- ✅ 60fps animations verified
- ✅ Works on Chrome Desktop, Mobile Chrome (Pixel 5), Mobile Safari (iPhone 12)
- ✅ All Playwright tests pass
- ✅ No console errors or warnings

### User Experience
- ✅ Clear visual feedback for all interactions
- ✅ Intuitive navigation between steps
- ✅ Helpful error messages
- ✅ Professional, polished appearance
- ✅ Fast and responsive

---

## Timeline Estimate

| Phase | Duration | Dependencies |
|-------|----------|--------------|
| Phase 1: Setup | 30 min | None |
| Phase 2: 6-Step Feature | 2-3 hours | Phase 1 |
| Phase 3: Form Refactor | 2 hours | Phase 1 |
| Phase 4: Polish | 1-2 hours | Phase 2, 3 |
| Phase 5: Testing | 2 hours | Phase 4 |
| **Total** | **7.5-9.5 hours** | - |

---

## Next Steps

1. **Review this plan** with stakeholders
2. **Gather actual content** for 6 steps (images, text)
3. **Install shadcn components** (Phase 1)
4. **Start implementation** following phases
5. **Test continuously** during development
6. **Deploy to staging** for review
7. **Production deployment** after approval

---

## Questions for Stakeholder

1. Do you have actual content (images/text) for the 6 steps, or should we proceed with placeholders?
2. Should users be able to jump to any step, or navigate sequentially only?
3. Do we need to track analytics for step navigation?
4. Should form data persist across page refreshes (localStorage)?
5. Is there a specific date/deadline for this feature?
6. Do you want a "Save Draft" feature for the application form?

---

## References

- **GitHub Issue**: #9 - Build Apply Page
- **Shadcn Documentation**: https://ui.shadcn.com/
- **React Hook Form**: https://react-hook-form.com/
- **Zod Validation**: https://zod.dev/
- **WCAG Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/
- **Project CLAUDE.md**: `/Users/keithkowalski/projects/cccs/CLAUDE.md`

---

Generated: 2025-11-20
Author: Claude Code (Shadcn Requirements Analyzer)
