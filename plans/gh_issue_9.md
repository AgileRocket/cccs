# Implementation Plan: GitHub Issue #9 - Build Apply Page

## Executive Summary

**Objective:** Transform the Apply page (`app/admissions/apply/page.tsx`) from a basic form into a polished, interactive 6-step application journey with smooth animations (60fps), React Hook Form + Zod validation, and 9 new Shadcn UI components.

**Current State:**
- Basic HTML form with manual state management
- 3-step "What Happens Next" section (static cards)
- No form validation beyond HTML5 required attributes
- Direct FormData submission without type safety

**Target State:**
- Interactive 6-step process with smooth tab/accordion navigation
- React Hook Form + Zod validation with real-time feedback
- 60fps animations across all devices (Desktop, Tablet, Mobile)
- 9 new Shadcn UI components integrated
- Enhanced UX with progress indicators and visual feedback

**Total Estimated Effort:** 18-22 hours

---

## Phase 1: Setup & Dependencies

### Task 1.1: Install Required Shadcn UI Components

**Description:** Add 9 new Shadcn UI components needed for the enhanced Apply page

**Files Affected:**
- `components/ui/tabs.tsx` (new)
- `components/ui/accordion.tsx` (new)
- `components/ui/card.tsx` (new)
- `components/ui/badge.tsx` (new)
- `components/ui/select.tsx` (new)
- `components/ui/progress.tsx` (new)
- `components/ui/separator.tsx` (new)
- `components/ui/radio-group.tsx` (new)
- `components/ui/checkbox.tsx` (new)

**Commands:**
```bash
npx shadcn@latest add tabs
npx shadcn@latest add accordion
npx shadcn@latest add card
npx shadcn@latest add badge
npx shadcn@latest add select
npx shadcn@latest add progress
npx shadcn@latest add separator
npx shadcn@latest add radio-group
npx shadcn@latest add checkbox
```

**Acceptance Criteria:**
- [ ] All 9 components installed in `components/ui/`
- [ ] Components follow New York style variant
- [ ] No TypeScript errors in component files
- [ ] Components use Lucide React icons (no other icon libraries)

**Tests Required:**
- Manual verification: Import each component in test file and verify no errors
- Visual check: Each component renders with neutral color scheme

**Estimated Effort:** 0.5 hours

---

### Task 1.2: Verify Dependencies

**Description:** Ensure all required npm packages are installed and compatible

**Files Affected:**
- `package.json` (verification only)

**Dependencies to Verify:**
- ✅ `react-hook-form: ^7.66.1` (already installed)
- ✅ `@hookform/resolvers: ^5.2.2` (already installed)
- ✅ `zod: ^4.1.12` (already installed)
- ✅ `lucide-react: ^0.554.0` (already installed)

**Acceptance Criteria:**
- [ ] All dependencies present in package.json
- [ ] No version conflicts
- [ ] `npm install` runs without errors

**Tests Required:**
- Run `npm install` and verify no errors
- Run `npm run build` and verify no dependency errors

**Estimated Effort:** 0.25 hours

---

## Phase 2: Build 6-Step Application Journey Component

### Task 2.1: Create Application Process Tabs Component

**Description:** Build smooth, interactive 6-step journey using Shadcn Tabs with progress indicator

**Files Affected:**
- `components/application/application-journey.tsx` (new)
- `components/application/step-content.tsx` (new)
- `lib/application-steps-data.ts` (new)

**Implementation Details:**

**Data Structure (`lib/application-steps-data.ts`):**
```typescript
export interface ApplicationStep {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  content: {
    heading: string;
    details: string[];
    ctaText?: string;
    ctaHref?: string;
  };
}

export const APPLICATION_STEPS: ApplicationStep[] = [
  {
    id: 1,
    slug: "learn",
    title: "Learn About CCCS",
    description: "Discover our mission, values, and educational approach",
    icon: BookOpen,
    content: {
      heading: "Welcome to CCCS Warriors",
      details: [
        "Explore our Christ-centered curriculum and biblical worldview integration",
        "Review our academic programs from Kindergarten through 12th grade",
        "Learn about our experienced faculty and small class sizes",
        "Understand our commitment to spiritual growth and character development"
      ]
    }
  },
  // ... 5 more steps
];
```

**Component Structure (`components/application/application-journey.tsx`):**
```tsx
"use client";

export function ApplicationJourney() {
  const [activeStep, setActiveStep] = useState("learn");

  return (
    <div className="w-full">
      {/* Progress Bar */}
      <Progress
        value={(steps.findIndex(s => s.slug === activeStep) + 1) / 6 * 100}
        className="mb-8"
      />

      {/* Tabs Navigation */}
      <Tabs value={activeStep} onValueChange={setActiveStep}>
        <TabsList className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {APPLICATION_STEPS.map((step) => (
            <TabsTrigger key={step.slug} value={step.slug}>
              <Badge variant={activeStep === step.slug ? "default" : "outline"}>
                {step.id}
              </Badge>
              <span className="ml-2 hidden lg:inline">{step.title}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Step Content */}
        {APPLICATION_STEPS.map((step) => (
          <TabsContent key={step.slug} value={step.slug}>
            <StepContent step={step} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
```

