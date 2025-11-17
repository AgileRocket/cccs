# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

CCCS is a Next.js 15 application built with TypeScript, Tailwind CSS v4, and Shadcn UI (New York style), designed for deployment on Cloudflare Workers via `@cloudflare/next-on-pages`.

## Development Commands

```bash
# Development
npm run dev                 # Start dev server at http://localhost:3000

# Building & Production
npm run build              # Standard Next.js build
npm run start              # Start production server
npm run pages:build        # Build for Cloudflare Pages deployment
npm run pages:deploy       # Deploy to Cloudflare Workers

# Testing
npm run test               # Run all Playwright tests (Desktop Chrome, Mobile Chrome, Mobile Safari)
npm run test:ui            # Run Playwright with UI mode
npx playwright test tests/[filename].spec.ts  # Run specific test file

# Linting
npm run lint              # Run ESLint
```

## Tech Stack & Dependencies

- **Next.js 15** with App Router (RSC enabled)
- **TypeScript 5**
- **Tailwind CSS v4** (using @tailwindcss/postcss)
- **Shadcn UI** (New York style, neutral base color, CSS variables enabled)
- **Lucide React** - ONLY icon library (no alternatives)
- **Resend** - Email sending service
- **React Hook Form + Zod** - Form handling and validation
- **Cloudflare Workers** - Deployment target via `@cloudflare/next-on-pages`

## Architecture

### App Structure

```
app/
├── api/send-email/route.ts  # Email API endpoint using Resend
├── layout.tsx              # Root layout with Geist fonts
├── page.tsx                # Homepage
└── globals.css             # Tailwind v4 @import syntax
```

### Component Organization

- `components/ui/` - Shadcn UI components (managed by CLI)
- `lib/utils.ts` - Contains `cn()` helper for className merging (clsx + tailwind-merge)
- Import aliases configured: `@/components`, `@/lib`, `@/hooks`, `@/ui`

### Email API

The `/api/send-email` endpoint accepts POST requests with:
- `name`, `email`, `message` fields
- Uses Resend service with `RESEND_API_KEY` env variable
- Currently configured to send to 'your-email@example.com' (app/api/send-email/route.ts:20)

## Shadcn UI Configuration

- Style: **new-york**
- Icon library: **lucide** (strictly enforced)
- Base color: **neutral**
- CSS Variables: enabled
- RSC: enabled
- TypeScript: enabled
- No prefix on component classes

Add components with:
```bash
npx shadcn@latest add [component-name]
```

## Environment Variables

Required for development:
```
RESEND_API_KEY=your_api_key_here
```

Set in Cloudflare Workers:
```bash
wrangler secret put RESEND_API_KEY
```

## Cloudflare Workers Deployment

The project uses `@cloudflare/next-on-pages` adapter:
1. Build: `npm run pages:build` (outputs to `.vercel/output/static`)
2. Preview locally: `npm run pages:dev`
3. Deploy: `npm run pages:deploy`
4. Configure custom domain in `wrangler.toml` under `[env.production].routes`

## Testing Philosophy

Playwright tests validate:
- Professional, presentable, and fun UI appearance
- Desktop and mobile responsiveness (Chrome Desktop, Pixel 5, iPhone 12)
- Tests run automatically with dev server on `localhost:3000`

## Fonts

Uses Geist Sans and Geist Mono (Google Fonts) loaded in `app/layout.tsx` with CSS variables:
- `--font-geist-sans`
- `--font-geist-mono`

## Critical Constraints

- **Icons**: ONLY use Lucide React (import from 'lucide-react')
- **Tailwind v4**: Uses new `@import` syntax in globals.css
- **Mobile-first**: All features must be responsive
- **Cloudflare Workers**: Be mindful of edge runtime limitations (no Node.js APIs in client code)
