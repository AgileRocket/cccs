# GEMINI.md

## Project Overview

This is a modern, mobile-responsive marketing website for a school, built with Next.js, TypeScript, and Tailwind CSS. It features a clean and professional design with a focus on user experience. Key technologies include:

- **Next.js:** A React framework for building server-rendered and statically generated web applications.
- **TypeScript:** A statically typed superset of JavaScript that adds type safety to the codebase.
- **Tailwind CSS:** A utility-first CSS framework for rapid UI development.
- **Shadcn UI:** A collection of re-usable UI components built on Radix UI and Tailwind CSS.
- **Playwright:** A framework for end-to-end testing, ensuring the application is professional and bug-free.
- **Cloudflare Pages:** A platform for deploying and hosting the website.
- **Resend:** An email service for handling the contact form submissions.

## Building and Running

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
npm install
```

### Development

To run the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Building

To build the application for production:

```bash
npm run build
```

### Testing

To run the end-to-end tests:

```bash
npm run test
```

To run the tests with a UI for debugging:

```bash
npm run test:ui
```

## Development Conventions

- **Styling:** The project uses Tailwind CSS for styling. All new components and styles should adhere to the utility-first approach.
- **Components:** New UI components should be built using Shadcn UI where possible. To add new Shadcn components, run `npx shadcn-vue@latest add [component-name]`.
- **Icons:** The project uses Lucide for all icons. No other icon libraries should be used.
- **Testing:** All new features should be accompanied by Playwright tests to ensure the UI remains professional and bug-free across all supported devices.
- **Mobile Responsiveness:** All pages and components are designed to be fully mobile responsive.
- **Code Quality:** Run the linter to ensure code quality and consistency:

```bash
npm run lint
```