**Acceptance Criteria:**
- [ ] 6 interactive tabs render correctly
- [ ] Progress bar updates smoothly when changing tabs
- [ ] Active tab is visually distinct with Badge component
- [ ] Content transitions smoothly (no choppy animations)
- [ ] Responsive: 2 cols mobile, 3 cols tablet, 6 cols desktop
- [ ] Tab navigation works via keyboard (accessibility)
- [ ] Icons from Lucide React only

**Tests Required:**
- **Test 2.1.1**: Tab navigation on desktop (Chrome 1920x1080)
  - Click each of 6 tabs sequentially
  - Verify smooth content transitions (<16ms frame time)
  - Verify progress bar animates from 0% to 100%

- **Test 2.1.2**: Tab navigation on mobile (iPhone 12)
  - Tap each tab
  - Verify 2-column grid layout
  - Verify no horizontal scroll
  - Verify smooth 60fps transitions

- **Test 2.1.3**: Keyboard navigation
  - Tab to first TabsTrigger
  - Use arrow keys to navigate between tabs
  - Press Enter to activate tab
  - Verify focus indicators visible

**Estimated Effort:** 4 hours

---

### Task 2.2: Add Alternative Accordion View (Mobile Optimization)

**Description:** Create accordion variant for mobile devices to improve vertical space efficiency

**Files Affected:**
- `components/application/application-journey.tsx` (modify)
- `components/application/application-accordion.tsx` (new)

**Implementation Details:**

```tsx
// Use matchMedia to switch between Tabs (desktop) and Accordion (mobile)
export function ApplicationJourney() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    setIsMobile(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return isMobile ? <ApplicationAccordion /> : <ApplicationTabs />;
}
```

**Acceptance Criteria:**
- [ ] Accordion renders on screens <768px width
- [ ] Tabs render on screens ≥768px width
- [ ] Accordion allows multiple panels open simultaneously
- [ ] Smooth expand/collapse animations (60fps)
- [ ] Content remains identical between views
- [ ] No layout shift when switching views

**Tests Required:**
- **Test 2.2.1**: Responsive breakpoint switching
  - Start at 1024px width
  - Resize to 767px
  - Verify accordion appears
  - Resize to 768px
  - Verify tabs appear
  - No console errors during transitions

- **Test 2.2.2**: Accordion interaction (Pixel 5)
  - Tap each of 6 accordion items
  - Verify smooth 60fps expansion animation
  - Verify multiple items can be open
  - Scroll through content without jank

**Estimated Effort:** 3 hours

---

### Task 2.3: Implement Framer Motion for Smooth Transitions

**Description:** Add 60fps animations using CSS transforms (GPU-accelerated) for tab content transitions

**Files Affected:**
- `package.json` (add framer-motion if needed, or use CSS-only approach)
- `components/application/step-content.tsx` (modify)
- `app/globals.css` (add animation keyframes)

**Implementation Strategy:**

**Option A: CSS-Only (Recommended for Cloudflare Workers)**
```css
/* globals.css */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate3d(0, 20px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

.tab-content-enter {
  animation: fadeInUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform, opacity;
}
```

**Option B: Framer Motion (if team prefers)**
```tsx
import { motion, AnimatePresence } from "framer-motion";

<AnimatePresence mode="wait">
  <motion.div
    key={activeStep}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
  >
    <StepContent step={currentStep} />
  </motion.div>
</AnimatePresence>
```

**Acceptance Criteria:**
- [ ] Tab content fades in/out smoothly
- [ ] Animations maintain 60fps on all devices
- [ ] GPU acceleration used (transform3d, opacity only)
- [ ] No layout shifts during transitions
- [ ] Reduced motion preference respected
- [ ] Bundle size impact <15KB (if using Framer Motion)

**Tests Required:**
- **Test 2.3.1**: Performance profiling (Chrome DevTools)
  - Record performance during tab switches
  - Verify frame rate stays above 55fps
  - Verify no long tasks >50ms
  - Verify animations use compositing layer

- **Test 2.3.2**: Reduced motion compliance
  - Enable "prefers-reduced-motion" in browser
  - Verify animations are disabled or simplified
  - Content still appears instantly

**Estimated Effort:** 2 hours

---

## Phase 3: Refactor Application Form with React Hook Form + Zod

### Task 3.1: Create Zod Validation Schema

**Description:** Define type-safe validation schema for all form fields

**Files Affected:**
- `lib/validations/application-schema.ts` (new)

**Implementation:**

