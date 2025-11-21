# Apply Page - Component Mapping Guide

## Quick Reference: Shadcn Components Needed

| Component | Status | Purpose | Priority |
|-----------|--------|---------|----------|
| Tabs | Need to Install | 6-step navigation | HIGH |
| Card | Need to Install | Content containers | HIGH |
| Badge | Need to Install | Step indicators | MEDIUM |
| Progress | Need to Install | Progress bar | MEDIUM |
| Select | Need to Install | Form dropdowns | HIGH |
| Separator | Need to Install | Visual dividers | LOW |
| Accordion | Need to Install | Mobile alternative | MEDIUM |
| Skeleton | Need to Install | Loading states | LOW |
| ScrollArea | Need to Install | Smooth scrolling | LOW |
| Button | ✓ Installed | Actions | - |
| Input | ✓ Installed | Form fields | - |
| Textarea | ✓ Installed | Comments field | - |
| Alert | ✓ Installed | Success/Error | - |
| Form | ✓ Installed | Form handling | - |

---

## Installation Command

```bash
npx shadcn@latest add tabs card badge progress select separator accordion skeleton scroll-area
```

---

## Component Usage by Section

### Section 1: Hero Section (Existing)
**No new components needed** - Keep existing custom styling
```tsx
<section className="bg-cccs-purple-primary text-white py-20">
  {/* Existing hero content */}
</section>
```

---

### Section 2: Campus Tour CTA
**Components**: `Card`, `Badge` (optional)

**Before** (native HTML):
```tsx
<section className="py-20 bg-cccs-purple-light">
  <div className="max-w-3xl mx-auto text-center">
    <div className="w-20 h-20 bg-cccs-purple-primary rounded-full">
      <Calendar className="h-10 w-10 text-white" />
    </div>
    <SectionHeading centered>Schedule a Campus Tour</SectionHeading>
    <p className="text-lg">...</p>
  </div>
</section>
```

**After** (with shadcn Card):
```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

<section className="py-20 bg-cccs-purple-light">
  <div className="max-w-3xl mx-auto">
    <Card className="border-none shadow-lg">
      <CardHeader className="text-center">
        <div className="w-20 h-20 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <Calendar className="h-10 w-10 text-white" />
        </div>
        <CardTitle className="text-3xl font-heading">Schedule a Campus Tour</CardTitle>
        <CardDescription className="text-lg">
          We'd love to show you around! Experience our classrooms...
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <p className="text-lg">
          Call us at <a href="tel:5207312100">...</a>
        </p>
        <CTAButton href="tel:5207312100" variant="primary" size="lg">
          Call to Schedule Tour
        </CTAButton>
      </CardContent>
    </Card>
  </div>
</section>
```

---

### Section 3: 6-Step Application Process (NEW)
**Components**: `Tabs`, `Card`, `Badge`, `Progress`, `Button`

**Implementation**:
```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

<section className="py-20 bg-white">
  <div className="container mx-auto px-4">
    <div className="max-w-6xl mx-auto">
      <SectionHeading centered subtitle="Your path to joining the CCCS Warriors family">
        Application Process
      </SectionHeading>

      {/* Progress Indicator */}
      <div className="mt-8 mb-12">
        <Progress value={(currentStep / 6) * 100} className="h-2" />
        <p className="text-center text-sm text-muted-foreground mt-2">
          Step {currentStep} of 6
        </p>
      </div>

      {/* Tabs Component for Steps */}
      <Tabs value={`step-${currentStep}`} onValueChange={handleStepChange} className="w-full">
        <TabsList className="grid grid-cols-6 w-full mb-8">
          {[1, 2, 3, 4, 5, 6].map((step) => (
            <TabsTrigger
              key={step}
              value={`step-${step}`}
              className="relative"
              disabled={step > highestStepReached}
            >
              <Badge
                variant={currentStep === step ? "default" : "outline"}
                className="absolute -top-2 -right-2"
              >
                {step}
              </Badge>
              <span className="hidden sm:inline">Step {step}</span>
              <span className="sm:hidden">{step}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Step Content */}
        {applicationSteps.map((step) => (
          <TabsContent key={step.id} value={`step-${step.id}`} className="mt-6">
            <Card className="border-2 border-cccs-purple-light">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="mb-2">Step {step.id}</Badge>
                  {step.isCompleted && (
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  )}
                </div>
                <CardTitle className="text-2xl">{step.title}</CardTitle>
                <CardDescription className="text-lg">{step.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Step Image */}
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Step Content */}
                <div className="prose max-w-none">
                  <p>{step.content}</p>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-4">
                  <Button
                    variant="outline"
                    onClick={() => handlePreviousStep()}
                    disabled={currentStep === 1}
                  >
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    Previous
                  </Button>
                  <Button
                    onClick={() => handleNextStep()}
                    disabled={currentStep === 6}
                  >
                    Next
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  </div>
</section>
```

