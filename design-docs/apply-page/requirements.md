# Apply Page - Shadcn UI Component Requirements

## Feature Name
**Apply Page with 6-Step Application Process**

## Overview
The Apply page needs to match a specific layout screenshot with an improved 6-step application process feature that provides smooth, non-choppy interactions. The page will include hero sections, application form, and an interactive step-by-step guide showing the application journey.

## Current State Analysis
The existing apply page (`app/admissions/apply/page.tsx`) includes:
- Hero section with purple background
- Campus tour CTA section
- Application form with native HTML inputs
- Static "What Happens Next?" section with 3 steps
- Basic form validation and success states

## Required Improvements
1. Replace the static 3-step "What Happens Next?" with an interactive 6-step application process
2. Implement smooth, non-choppy transitions and interactions
3. Match the layout shown in the GitHub issue screenshot
4. Use shadcn/ui components for consistency and better UX
5. Add placeholder content (images and text) for all 6 steps

---

## Components Required

### 1. **Card Component**
**Purpose**: Container for each step in the 6-step process, form sections, and content blocks
**Registry**: shadcn/ui
**Use Cases**:
- Step cards in the application process
- Form section groupings
- Tour information container
- Success message display

### 2. **Tabs Component**
**Purpose**: Primary component for the 6-step application process with smooth transitions
**Registry**: shadcn/ui
**Use Cases**:
- Navigate between the 6 application steps
- Display step content with smooth animations
- Show step indicators/progress
**Advantages**:
- Built-in keyboard navigation
- Smooth content transitions
- Accessible ARIA attributes
- Controlled/uncontrolled state support

### 3. **Accordion Component**
**Purpose**: Alternative or complementary component for collapsible step content
**Registry**: shadcn/ui
**Use Cases**:
- Mobile-friendly step navigation
- FAQ sections within steps
- Collapsible form sections
**Advantages**:
- Smooth expand/collapse animations
- Single or multiple items open
- Keyboard accessible

### 4. **Badge Component**
**Purpose**: Visual indicators for step numbers and status
**Registry**: shadcn/ui
**Use Cases**:
- Step numbers (1-6)
- Status indicators (current, completed, pending)
- Required field markers

### 5. **Progress Component**
**Purpose**: Visual progress indicator for the 6-step process
**Registry**: shadcn/ui
**Use Cases**:
- Show completion percentage across steps
- Visual feedback of progress
- Step-by-step advancement tracking

### 6. **Form Component** (React Hook Form integration)
**Purpose**: Enhanced form handling with validation
**Registry**: shadcn/ui
**Use Cases**:
- Application form inputs
- Field-level validation
- Error message display
**Components Included**:
- Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage

### 7. **Input Component**
**Purpose**: Replace native HTML inputs with styled shadcn inputs
**Registry**: shadcn/ui
**Use Cases**:
- Text inputs (name, email, phone)
- Number inputs (age)
**Current**: Already installed

### 8. **Select Component**
**Purpose**: Replace native HTML select dropdowns
**Registry**: shadcn/ui
**Use Cases**:
- Grade selection
- Start date selection
- "How did you hear about us" dropdown

### 9. **Textarea Component**
**Purpose**: Multi-line text input
**Registry**: shadcn/ui
**Use Cases**:
- Questions/comments field
**Current**: Already installed

### 10. **Button Component**
**Purpose**: Consistent button styling
**Registry**: shadcn/ui
**Use Cases**:
- Form submission
- Step navigation (Next/Previous)
- CTA buttons
**Current**: Already installed (also have custom CTAButton)

### 11. **Alert Component**
**Purpose**: Success and error messages
**Registry**: shadcn/ui
**Use Cases**:
- Form submission success
- Validation errors
- Important notices
**Current**: Already installed

### 12. **Separator Component**
**Purpose**: Visual dividers between sections
**Registry**: shadcn/ui
**Use Cases**:
- Separate form sections
- Divide step content areas

### 13. **Skeleton Component**
**Purpose**: Loading states for smooth UX
**Registry**: shadcn/ui
**Use Cases**:
- Form loading state
- Step content loading
- Image placeholders

### 14. **ScrollArea Component**
**Purpose**: Smooth scrolling for step content
**Registry**: shadcn/ui
**Use Cases**:
- Step content that may overflow
- Mobile scrolling optimization

---

## Component Hierarchy