```typescript
import { z } from "zod";

export const applicationFormSchema = z.object({
  // Parent/Guardian Information
  parentFirstName: z.string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "First name contains invalid characters"),

  parentLastName: z.string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name contains invalid characters"),

  email: z.string()
    .email("Please enter a valid email address")
    .min(5, "Email must be at least 5 characters")
    .max(100, "Email must be less than 100 characters"),

  phone: z.string()
    .regex(/^[\d\s()+-]+$/, "Please enter a valid phone number")
    .min(10, "Phone number must be at least 10 digits")
    .max(20, "Phone number must be less than 20 characters")
    .transform(val => val.replace(/\D/g, "")) // Strip non-digits
    .refine(val => val.length === 10, "Phone number must be exactly 10 digits"),

  // Student Information
  studentFirstName: z.string()
    .min(2, "Student first name must be at least 2 characters")
    .max(50, "Student first name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Student first name contains invalid characters"),

  studentLastName: z.string()
    .min(2, "Student last name must be at least 2 characters")
    .max(50, "Student last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Student last name contains invalid characters"),

  studentGrade: z.enum([
    "K", "1", "2", "3", "4", "5", "6",
    "7", "8", "9", "10", "11", "12"
  ], {
    errorMap: () => ({ message: "Please select a grade" })
  }),

  studentAge: z.coerce.number()
    .int("Age must be a whole number")
    .min(4, "Student must be at least 4 years old")
    .max(19, "Student must be 19 or younger"),

  // Additional Information
  startDate: z.enum([
    "Fall 2025", "Spring 2026", "Fall 2026", "As Soon As Possible"
  ], {
    errorMap: () => ({ message: "Please select a start date" })
  }),

  howDidYouHear: z.string().optional(),

  message: z.string()
    .max(1000, "Message must be less than 1000 characters")
    .optional(),

  // Terms & Conditions
  agreeToContact: z.boolean()
    .refine(val => val === true, "You must agree to be contacted"),
});

export type ApplicationFormData = z.infer<typeof applicationFormSchema>;
```

**Acceptance Criteria:**
- [ ] All 11 required fields have validation rules
- [ ] Email validation uses proper regex
- [ ] Phone number strips non-digits and validates 10 digits
- [ ] Names only allow letters, spaces, hyphens, apostrophes
- [ ] Age is numeric and within 4-19 range
- [ ] Grade and startDate use enum for type safety
- [ ] Custom error messages are user-friendly
- [ ] Schema exports TypeScript type

**Tests Required:**
- **Test 3.1.1**: Unit tests for schema validation
  - Test valid data passes all validations
  - Test each field's error messages
  - Test phone number transformation
  - Test edge cases (empty strings, special chars)

**Estimated Effort:** 2 hours

---

### Task 3.2: Refactor Form to Use React Hook Form

**Description:** Replace manual form state management with React Hook Form integration

**Files Affected:**
- `app/admissions/apply/page.tsx` (major refactor)
- `components/application/application-form.tsx` (new - extract form to separate component)

**Implementation:**

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { applicationFormSchema, type ApplicationFormData } from "@/lib/validations/application-schema";

export function ApplicationForm() {
  const form = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues: {
      parentFirstName: "",
      parentLastName: "",
      email: "",
      phone: "",
      studentFirstName: "",
      studentLastName: "",
      studentGrade: undefined,
      studentAge: undefined,
      startDate: undefined,
      howDidYouHear: "",
      message: "",
      agreeToContact: false,
    },
    mode: "onBlur", // Validate on blur for better UX
  });

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function onSubmit(data: ApplicationFormData) {
    setFormStatus("submitting");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "application",
          ...data,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit application");
      }

      setFormStatus("success");
      form.reset();
    } catch (error) {
      console.error("Application submission error:", error);
      setFormStatus("error");
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Parent Information Section */}
        <Card>
          <CardHeader>
            <CardTitle>Parent/Guardian Information</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="parentFirstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* ... more fields ... */}
          </CardContent>
        </Card>

        {/* Submit Button */}
        <Button type="submit" disabled={formStatus === "submitting"}>
          {formStatus === "submitting" ? "Submitting..." : "Submit Application"}
        </Button>
      </form>
    </Form>
  );
}
```

**Acceptance Criteria:**
- [ ] Form uses React Hook Form with Zod resolver
- [ ] All 11 fields use FormField component
- [ ] Validation errors display inline under each field
- [ ] Form validates on blur (not on every keystroke)
- [ ] Submit button disabled during submission
- [ ] Form resets after successful submission
- [ ] Error states use Shadcn UI FormMessage component
- [ ] Form sections use Card component for visual grouping

**Tests Required:**
- **Test 3.2.1**: Form validation behavior
  - Fill form with invalid data
  - Blur each field
  - Verify error messages appear
  - Fix errors
  - Verify error messages disappear
  - Submit form successfully

- **Test 3.2.2**: Form submission flow
  - Fill all required fields
  - Submit form
  - Verify loading state (button disabled, spinner)
  - Verify success message appears
  - Verify form is reset

**Estimated Effort:** 4 hours

---

### Task 3.3: Enhance Form UX with Real-Time Validation Feedback

**Description:** Add visual feedback for validation states (success indicators, character counts, etc.)

**Files Affected:**
- `components/application/application-form.tsx` (modify)
- `components/ui/input-with-validation.tsx` (new - optional wrapper component)

**Implementation Details:**

```tsx
// Add success checkmark when field is valid
<FormField
  control={form.control}
  name="email"
  render={({ field }) => {
    const fieldState = form.getFieldState("email");
    const isValid = !fieldState.error && fieldState.isDirty;

    return (
      <FormItem>
        <FormLabel>Email Address</FormLabel>
        <FormControl>
          <div className="relative">
            <Input type="email" {...field} />
            {isValid && (
              <CheckCircle className="absolute right-3 top-2.5 h-5 w-5 text-green-600" />
            )}
          </div>
        </FormControl>
        <FormMessage />
      </FormItem>
    );
  }}
