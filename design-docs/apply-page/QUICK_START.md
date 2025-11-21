# Apply Page - Quick Start Guide

## TL;DR

Building an improved Apply page with a smooth, non-choppy 6-step application process feature using shadcn/ui components.

---

## Install Components (5 minutes)

```bash
npx shadcn@latest add tabs card badge progress select separator accordion skeleton scroll-area
```

**Total**: 9 new components
**Already installed**: button, input, textarea, form, alert, label

---

## Required Shadcn Components

| Component | Purpose | Why? |
|-----------|---------|------|
| **Tabs** | 6-step navigation | Smooth transitions, keyboard accessible |
| **Card** | Containers | Consistent styling, semantic structure |
| **Progress** | Progress bar | Visual feedback of completion |
| **Badge** | Step numbers | Visual indicators (1-6) |
| **Select** | Dropdowns | Better than native `<select>` |
| **Separator** | Section dividers | Clean visual breaks |
| **Accordion** | Mobile alternative | Better UX on small screens |
| **Skeleton** | Loading states | Smooth loading experience |
| **ScrollArea** | Smooth scrolling | Optimize overflowing content |

---

## The 6 Steps (Placeholder Content)

1. **Learn About CCCS** - Discover our mission and values
2. **Schedule a Campus Visit** - Tour our facilities
3. **Submit Your Application** - Complete the form
4. **Family Interview** - Meet with admissions team
5. **Application Review** - We review your application
6. **Welcome to CCCS!** - Complete enrollment

---

## Key Features to Implement

### 1. Smooth Transitions
```css
/* Add to globals.css */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.tab-content-enter {
  animation: fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### 2. Progress Tracking
```tsx
const [currentStep, setCurrentStep] = useState(1);
const [completedSteps, setCompletedSteps] = useState<number[]>([]);
const progressPercentage = ((currentStep - 1) / 5) * 100;
```

### 3. Responsive Design
- **Desktop**: Horizontal Tabs
- **Tablet**: Scrollable Tabs
- **Mobile**: Accordion (vertical)

---

## Component Hierarchy (Visual)

```
Apply Page
│
├─ Hero Section
│  └─ Text + Background
│
├─ Campus Tour CTA
│  └─ Card
│     ├─ Icon
│     ├─ Title
│     ├─ Description
│     └─ CTA Button
│
├─ 6-Step Application Process (NEW!)
│  ├─ Section Heading
│  ├─ Progress Bar
│  └─ Tabs
│     ├─ TabsList (6 triggers with badges)
│     └─ TabsContent (for each step)
│        ├─ Card
│        │  ├─ Badge (step number)
│        │  ├─ Image
│        │  ├─ Title
│        │  ├─ Description
│        │  ├─ Content
│        │  └─ Navigation (Prev/Next)
│        └─ Separator
│
└─ Application Form
   └─ Card
      └─ React Hook Form
         ├─ Parent Info (First, Last, Email, Phone)
         ├─ Student Info (First, Last, Grade, Age)
         ├─ Additional Info (Start Date, Referral, Comments)
         └─ Submit Button
```

---

## Implementation Checklist

### Phase 1: Setup
- [ ] Install 9 shadcn components
- [ ] Create `/lib/application-data.ts` (step content)
- [ ] Create `/lib/schemas/application-schema.ts` (Zod validation)

### Phase 2: 6-Step Feature
- [ ] Create `/components/apply/application-steps.tsx`
- [ ] Implement Tabs with 6 steps
- [ ] Add Progress bar
- [ ] Add smooth transitions (CSS)
- [ ] Add Next/Previous navigation
- [ ] Make responsive (Accordion on mobile)

### Phase 3: Form Refactor
- [ ] Create `/components/apply/application-form.tsx`
- [ ] Replace native inputs with shadcn Input
- [ ] Replace native selects with shadcn Select
- [ ] Integrate React Hook Form
- [ ] Add Zod validation
- [ ] Test form submission

### Phase 4: Polish
- [ ] Add loading states (Skeleton)
- [ ] Optimize images (Next.js Image)
- [ ] Add hover effects
- [ ] Fine-tune animations
- [ ] Test on all devices

### Phase 5: Testing
- [ ] Keyboard navigation
- [ ] Screen reader compatibility
- [ ] Mobile testing (Chrome, Safari)
- [ ] Desktop testing
- [ ] Playwright tests
- [ ] Lighthouse audit (target: ≥90)

---

## Code Snippets

### Step Data Structure
```typescript
// lib/application-data.ts
export const applicationSteps = [
  {
    id: 1,
    title: "Learn About CCCS",
    description: "Discover our mission, values, and Christ-centered approach.",
    image: "/apply/placeholder-step-1.jpg",
    content: "Explore our website to learn about our devotional, relational, missional...",
  },
  // ... 5 more steps
];
```

### Tabs Implementation
```tsx
<Tabs value={`step-${currentStep}`} onValueChange={handleStepChange}>
  <TabsList className="grid grid-cols-6 w-full">
    {[1,2,3,4,5,6].map((step) => (
      <TabsTrigger key={step} value={`step-${step}`}>
        <Badge>{step}</Badge>
        Step {step}
      </TabsTrigger>
    ))}
  </TabsList>

  <TabsContent value="step-1">
    <Card>
      <CardHeader>
        <CardTitle>Learn About CCCS</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Step content */}
      </CardContent>
    </Card>
  </TabsContent>
  {/* ... 5 more TabsContent */}