```
ApplyPage
├── Hero Section (existing pattern)
│   └── Text content
│
├── Campus Tour Section
│   └── Card
│       ├── Icon (Lucide Calendar)
│       ├── SectionHeading
│       ├── Description text
│       └── CTAButton
│
├── 6-Step Application Process Section
│   ├── SectionHeading
│   └── Tabs (or Accordion for mobile)
│       ├── TabsList
│       │   ├── TabsTrigger (Step 1) + Badge
│       │   ├── TabsTrigger (Step 2) + Badge
│       │   ├── TabsTrigger (Step 3) + Badge
│       │   ├── TabsTrigger (Step 4) + Badge
│       │   ├── TabsTrigger (Step 5) + Badge
│       │   └── TabsTrigger (Step 6) + Badge
│       ├── Progress (showing overall completion)
│       └── TabsContent (for each step)
│           ├── Card
│           │   ├── Image (placeholder)
│           │   ├── Step title
│           │   ├── Step description
│           │   └── Navigation buttons
│           └── Separator
│
├── Application Form Section
│   └── Card
│       └── Form (React Hook Form)
│           ├── Parent/Guardian Section
│           │   ├── FormField + Input (First Name)
│           │   ├── FormField + Input (Last Name)
│           │   ├── FormField + Input (Email)
│           │   └── FormField + Input (Phone)
│           ├── Separator
│           ├── Student Information Section
│           │   ├── FormField + Input (Student First Name)
│           │   ├── FormField + Input (Student Last Name)
│           │   ├── FormField + Select (Grade)
│           │   └── FormField + Input (Age)
│           ├── Separator
│           ├── Additional Information Section
│           │   ├── FormField + Select (Start Date)
│           │   ├── FormField + Select (How did you hear)
│           │   └── FormField + Textarea (Comments)
│           └── Button (Submit)
│
└── Success State
    └── Alert (or Card)
        ├── Icon (Lucide CheckCircle)
        ├── Success message
        └── Button (Submit another)
```

---

## Implementation Notes

### 6-Step Application Process Feature

**Smooth Interaction Requirements**:
1. Use Tabs component with built-in animations
2. Implement Framer Motion for custom transitions (if needed)
3. Add loading states with Skeleton components
4. Use CSS transitions for smooth visual feedback
5. Implement progressive disclosure (show relevant content only)
6. Add step validation before allowing progression

**Step Structure** (Placeholder Content):
```typescript
const applicationSteps = [
  {
    id: 1,
    title: "Learn About CCCS",
    description: "Discover our mission, values, and Christ-centered approach to education.",
    image: "/placeholder-step-1.jpg",
    content: "Explore our website, attend an information session, or schedule a campus tour..."
  },
  {
    id: 2,
    title: "Schedule a Visit",
    description: "Experience our campus firsthand and meet our faculty.",
    image: "/placeholder-step-2.jpg",
    content: "Call us to schedule a personalized tour during school hours..."
  },
  {
    id: 3,
    title: "Submit Application",
    description: "Complete the online application form with student information.",
    image: "/placeholder-step-3.jpg",
    content: "Fill out the form below with parent/guardian and student details..."
  },
  {
    id: 4,
    title: "Family Interview",
    description: "Meet with our admissions team to discuss your family's goals.",
    image: "/placeholder-step-4.jpg",
    content: "We'll contact you within 1-2 business days to schedule an interview..."
  },
  {
    id: 5,
    title: "Application Review",
    description: "Our team reviews your application and conducts any necessary assessments.",
    image: "/placeholder-step-5.jpg",
    content: "We carefully review each application to ensure the best fit..."
  },
  {
    id: 6,
    title: "Welcome to CCCS",
    description: "Complete enrollment and join the Warriors family!",
    image: "/placeholder-step-6.jpg",
    content: "Once accepted, we'll guide you through the enrollment process..."
  }
];
```

### State Management
- Use React Hook Form for form state
- Implement controlled Tabs component for step navigation
- Track current step, completed steps, and form completion
- Persist form data in localStorage (optional enhancement)

### Animation Specifications
```css
/* Smooth transitions for step changes */
.tab-content {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Card hover effects */
.step-card {
  transition: all 0.2s ease-in-out;
}

.step-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}
```

### Responsive Behavior
- **Desktop**: Horizontal tabs with all steps visible
- **Tablet**: Horizontal tabs with scroll or wrap
- **Mobile**: Convert to Accordion or vertical tabs for better UX