**Mobile Alternative** (Accordion):
```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

{/* On mobile, use Accordion instead of Tabs */}
<div className="lg:hidden">
  <Accordion type="single" collapsible value={`step-${currentStep}`}>
    {applicationSteps.map((step) => (
      <AccordionItem key={step.id} value={`step-${step.id}`}>
        <AccordionTrigger className="text-lg font-semibold">
          <div className="flex items-center gap-3">
            <Badge>{step.id}</Badge>
            {step.title}
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <Card className="border-none">
            {/* Same content as Tabs version */}
          </Card>
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
</div>
```

---

### Section 4: Application Form
**Components**: `Card`, `Form`, `Input`, `Select`, `Textarea`, `Button`, `Separator`, `Alert`

**Before** (native HTML form):
```tsx
<form onSubmit={handleSubmit} className="bg-cccs-purple-light rounded-lg p-8">
  <input type="text" id="parentFirstName" name="parentFirstName" required />
  <select id="studentGrade" name="studentGrade" required>...</select>
  <textarea id="message" name="message" />
  <button type="submit">Submit Application</button>
</form>
```

**After** (with React Hook Form + shadcn components):
```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Form Schema
const formSchema = z.object({
  parentFirstName: z.string().min(2, "First name must be at least 2 characters"),
  parentLastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})$/, "Invalid phone number"),
  studentFirstName: z.string().min(2),
  studentLastName: z.string().min(2),
  studentGrade: z.string().min(1, "Please select a grade"),
  studentAge: z.coerce.number().min(4).max(19),
  startDate: z.string().min(1, "Please select a start date"),
  howDidYouHear: z.string().optional(),
  message: z.string().max(500).optional(),
});

// Component
const form = useForm<z.infer<typeof formSchema>>({
  resolver: zodResolver(formSchema),
  defaultValues: {
    parentFirstName: "",
    parentLastName: "",
    // ...
  },
});

<Card className="border-none shadow-xl">
  <CardHeader>
    <div className="w-20 h-20 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-4">
      <ClipboardList className="h-10 w-10 text-white" />
    </div>
    <CardTitle className="text-3xl text-center">Application Form</CardTitle>
    <CardDescription className="text-center text-lg">
      Complete the form below to begin the application process.
    </CardDescription>
  </CardHeader>
  <CardContent>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Parent/Guardian Information */}
        <div className="space-y-4">
          <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary">
            Parent/Guardian Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="parentFirstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="John" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="parentLastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Email and Phone fields... */}
          </div>
        </div>

        <Separator />

        {/* Student Information */}
        <div className="space-y-4">
          <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary">
            Student Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Student fields... */}
            <FormField
              control={form.control}
              name="studentGrade"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Applying for Grade *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Grade" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="K">Kindergarten</SelectItem>
                      <SelectItem value="1">1st Grade</SelectItem>
                      <SelectItem value="2">2nd Grade</SelectItem>
                      {/* ... */}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Separator />

        {/* Additional Information */}
        <div className="space-y-4">
          <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary">
            Additional Information
          </h3>
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Questions or Comments</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us anything else you'd like us to know..."
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Optional: Share any questions or special considerations
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Submitting..." : "Submit Application"}
        </Button>
      </form>
    </Form>
  </CardContent>
</Card>
```

---

### Section 5: Success State
**Components**: `Alert` (already installed), `Card`

**Before**:
```tsx
<div className="bg-green-50 border-2 border-green-200 rounded-lg p-8">
  <CheckCircle className="h-16 w-16 text-green-600 mx-auto" />
  <h3>Application Submitted!</h3>
</div>
```

