# CCCS

A modern Next.js application built with the standardized tech stack.

## Tech Stack

- **Next.js 16** - React framework for production
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn UI** - Component library built on Radix UI
- **Cloudflare Workers** - Edge deployment platform
- **Resend** - Email service for transactional emails
- **Playwright** - End-to-end testing
- **Lucide** - Icon library

## Prerequisites

- Node.js 18+
- npm or pnpm
- Cloudflare account (for deployment)
- Resend API key (for email functionality)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the `.env.local` file and add your Resend API key:

```bash
RESEND_API_KEY=your_api_key_here
```

Get your API key from [resend.com](https://resend.com)

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run Playwright tests
- `npm run test:ui` - Run Playwright tests with UI
- `npm run pages:build` - Build for Cloudflare Pages
- `npm run pages:deploy` - Deploy to Cloudflare Pages
- `npm run pages:dev` - Preview Cloudflare Pages build locally

## Project Structure

```
cccs/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── send-email/    # Email sending endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   └── ui/               # Shadcn UI components
├── lib/                  # Utility functions
├── public/               # Static assets
│   ├── graphics/         # Images and graphics
│   ├── videos/           # Video files
│   └── resources/        # Other resources
├── tests/                # Playwright tests
├── .claude/              # Claude Code agents and skills
│   ├── agents/           # Specialized agents
│   └── skills/           # Knowledge bases
├── .env.local           # Environment variables (not in git)
├── playwright.config.ts # Playwright configuration
├── wrangler.toml        # Cloudflare Workers config
└── next.config.ts       # Next.js configuration
```

## Adding Shadcn Components

To add new Shadcn UI components:

```bash
npx shadcn@latest add [component-name]
```

For example:
```bash
npx shadcn@latest add card
npx shadcn@latest add dropdown-menu
```

## Testing

Run tests with Playwright:

```bash
# Run all tests
npm run test

# Run tests in UI mode
npm run test:ui

# Run specific test file
npx playwright test tests/homepage.spec.ts
```

Tests validate that the UI looks presentable, professional, and fun across desktop and mobile devices.

## Deployment to Cloudflare Workers

### First-time Setup

1. Install Wrangler CLI globally:
```bash
npm install -g wrangler
```

2. Authenticate with Cloudflare:
```bash
wrangler login
```

3. Update `wrangler.toml` with your domain:
```toml
[env.production]
routes = [
  { pattern = "yourdomain.com", custom_domain = true }
]
```

### Deploy

```bash
# Build the project
npm run pages:build

# Deploy to Cloudflare
npm run pages:deploy
```

### Set Environment Variables in Cloudflare

```bash
wrangler secret put RESEND_API_KEY
```

## Mobile Responsiveness

This application is designed to be fully mobile responsive. All pages and components are tested across:
- Desktop (Chrome, Firefox, Safari)
- Mobile Chrome (Android)
- Mobile Safari (iOS)

## Icons

All icons use Lucide React. Import icons like this:

```tsx
import { Mail, Send, User } from 'lucide-react'
```

Browse available icons at [lucide.dev](https://lucide.dev)

## Email Integration

The contact form API is set up at `/api/send-email`. Update the recipient email in:

```typescript
// app/api/send-email/route.ts
to: ['your-email@example.com'], // Replace with your email
```

## Claude Code Agents

This project includes specialized Claude Code agents for:

- Code review and refactoring
- Git workflow assistance
- UI/UX design (digital artist, premium UX designer)
- Shadcn component assistance
- Motion and animation architecture
- Product strategy
- System architecture

Skills available:
- Shadcn UI documentation
- Tailwind CSS reference
- Cloudflare Workers guides
- Algorithmic art with p5.js

## Development Notes

- Use Lucide for ALL icons (no other icon libraries)
- Maintain mobile responsiveness for all features
- Test with Playwright to ensure professional appearance
- Follow the Shadcn UI component patterns
- Configure proper SEO metadata in page layouts

## License

Private project