/>

// Add character counter for textarea
<FormField
  control={form.control}
  name="message"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Questions or Comments</FormLabel>
      <FormControl>
        <Textarea {...field} maxLength={1000} />
      </FormControl>
      <FormDescription>
        {field.value?.length || 0} / 1000 characters
      </FormDescription>
      <FormMessage />
    </FormItem>
  )}
/>
```

**Acceptance Criteria:**
- [ ] Valid fields show green checkmark icon
- [ ] Textarea shows character count
- [ ] Phone field shows formatted preview (e.g., (520) 731-2100)
- [ ] Required fields marked with asterisk
- [ ] Error messages use red color scheme
- [ ] Success indicators appear after blur, not during typing
- [ ] Loading spinner appears during submission

**Tests Required:**
- **Test 3.3.1**: Visual validation feedback
  - Focus email field
  - Type invalid email
  - Blur field → verify red error message
  - Type valid email
  - Blur field → verify green checkmark appears

- **Test 3.3.2**: Character counter
  - Focus message textarea
  - Type 500 characters
  - Verify counter shows "500 / 1000"
  - Type 1000 characters
  - Verify counter shows "1000 / 1000"
  - Attempt to type more → verify blocked

**Estimated Effort:** 2.5 hours

---

## Phase 4: Polish & Animations (60fps Guarantee)

### Task 4.1: Performance Optimization Audit

**Description:** Profile animations and ensure 60fps performance across all devices

**Files Affected:**
- `components/application/application-journey.tsx` (optimize)
- `components/application/application-form.tsx` (optimize)
- `app/globals.css` (add GPU acceleration hints)

**Optimization Checklist:**

1. **Use CSS Transforms (GPU-accelerated):**
   - Replace `top/left/width/height` animations with `transform`
   - Use `translate3d` instead of `translate` to force GPU layer
   - Only animate `opacity` and `transform` properties

2. **Add Performance Hints:**
   ```css
   .tab-content {
     will-change: transform, opacity;
     backface-visibility: hidden;
     perspective: 1000px;
   }
   ```

3. **Debounce Expensive Operations:**
   ```tsx
   const debouncedValidation = useMemo(
     () => debounce(form.trigger, 300),
     [form]
   );
   ```

4. **Lazy Load Heavy Components:**
   ```tsx
   const ApplicationForm = lazy(() => import("@/components/application/application-form"));
   ```

**Acceptance Criteria:**
- [ ] Chrome DevTools Performance tab shows 60fps during animations
- [ ] No frame drops during tab transitions
- [ ] No layout thrashing (forced reflows)
- [ ] Animations use compositing layer (check in Layers panel)
- [ ] No memory leaks during repeated interactions
- [ ] Time to Interactive (TTI) <3 seconds on 3G

**Tests Required:**
- **Test 4.1.1**: Performance profiling (Desktop)
  - Open Chrome DevTools Performance tab
  - Record while switching between all 6 tabs
  - Verify FPS graph stays at 60fps
  - Verify no red bars (long tasks)
  - Check Memory tab for leaks

- **Test 4.1.2**: Performance profiling (Mobile - Pixel 5)
  - Enable CPU throttling (4x slowdown)
  - Record while tapping through all 6 steps
  - Verify FPS stays above 55fps
  - Verify total blocking time <200ms

- **Test 4.1.3**: Lighthouse audit
  - Run Lighthouse on `/admissions/apply`
  - Verify Performance score ≥90
  - Verify TTI <3s
  - Verify First Contentful Paint <1.5s

**Estimated Effort:** 2 hours

---

### Task 4.2: Implement Scroll-to-Form on Tab Click

**Description:** Add smooth scroll behavior when user clicks "Apply Now" from a tab step

**Files Affected:**
- `components/application/step-content.tsx` (modify)
- `components/application/application-form.tsx` (add scroll target ref)

**Implementation:**

```tsx
// In step-content.tsx
function StepContent({ step }: { step: ApplicationStep }) {
  const scrollToForm = () => {
    const formElement = document.getElementById("application-form");
    if (formElement) {
      formElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest"
      });
    }
  };

  return (
    <Card>
      <CardContent>
        <h3>{step.content.heading}</h3>
        <ul>
          {step.content.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>

        {step.content.ctaText && (
          <CTAButton onClick={scrollToForm}>
            {step.content.ctaText}
          </CTAButton>
        )}
      </CardContent>
    </Card>
  );
}

// In application-form.tsx
<section id="application-form">
  <Form {...form}>
    {/* ... */}
  </Form>