---

## Data Flow Patterns

### Step Navigation Flow
```
User clicks step →
  Validate current step (if applicable) →
    Update current step state →
      Animate transition →
        Load step content →
          Update progress indicator
```

### Form Submission Flow
```
User submits form →
  React Hook Form validation →
    If valid: API call →
      Loading state →
        Success/Error state →
          Display Alert component
    If invalid:
      Show field-level errors with FormMessage
```

### Progressive Step Completion
```
Step 1 (Informational) → Free navigation
Step 2 (Informational) → Free navigation
Step 3 (Form) → Validate before allowing next
Step 4-6 (Informational) → Track user progress
```

---

## Accessibility Requirements

### WCAG 2.1 AA Compliance
1. **Keyboard Navigation**
   - Tab key moves through steps
   - Arrow keys navigate within step content
   - Enter/Space activates buttons
   - Escape closes any modals/dialogs

2. **Screen Reader Support**
   - All tabs have proper ARIA labels
   - Form fields have associated labels
   - Error messages announced on validation
   - Progress communicated (e.g., "Step 3 of 6")
   - Step completion status announced

3. **Visual Accessibility**
   - Color contrast ratio ≥ 4.5:1 for normal text
   - Focus indicators visible on all interactive elements
   - Text resizable up to 200%
   - No information conveyed by color alone

4. **Form Accessibility**
   - All inputs have proper labels
   - Required fields clearly marked
   - Error messages descriptive and helpful
   - Success messages announced to screen readers

### ARIA Implementation
```typescript
<Tabs defaultValue="step-1" aria-label="Application process steps">
  <TabsList role="tablist">
    <TabsTrigger
      value="step-1"
      role="tab"
      aria-label="Step 1 of 6: Learn About CCCS"
      aria-selected={currentStep === 1}
    >
      Step 1
    </TabsTrigger>
    {/* ... */}
  </TabsList>
  <TabsContent
    value="step-1"
    role="tabpanel"
    aria-labelledby="step-1-trigger"
  >
    {/* Content */}
  </TabsContent>
</Tabs>
```

---

## Validation Rules

### Form Field Validation

**Parent/Guardian Information**:
- First Name: Required, 2-50 characters, letters only
- Last Name: Required, 2-50 characters, letters only
- Email: Required, valid email format
- Phone: Required, valid phone format (123-456-7890 or similar)

**Student Information**:
- Student First Name: Required, 2-50 characters, letters only
- Student Last Name: Required, 2-50 characters, letters only
- Grade: Required, must select from dropdown
- Age: Required, number between 4-19

**Additional Information**:
- Start Date: Required, must select from dropdown
- How did you hear: Optional
- Comments: Optional, max 500 characters

### Validation Implementation with Zod
```typescript
const applicationFormSchema = z.object({
  parentFirstName: z.string().min(2).max(50).regex(/^[a-zA-Z\s'-]+$/),
  parentLastName: z.string().min(2).max(50).regex(/^[a-zA-Z\s'-]+$/),
  email: z.string().email(),
  phone: z.string().regex(/^\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})$/),
  studentFirstName: z.string().min(2).max(50).regex(/^[a-zA-Z\s'-]+$/),
  studentLastName: z.string().min(2).max(50).regex(/^[a-zA-Z\s'-]+$/),
  studentGrade: z.string().min(1, "Please select a grade"),
  studentAge: z.number().min(4).max(19),
  startDate: z.string().min(1, "Please select a start date"),
  howDidYouHear: z.string().optional(),
  message: z.string().max(500).optional(),
});
```

---

## Technical Specifications

### Required shadcn/ui Components to Install
```bash
npx shadcn@latest add tabs
npx shadcn@latest add card
npx shadcn@latest add badge
npx shadcn@latest add progress
npx shadcn@latest add accordion
npx shadcn@latest add select
npx shadcn@latest add separator
npx shadcn@latest add skeleton
npx shadcn@latest add scroll-area
```

### Dependencies Already Installed
- button
- input
- textarea
- label
- form
- alert

### Animation Library (Optional Enhancement)
- Framer Motion: `npm install framer-motion`
- Use for advanced step transitions and micro-interactions

