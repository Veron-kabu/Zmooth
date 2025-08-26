# Zmooth Wifi

Zmooth Wifi is a Hotspot Billing & PPPoE Management System built with Next.js, React, Tailwind CSS, and Radix UI. It provides admin and super admin dashboards, user authentication, billing, reporting, and more.

## Features
- Admin & Super Admin dashboards
- Hotspot and PPPoE management
- Billing and invoices
- User authentication
- Reports and analytics
- Responsive UI with Radix UI and Tailwind CSS

## Folder Structure
- `app/` - Next.js app directory (routes, layouts, pages)
- `components/` - Reusable UI and feature components
- `lib/` - Utility and API integration functions
- `hooks/` - Custom React hooks
- `stores/` - Zustand stores for state management
- `public/` - Static assets

## Getting Started
1. **Install dependencies:**
   ```sh
   pnpm install
   ```
2. **Set up environment variables:**
   - Copy `.env.example` to `.env.local` and update values as needed.
3. **Run the development server:**
   ```sh
   pnpm dev
   ```

## Dependencies
Main dependencies used in this project:
- next
- react
- react-dom
- tailwindcss
- tailwind-merge
- clsx
- zustand
- zod
- lucide-react
- radix-ui (all packages)
- framer-motion
- immer
- postcss
- autoprefixer
- sonner
- geist
- date-fns
- qrcode.react
- embla-carousel-react
- react-hook-form
- input-otp
- vaul

## .gitignore
The `.gitignore` file is already set up to ignore:
- `node_modules/`
- `.next/`, `/out/`, `/build/`
- Debug logs
- `.env*` files
- `.vercel/`
- TypeScript build info
- `next-env.d.ts`

## License
MIT