</section>
```

**Acceptance Criteria:**
- [ ] Clicking CTA in any tab scrolls to form smoothly
- [ ] Scroll animation takes ~500ms
- [ ] Form appears at top of viewport after scroll
- [ ] Scroll respects reduced motion preference
- [ ] No page jump or layout shift

**Tests Required:**
- **Test 4.2.1**: Scroll behavior
  - Navigate to tab 3
  - Click "Apply Now" button
  - Verify smooth scroll to form (no jump)
  - Verify form heading is visible at top

**Estimated Effort:** 1 hour

---

### Task 4.3: Add Micro-Interactions and Loading States

**Description:** Enhance UX with subtle animations and feedback

**Files Affected:**
- `components/ui/button.tsx` (add hover/active states)
- `components/application/application-form.tsx` (add loading states)

**Micro-Interactions to Add:**

1. **Button Hover States:**
   ```css
   .button {
     transition: transform 0.2s, box-shadow 0.2s;
   }
   .button:hover {
     transform: translateY(-2px);
     box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
   }
   .button:active {
     transform: translateY(0);
   }
   ```

2. **Form Submission Loading:**
   ```tsx
   {formStatus === "submitting" && (
     <div className="flex items-center gap-2">
       <Loader2 className="h-5 w-5 animate-spin" />
       <span>Submitting your application...</span>
     </div>
   )}
   ```

3. **Success Confetti (Optional):**
   - Show brief celebration animation on successful submission

**Acceptance Criteria:**
- [ ] Buttons have subtle lift on hover
- [ ] Form shows loading spinner during submission
- [ ] Success message has fade-in animation
- [ ] All transitions feel smooth and polished
- [ ] Animations respect `prefers-reduced-motion`

**Tests Required:**
- **Test 4.3.1**: Micro-interaction audit
  - Hover over all buttons → verify lift effect
  - Click submit → verify spinner appears
  - Wait for success → verify fade-in animation

**Estimated Effort:** 1.5 hours

---

## Phase 5: Testing & Quality Assurance

### Task 5.1: Create Playwright Test Suite for Apply Page

**Description:** Comprehensive E2E tests covering all user flows

**Files Affected:**
- `tests/apply-page.spec.ts` (new)
- `tests/apply-page-responsive.spec.ts` (new)
- `tests/apply-page-validation.spec.ts` (new)

**Test Coverage:**

**File: `tests/apply-page.spec.ts`**

```typescript
import { test, expect } from '@playwright/test';

test.describe('Apply Page - Core Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/admissions/apply');
  });

  test('renders hero section with correct heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Apply to CCCS Warriors' }))
      .toBeVisible();
  });

  test('displays 6-step application journey', async ({ page }) => {
    const tabs = page.locator('[role="tab"]');
    await expect(tabs).toHaveCount(6);

    // Verify tab labels
    await expect(page.getByRole('tab', { name: /Learn About CCCS/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Schedule a Campus Visit/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Submit Your Application/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Family Interview/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Application Review/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Welcome to CCCS/i })).toBeVisible();
  });

  test('switches between tabs smoothly', async ({ page }) => {
    const tab2 = page.getByRole('tab', { name: /Schedule a Campus Visit/i });
    await tab2.click();

    // Verify tab2 content is visible
    await expect(page.getByText(/Schedule your personalized campus tour/i))
      .toBeVisible({ timeout: 1000 });

    // Verify smooth transition (no layout shift)
    const boundingBox = await page.locator('[role="tabpanel"]').boundingBox();
    await page.waitForTimeout(300); // Wait for animation
    const newBoundingBox = await page.locator('[role="tabpanel"]').boundingBox();
    expect(boundingBox?.width).toBeCloseTo(newBoundingBox?.width || 0, 5);
  });

  test('progress bar updates when switching tabs', async ({ page }) => {
    const progressBar = page.locator('[role="progressbar"]');

    // Initial state (tab 1 = ~16.67%)
    await expect(progressBar).toHaveAttribute('aria-valuenow', '16.666666666666664');

    // Click tab 4
    await page.getByRole('tab', { name: /Family Interview/i }).click();
    await expect(progressBar).toHaveAttribute('aria-valuenow', '66.66666666666666');
  });

  test('application form is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Application Form' }))
      .toBeVisible();

    await expect(page.getByLabel('First Name', { exact: true }))
      .toBeVisible();
  });
});
```

**File: `tests/apply-page-responsive.spec.ts`**

```typescript
import { test, expect, devices } from '@playwright/test';

test.describe('Apply Page - Responsive Design', () => {
  test('displays accordion on mobile (iPhone 12)', async ({ browser }) => {
    const context = await browser.newContext({
      ...devices['iPhone 12'],
    });
    const page = await context.newPage();
    await page.goto('http://localhost:3000/admissions/apply');

    // On mobile, should show accordion instead of tabs
    const accordion = page.locator('[data-accordion-item]');
    await expect(accordion).toHaveCount(6);
  });

  test('displays tabs on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('http://localhost:3000/admissions/apply');

    const tabs = page.locator('[role="tab"]');
    await expect(tabs).toHaveCount(6);
  });

  test('form is responsive on tablet (iPad)', async ({ browser }) => {
    const context = await browser.newContext({
      ...devices['iPad Pro'],
    });
    const page = await context.newPage();
    await page.goto('http://localhost:3000/admissions/apply');

    // Verify 2-column grid on tablet
    const formGrid = page.locator('.md\\:grid-cols-2').first();
    await expect(formGrid).toBeVisible();
  });
});
```

**File: `tests/apply-page-validation.spec.ts`**

```typescript
import { test, expect } from '@playwright/test';