</Tabs>
```

### Form with React Hook Form
```tsx
const form = useForm({
  resolver: zodResolver(applicationFormSchema),
});

<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)}>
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
    {/* More fields... */}
    <Button type="submit">Submit Application</Button>
  </form>
</Form>
```

---

## Common Pitfalls to Avoid

1. **Choppy Animations**
   - ❌ Don't animate `width`, `height`, `padding`
   - ✅ Do animate `transform`, `opacity`
   - ✅ Use `cubic-bezier` timing functions

2. **Poor Mobile UX**
   - ❌ Don't force horizontal tabs on mobile
   - ✅ Do use Accordion component on small screens
   - ✅ Test on real devices

3. **Accessibility Issues**
   - ❌ Don't forget keyboard navigation
   - ✅ Do add ARIA labels
   - ✅ Test with screen readers
   - ✅ Ensure color contrast ≥4.5:1

4. **Form Validation**
   - ❌ Don't validate on every keystroke
   - ✅ Do validate on blur
   - ✅ Show clear error messages
   - ✅ Use Zod for schema validation

5. **Performance**
   - ❌ Don't load all step images at once
   - ✅ Do use Next.js Image component
   - ✅ Implement lazy loading
   - ✅ Optimize bundle size

---

## Animation Specifications

```css
/* Smooth transitions */
.tab-content {
  animation: fadeIn 0.3s ease-in-out;
}

/* Card hover effects */
.step-card {
  transition: all 0.2s ease-in-out;
}

.step-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(67, 39, 74, 0.12);
}

/* Progress bar */
.progress-bar {
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
```

**Target**: 60fps (16.67ms per frame)
**Tools**: Chrome DevTools Performance tab

---

## Responsive Breakpoints

```tsx
{/* Desktop: Horizontal Tabs */}
<div className="hidden lg:block">
  <Tabs>...</Tabs>
</div>

{/* Tablet: Scrollable Tabs */}
<div className="hidden md:block lg:hidden">
  <ScrollArea className="w-full">
    <Tabs>...</Tabs>
  </ScrollArea>
</div>

{/* Mobile: Accordion */}
<div className="md:hidden">
  <Accordion>...</Accordion>
</div>
```

---

## Testing Commands

```bash
# Run all tests
npm run test

# Run Playwright UI mode
npm run test:ui

# Run specific test file
npx playwright test tests/apply-page.spec.ts

# Run linting
npm run lint

# Build for production
npm run build

# Start dev server
npm run dev
```

---

## File Locations

```
/Users/keithkowalski/projects/cccs/

├── app/admissions/apply/page.tsx          # Main apply page
├── components/ui/                          # Shadcn components
├── components/apply/                       # Apply-specific components
│   ├── application-steps.tsx              # 6-step feature
│   ├── step-card.tsx                      # Individual step
│   └── application-form.tsx               # Form component
├── lib/application-data.ts                # Step content
├── lib/schemas/application-schema.ts      # Zod validation
└── design-docs/apply-page/                # This documentation
    ├── requirements.md                    # Full requirements
    ├── component-mapping.md               # Component guide
    ├── IMPLEMENTATION_PLAN.md             # Detailed plan
    └── QUICK_START.md                     # This file
```

---

## Keyboard Navigation

| Key | Action |
|-----|--------|
| `Tab` | Move to next interactive element |
| `Shift + Tab` | Move to previous element |
| `Arrow Left/Right` | Navigate between tabs |
| `Enter/Space` | Activate button/trigger |
| `Escape` | Close modal/dialog |

---

## WCAG 2.1 AA Checklist

- [ ] Color contrast ≥ 4.5:1
- [ ] Focus indicators visible
- [ ] Keyboard navigable
- [ ] Screen reader friendly
- [ ] Text resizable to 200%
- [ ] No information by color alone
- [ ] Form labels associated with inputs
- [ ] Error messages descriptive

---

## Performance Targets

| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 3.0s |
| Cumulative Layout Shift | < 0.1 |
| Lighthouse Score | ≥ 90 |
| Animation FPS | 60fps |

---

## Questions Before Starting

1. Do you have actual content (images/text) for the 6 steps?
2. Should users navigate sequentially or jump to any step?
3. Do we need analytics tracking?
4. Should form data persist (localStorage)?
5. Any specific deadline?

---

## Estimated Time

- **Setup**: 30 minutes
- **6-Step Feature**: 2-3 hours
- **Form Refactor**: 2 hours
- **Polish**: 1-2 hours
- **Testing**: 2 hours
- **Total**: 7.5-9.5 hours

---

## Resources

- [Shadcn Docs](https://ui.shadcn.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod Validation](https://zod.dev/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Next.js Image](https://nextjs.org/docs/api-reference/next/image)

---

## Ready to Start?

1. Install components: `npx shadcn@latest add tabs card badge progress select separator accordion skeleton scroll-area`
2. Create data structure in `/lib/application-data.ts`
3. Build 6-step component in `/components/apply/application-steps.tsx`
4. Refactor form with React Hook Form
5. Test, test, test!

---

**Last Updated**: 2025-11-20
**Author**: Claude Code (Shadcn Requirements Analyzer)
