# AI Coding Agent Instructions for Esenciales Urbanos E-commerce

## Project Overview
This is a Next.js 16 e-commerce website for "Esenciales Urbanos" - a Peruvian polo shirt store specializing in vintage-washed premium polos. The site features a modern, minimalist design with Spanish language content and includes an AI-powered sales chatbot.

## Tech Stack & Architecture
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript with strict mode enabled
- **Styling**: Tailwind CSS v4 with custom CSS variables and dark mode support
- **UI Components**: shadcn/ui (Radix UI primitives) with "new-york" style
- **Icons**: Lucide React
- **AI Integration**: Vercel AI SDK with OpenAI GPT-4o-mini for chatbot functionality
- **Package Manager**: pnpm
- **Fonts**: Geist (sans) and Geist Mono (mono)
- **Analytics**: Vercel Analytics

## Key Files & Structure
- `app/layout.tsx`: Root layout with metadata, fonts, and analytics
- `app/page.tsx`: Homepage with hero carousel, product grid, and sections
- `app/actions.ts`: Server actions for AI chatbot (uses "use server")
- `components/`: Custom components using shadcn/ui
  - `product-grid.tsx`: Hardcoded product data with Card components
  - `hero-carousel.tsx`: Auto-rotating image carousel (client component)
  - `chatbot.tsx`: Floating chat widget with AI integration
- `lib/utils.ts`: Tailwind class merging utility (`cn` function)
- `components/ui/`: shadcn/ui components (accordion, button, card, etc.)

## Development Workflow
- **Start dev server**: `pnpm dev`
- **Build**: `pnpm build` (TypeScript errors ignored in config)
- **Lint**: `pnpm lint` (ESLint)
- **Start production**: `pnpm start`
- Images are unoptimized (`next.config.mjs`) for static hosting compatibility

## Coding Patterns & Conventions
- **Imports**: Use absolute paths with `@/` aliases (configured in `tsconfig.json`)
- **Components**: Functional components with TypeScript, client components marked with `"use client"`
- **Styling**: Tailwind classes with CSS variables for theming, responsive design (sm/md/lg breakpoints)
- **AI Chat**: Server actions in `app/actions.ts`, prompt engineering for sales assistant persona
- **Product Data**: Currently hardcoded arrays in components (no database/backend)
- **Currency**: Peruvian Soles (S/), displayed as "S/{price}"
- **Language**: Spanish throughout the UI and AI responses

## Component Examples
- Use `Card` from shadcn/ui for product displays with `CardContent` wrapper
- Image components use Next.js `Image` with `fill` and `aspect-square` for responsive sizing
- Buttons use shadcn/ui `Button` with variants (`outline`, `ghost`) and sizes (`sm`, `lg`)
- Navigation uses Next.js `Link` components

## AI Integration Details
- Chatbot uses `generateText` from Vercel AI SDK
- Model: `openai/gpt-4o-mini`
- Prompt includes product catalog, pricing, and sales guidelines
- Error handling with try/catch in client component

## Deployment Considerations
- Designed for Vercel hosting (Analytics integration)
- Static images in `public/images/`
- WhatsApp integration for customer contact
- No database - all data is static/client-side

## Common Tasks
- Adding products: Update hardcoded arrays in `product-grid.tsx`
- Styling changes: Modify Tailwind classes or CSS variables in `globals.css`
- AI behavior: Edit prompt in `app/actions.ts`
- New sections: Add to `app/page.tsx` with responsive grid layouts