test.describe('Apply Page - Form Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/admissions/apply');
  });

  test('shows error for invalid email', async ({ page }) => {
    const emailInput = page.getByLabel('Email Address');
    await emailInput.fill('invalid-email');
    await emailInput.blur();

    await expect(page.getByText('Please enter a valid email address'))
      .toBeVisible();
  });

  test('shows error for short name', async ({ page }) => {
    const firstNameInput = page.getByLabel('First Name', { exact: true });
    await firstNameInput.fill('A');
    await firstNameInput.blur();

    await expect(page.getByText('First name must be at least 2 characters'))
      .toBeVisible();
  });

  test('validates phone number format', async ({ page }) => {
    const phoneInput = page.getByLabel('Phone Number');
    await phoneInput.fill('123');
    await phoneInput.blur();

    await expect(page.getByText('Phone number must be exactly 10 digits'))
      .toBeVisible();
  });

  test('shows success indicators for valid fields', async ({ page }) => {
    const emailInput = page.getByLabel('Email Address');
    await emailInput.fill('test@example.com');
    await emailInput.blur();

    // Verify checkmark icon appears
    const successIcon = page.locator('.lucide-check-circle').first();
    await expect(successIcon).toBeVisible();
  });

  test('submits form with valid data', async ({ page }) => {
    // Fill all required fields
    await page.getByLabel('First Name', { exact: true }).fill('John');
    await page.getByLabel('Last Name', { exact: true }).fill('Doe');
    await page.getByLabel('Email Address').fill('john.doe@example.com');
    await page.getByLabel('Phone Number').fill('5207312100');
    await page.getByLabel('Student First Name').fill('Jane');
    await page.getByLabel('Student Last Name').fill('Doe');
    await page.getByLabel('Applying for Grade').selectOption('5');
    await page.getByLabel('Student Age').fill('10');
    await page.getByLabel('Desired Start Date').selectOption('Fall 2025');
    await page.getByLabel(/agree to be contacted/i).check();

    // Submit form
    await page.getByRole('button', { name: 'Submit Application' }).click();

    // Verify success message
    await expect(page.getByText('Application Submitted!'))
      .toBeVisible({ timeout: 5000 });
  });

  test('prevents submission with missing required fields', async ({ page }) => {
    // Only fill some fields
    await page.getByLabel('First Name', { exact: true }).fill('John');
    await page.getByLabel('Email Address').fill('john@example.com');

    // Attempt to submit
    await page.getByRole('button', { name: 'Submit Application' }).click();

    // Verify error messages appear
    await expect(page.getByText('Last name must be at least 2 characters'))
      .toBeVisible();
  });
});
```

**Acceptance Criteria:**
- [ ] All 3 test files created
- [ ] Tests cover desktop, tablet, mobile viewports
- [ ] Tests validate form validation logic
- [ ] Tests verify smooth animations (no layout shift)
- [ ] Tests check accessibility (keyboard nav, ARIA labels)
- [ ] All tests pass in CI pipeline

**Tests Required:**
- Run `npm run test` and verify 100% pass rate
- Run `npm run test:ui` and visually inspect test execution

**Estimated Effort:** 4 hours

---

### Task 5.2: Accessibility Audit (WCAG 2.1 AA Compliance)

**Description:** Ensure Apply page meets accessibility standards

**Files Affected:**
- `app/admissions/apply/page.tsx` (add ARIA labels)
- `components/application/application-journey.tsx` (add ARIA attributes)
- `components/application/application-form.tsx` (ensure form labels)

**Accessibility Checklist:**

- [ ] All form fields have associated labels (not just placeholders)
- [ ] Error messages linked via `aria-describedby`
- [ ] Tab navigation works with keyboard only
- [ ] Focus indicators visible on all interactive elements
- [ ] Color contrast ratio ≥4.5:1 for text
- [ ] Success/error states announced to screen readers
- [ ] Form has `<form>` semantic element
- [ ] Heading hierarchy is logical (h1 → h2 → h3)
- [ ] Images have alt text (if any)
- [ ] Loading states announced via `aria-live`

**Acceptance Criteria:**
- [ ] Axe DevTools audit shows 0 violations
- [ ] Lighthouse Accessibility score ≥95
- [ ] NVDA screen reader can navigate entire page
- [ ] Keyboard-only navigation works (no mouse needed)
- [ ] Focus trap works in form sections

**Tests Required:**
- **Test 5.2.1**: Axe automated audit
  - Run Axe DevTools on `/admissions/apply`
  - Verify 0 critical or serious violations

- **Test 5.2.2**: Keyboard navigation
  - Use only Tab, Enter, Space, Arrow keys
  - Navigate through all 6 tabs
  - Fill and submit form
  - Verify all functionality works

- **Test 5.2.3**: Screen reader testing (NVDA)
  - Launch NVDA
  - Navigate page with screen reader
  - Verify all content is announced
  - Verify form errors are read aloud

**Estimated Effort:** 2 hours

---

### Task 5.3: Cross-Browser Testing

**Description:** Verify Apply page works across major browsers

**Browsers to Test:**
- Chrome (Desktop & Android)
- Safari (macOS & iOS)
- Firefox (Desktop)
- Edge (Desktop)

**Acceptance Criteria:**
- [ ] All animations work smoothly in each browser
- [ ] Form submission works in all browsers
- [ ] Layout is consistent across browsers
- [ ] No console errors in any browser
- [ ] Mobile Safari specifically tested (common issues with iOS)

**Tests Required:**
- **Test 5.3.1**: Chrome Desktop
  - Run full test suite
  - Verify all features work

- **Test 5.3.2**: Safari iOS (iPhone 12)
  - Test tab navigation
  - Test form submission
  - Verify smooth scrolling works

- **Test 5.3.3**: Firefox Desktop
  - Verify animations render correctly
  - Test form validation

**Estimated Effort:** 1.5 hours

---

## Phase 6: Documentation & Deployment

### Task 6.1: Update Documentation

**Description:** Document new components and usage patterns

**Files Affected:**
- `CLAUDE.md` (add note about application form components)
- `components/application/README.md` (new - component documentation)

**Documentation to Add:**

```markdown
# Application Components