**After** (with Alert):
```tsx
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

<Alert className="border-green-200 bg-green-50">
  <CheckCircle className="h-5 w-5 text-green-600" />
  <AlertTitle className="text-green-800 text-xl font-bold">
    Application Submitted!
  </AlertTitle>
  <AlertDescription className="text-green-700">
    Thank you for your interest in CCCS Warriors. We've received your application
    and will contact you within 1-2 business days.
  </AlertDescription>
</Alert>
```

---

## Animation Classes for Smooth Transitions

Add to `globals.css`:

```css
/* Smooth tab transitions */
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

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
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

/* Progress indicator smooth animation */
.progress-bar {
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Badge pulse effect for current step */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.badge-current {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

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

## State Management Example

```tsx
"use client";

import { useState } from "react";

export default function ApplyPage() {
  // Step navigation state
  const [currentStep, setCurrentStep] = useState(1);
  const [highestStepReached, setHighestStepReached] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  // Form state
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleStepChange = (value: string) => {
    const step = parseInt(value.replace("step-", ""));
    setCurrentStep(step);
    if (step > highestStepReached) {
      setHighestStepReached(step);
    }
  };

  const handleNextStep = () => {
    if (currentStep < 6) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      setCompletedSteps([...completedSteps, currentStep]);
      if (nextStep > highestStepReached) {
        setHighestStepReached(nextStep);
      }
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Calculate progress percentage
  const progressPercentage = ((currentStep - 1) / 5) * 100; // 0% at step 1, 100% at step 6

  // ...rest of component
}
```

---

## Testing Checklist

### Functionality
- [ ] All 6 steps display correctly
- [ ] Navigation between steps works (Next/Previous buttons)
- [ ] Tab clicks navigate to correct step
- [ ] Progress bar updates correctly
- [ ] Form validation works on all fields
- [ ] Form submits successfully
- [ ] Success message displays after submission
- [ ] Error handling works properly

### Smooth Interactions
- [ ] No janky/choppy transitions between steps
- [ ] Smooth fade-in animations
- [ ] Progress bar animates smoothly
- [ ] Button hover states are smooth
- [ ] No layout shift during transitions
- [ ] 60fps animations (check with DevTools)

### Responsive Design
- [ ] Desktop: Horizontal tabs display correctly
- [ ] Tablet: Tabs are scrollable or wrapped
- [ ] Mobile: Accordion works properly
- [ ] Touch interactions work on mobile
- [ ] Images scale appropriately
- [ ] Text is readable on all screen sizes

### Accessibility
- [ ] Keyboard navigation works (Tab, Arrow keys, Enter, Escape)
- [ ] Focus indicators visible
- [ ] Screen reader announces steps correctly
- [ ] Form labels associated with inputs
- [ ] Error messages announced
- [ ] Color contrast passes WCAG AA

### Performance
- [ ] First paint < 1.5s
- [ ] Images lazy load
- [ ] No console errors
- [ ] Lighthouse score ≥ 90

---

## Quick Start Implementation

1. **Install components**:
   ```bash
   npx shadcn@latest add tabs card badge progress select separator accordion skeleton scroll-area
   ```

2. **Create data file** (`lib/application-data.ts`):
   ```tsx
   export const applicationSteps = [
     { id: 1, title: "Learn About CCCS", description: "...", image: "/placeholder-1.jpg", content: "..." },
     // ... 6 steps total
   ];
   ```

3. **Update apply page** (`app/admissions/apply/page.tsx`):
   - Import shadcn components
   - Replace native form with React Hook Form
   - Add 6-step Tabs component
   - Implement smooth transitions

4. **Test thoroughly**:
   - Run Playwright tests
   - Check all devices
   - Validate accessibility
   - Performance audit

---

## Summary

This component mapping provides:
- ✅ Specific shadcn component recommendations
- ✅ Before/after code examples
- ✅ Animation CSS for smooth interactions
- ✅ Responsive patterns for mobile/tablet/desktop
- ✅ State management approach
- ✅ Testing checklist

All components follow the New York style, use Lucide icons, and integrate seamlessly with the existing CCCS design system.