### File Structure
```
app/admissions/apply/
└── page.tsx (refactored with shadcn components)

components/
├── ui/ (shadcn components)
└── apply/
    ├── application-steps.tsx (6-step feature)
    ├── application-form.tsx (form with React Hook Form)
    └── step-card.tsx (individual step display)

lib/
└── application-data.ts (step content and configuration)
```

---

## Design System Alignment

### Color Palette (from existing codebase)
- Primary Purple: `cccs-purple-primary` (#43274A)
- Accent Purple: `cccs-purple-accent`
- Light Purple: `cccs-purple-light`
- Background: `bg-white`, `bg-gray-50`
- Text: `text-foreground`, `text-muted-foreground`

### Typography (Geist fonts)
- Headings: `font-heading font-bold`
- Body: Default Geist Sans
- Sizes: `text-lg`, `text-xl`, `text-2xl`, `text-4xl`, `text-5xl`

### Spacing
- Sections: `py-20`
- Containers: `container mx-auto px-4`
- Max widths: `max-w-3xl`, `max-w-4xl`, `max-w-7xl`

### Icons
- Library: Lucide React (only)
- Usage: Calendar, ClipboardList, CheckCircle, ChevronRight, ChevronLeft, etc.

---

## Performance Considerations

1. **Image Optimization**
   - Use Next.js Image component for step images
   - Implement lazy loading for below-fold content
   - Provide appropriate srcset for responsive images

2. **Code Splitting**
   - Lazy load the 6-step component if below fold
   - Consider dynamic imports for form validation

3. **Animation Performance**
   - Use CSS transforms for animations (GPU-accelerated)
   - Avoid animating expensive properties (width, height)
   - Use `will-change` sparingly

4. **Form Performance**
   - Debounce validation on user input
   - Validate on blur, not on every keystroke
   - Optimize Zod schema for fast validation

---

## Testing Strategy

### Unit Tests
- Form validation with various input combinations
- Step navigation logic
- State management for current step

### Integration Tests
- Complete form submission flow
- Step-by-step navigation
- Error handling and display

### E2E Tests (Playwright)
- Desktop Chrome: Full application flow
- Mobile Chrome (Pixel 5): Touch interactions, responsive layout
- Mobile Safari (iPhone 12): iOS-specific behaviors

### Accessibility Tests
- Keyboard navigation through all steps
- Screen reader compatibility
- Focus management
- Color contrast validation

---

## Migration Strategy

### Phase 1: Install Dependencies
1. Install required shadcn/ui components
2. Verify all components render correctly
3. Test in isolation with Storybook (optional)

### Phase 2: Refactor Existing Form
1. Replace native inputs with shadcn Input/Select/Textarea
2. Integrate React Hook Form
3. Implement Zod validation
4. Test form submission

### Phase 3: Build 6-Step Feature
1. Create step data structure
2. Implement Tabs component with placeholder content
3. Add Progress indicator
4. Implement smooth transitions
5. Test on all devices

### Phase 4: Polish & Optimize
1. Add loading states with Skeleton
2. Implement error boundaries
3. Optimize animations
4. Conduct accessibility audit
5. Performance optimization

### Phase 5: Testing & Deployment
1. Run full test suite
2. User acceptance testing
3. Deploy to staging
4. Production deployment

---

## Success Metrics

1. **User Experience**
   - Smooth transitions (60fps)
   - No janky/choppy animations
   - Intuitive step navigation
   - Clear progress indication

2. **Accessibility**
   - 100% keyboard navigable
   - WCAG 2.1 AA compliant
   - Screen reader friendly

3. **Performance**
   - Lighthouse score ≥ 90
   - First Contentful Paint < 1.5s
   - Time to Interactive < 3s

4. **Form Completion**
   - Clear validation messages
   - High submission success rate
   - Low abandonment rate

---

## Open Questions

1. Should the 6-step process be purely informational or include interactive elements (e.g., checklist items)?
2. Should form data persist across page refreshes (localStorage)?
3. Do we need to track analytics for step navigation?
4. Should there be a "Save Draft" feature for the application form?
5. What are the exact dimensions and aspect ratios for step placeholder images?
6. Should users be able to jump to any step or navigate sequentially only?

---

## Next Steps

1. **Review this requirements document** with stakeholders
2. **Obtain final approval** on component choices and design approach
3. **Gather actual content** for the 6 steps (images, text, descriptions)
4. **Install shadcn components** and verify they work in the project
5. **Begin implementation** following the phased approach
6. **Iterate based on feedback** from testing and user research