## Components

### ApplicationJourney
Interactive 6-step application process using tabs (desktop) or accordion (mobile).

**Props:** None (self-contained)

**Usage:**
```tsx
import { ApplicationJourney } from "@/components/application/application-journey";

<ApplicationJourney />
```

### ApplicationForm
React Hook Form-powered application form with Zod validation.

**Props:**
- `onSuccess?: () => void` - Callback after successful submission

**Usage:**
```tsx
import { ApplicationForm } from "@/components/application/application-form";

<ApplicationForm onSuccess={() => console.log("Success!")} />
```

## Validation Schema

Located in `lib/validations/application-schema.ts`.

To modify validation rules, edit the Zod schema:
```typescript
export const applicationFormSchema = z.object({
  // ...
});
```

## Performance Notes

- All animations use GPU-accelerated CSS transforms
- Form validation runs on blur, not on change
- Components lazy load to reduce initial bundle size
```

**Acceptance Criteria:**
- [ ] README.md created in `components/application/`
- [ ] CLAUDE.md updated with new component paths
- [ ] Inline code comments added for complex logic
- [ ] Validation schema has JSDoc comments

**Estimated Effort:** 1 hour

---

### Task 6.2: Prepare for Deployment

**Description:** Ensure Apply page works in Cloudflare Workers environment

**Files Affected:**
- `wrangler.toml` (verify config)
- `.env.example` (document any new env vars)

**Pre-Deployment Checklist:**

- [ ] Run `npm run pages:build` → verify no errors
- [ ] Test locally with `npm run pages:dev`
- [ ] Verify no Node.js APIs used in client components
- [ ] Check bundle size (<500KB for page)
- [ ] Verify images are optimized
- [ ] Test form submission in production-like env

**Acceptance Criteria:**
- [ ] Cloudflare Pages build succeeds
- [ ] Apply page works in preview deployment
- [ ] Form submits successfully in production
- [ ] Lighthouse scores: Performance ≥90, Accessibility ≥95

**Tests Required:**
- **Test 6.2.1**: Production build
  - Run `npm run pages:build`
  - Deploy to preview
  - Test all functionality

**Estimated Effort:** 1 hour

---

## Summary: Files Affected

### New Files (18)
1. `components/ui/tabs.tsx`
2. `components/ui/accordion.tsx`
3. `components/ui/card.tsx`
4. `components/ui/badge.tsx`
5. `components/ui/select.tsx`
6. `components/ui/progress.tsx`
7. `components/ui/separator.tsx`
8. `components/ui/radio-group.tsx`
9. `components/ui/checkbox.tsx`
10. `components/application/application-journey.tsx`
11. `components/application/application-accordion.tsx`
12. `components/application/application-tabs.tsx`
13. `components/application/step-content.tsx`
14. `components/application/application-form.tsx`
15. `lib/application-steps-data.ts`
16. `lib/validations/application-schema.ts`
17. `tests/apply-page.spec.ts`
18. `tests/apply-page-responsive.spec.ts`
19. `tests/apply-page-validation.spec.ts`
20. `components/application/README.md`

### Modified Files (4)
1. `app/admissions/apply/page.tsx` (major refactor)
2. `app/globals.css` (add animation keyframes)
3. `CLAUDE.md` (update documentation)
4. `package.json` (verify dependencies)

---

## Effort Estimation Summary

| Phase | Task | Hours | Priority |
|-------|------|-------|----------|
| **Phase 1** | Setup & Dependencies | **0.75** | P0 |
| 1.1 | Install Shadcn Components | 0.5 | P0 |
| 1.2 | Verify Dependencies | 0.25 | P0 |
| **Phase 2** | Build 6-Step Journey | **9** | P0 |
| 2.1 | Create Tabs Component | 4 | P0 |
| 2.2 | Add Accordion View | 3 | P0 |
| 2.3 | Implement Smooth Animations | 2 | P0 |
| **Phase 3** | Refactor Form | **8.5** | P0 |
| 3.1 | Create Zod Schema | 2 | P0 |
| 3.2 | Refactor to React Hook Form | 4 | P0 |
| 3.3 | Enhance UX with Feedback | 2.5 | P1 |
| **Phase 4** | Polish & Animations | **4.5** | P1 |
| 4.1 | Performance Optimization | 2 | P0 |
| 4.2 | Scroll-to-Form Feature | 1 | P1 |
| 4.3 | Micro-Interactions | 1.5 | P2 |
| **Phase 5** | Testing & QA | **7.5** | P0 |
| 5.1 | Playwright Test Suite | 4 | P0 |
| 5.2 | Accessibility Audit | 2 | P0 |
| 5.3 | Cross-Browser Testing | 1.5 | P1 |
| **Phase 6** | Documentation | **2** | P1 |
| 6.1 | Update Documentation | 1 | P1 |
| 6.2 | Deployment Preparation | 1 | P0 |
| **TOTAL** | | **32.25 hours** | |

**Realistic Estimate:** 18-22 hours (accounting for context switching, debugging, and refinement)

**Suggested Sprint:** 1 week (5 business days at 4-5 hours/day)

---

## Risk Assessment & Mitigation

### High-Risk Areas

1. **60fps Animation Performance on Mobile**
   - **Risk:** Animations may be choppy on low-end devices
   - **Mitigation:** Use CSS-only animations with GPU acceleration; profile early on real devices

2. **Form Validation Complexity**
   - **Risk:** Zod schema may have edge cases (e.g., phone formatting)
   - **Mitigation:** Extensive unit tests for schema; use tried-and-true regex patterns

3. **Cloudflare Workers Compatibility**
   - **Risk:** Framer Motion or heavy libraries may not work on edge runtime
   - **Mitigation:** Prefer CSS-only animations; test `npm run pages:build` early

### Medium-Risk Areas

1. **Responsive Breakpoint Edge Cases**
   - **Risk:** Tabs/accordion switch may cause layout shift
   - **Mitigation:** Use CSS media queries with `useMediaQuery` hook; test at exact breakpoint (768px)

2. **Accessibility Compliance**
   - **Risk:** Custom tab component may not be keyboard accessible
   - **Mitigation:** Use Radix UI primitives (already accessible); run Axe audit

---

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page Load Time (FCP) | <1.5s | Lighthouse |
| Time to Interactive (TTI) | <3s | Lighthouse |
| Animation Frame Rate | ≥60fps | Chrome DevTools |
| Form Submission Success Rate | ≥98% | Analytics |
| Accessibility Score | ≥95 | Lighthouse |
| Mobile Usability Score | 100 | Google Search Console |
| Form Abandonment Rate | <30% | Analytics |

---

## Definition of Done

- [ ] All 6 application steps render correctly
- [ ] Tabs and accordion views work on respective breakpoints
- [ ] Form validates with React Hook Form + Zod
- [ ] All animations run at 60fps on test devices
- [ ] Playwright tests pass (100% pass rate)
- [ ] Axe audit shows 0 violations
- [ ] Lighthouse scores: Performance ≥90, Accessibility ≥95
- [ ] Cross-browser testing complete (Chrome, Safari, Firefox)
- [ ] Documentation updated
- [ ] Code reviewed and approved
- [ ] Deployed to production without errors
- [ ] Form submissions successfully send emails

---

## Next Steps After Completion

1. **Analytics Integration** - Add event tracking for tab clicks, form field interactions
2. **A/B Testing** - Test different step content to optimize conversion
3. **Multi-Step Form** - Split long form into wizard with previous/next buttons
4. **File Upload Feature** - Add optional document upload (transcripts, etc.)
5. **Email Automation** - Send confirmation email immediately after submission
6. **Admin Dashboard** - Build internal tool to review applications

---

## Questions for Product Owner

Before starting implementation, clarify:

1. **6-Step Content:** Can you provide final copy for each step? (Currently using placeholder)
2. **Screenshot:** The GitHub screenshot is unavailable. Can you provide an updated link or mockup?
3. **Email Template:** Should we create a custom email template for application submissions?
4. **Form Fields:** Are the current 11 fields sufficient, or do we need additional fields (e.g., student birthday)?
5. **Multi-Application:** Should parents be able to submit applications for multiple students at once?
6. **Application Fee:** Will there be a payment integration in the future?
7. **Deadline:** Is there a hard deadline for this feature (e.g., enrollment season)?

---

**Document Version:** 1.0
**Last Updated:** 2025-11-20
**Author:** Claude Code (Staff Engineer)
**Status:** Ready for Review
