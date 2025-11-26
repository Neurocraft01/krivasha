# Krivasha Gifting - Luxury Gifting Experience

This is a premium gifting website built with [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com/), and [TypeScript](https://www.typescriptlang.org/). It features a sophisticated "Deep Charcoal & Soft Gold" design system tailored for a luxury brand experience.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- **Luxury Design System**:
  - **Palette**: Deep Charcoal (`#1A1A1A`), Soft Gold (`#D4AF37`), Cream White (`#F7F4EF`), Blush Beige (`#E8DCC2`).
  - **Typography**: `Playfair Display` (Serif) for headings, `Inter` (Sans) for body text.
  - **Animations**: Smooth entrance animations using `Framer Motion`.

- **Core Pages**:
  - **Home**: Featured categories, best sellers, testimonials, and brand storytelling.
  - **Shop**: Full product catalog with sidebar filters (Category, Price, Occasion).
  - **Collections**: Curated collections grid (Luxury, Him/Her, Festive, Corporate).
  - **Corporate Gifting**: Dedicated B2B landing page with process steps and quote request form.
  - **Product Details**: High-fidelity product page with gallery, personalization options, and delivery estimator.
  - **About & Contact**: Brand story and contact information.

- **Functionality**:
  - **Shopping Cart**: Fully functional cart with persistent state and slide-out drawer.
  - **Admin Dashboard**: Manage products, customers, quotes, and gallery images.
  - **Gallery**: Dynamic image gallery with Supabase backend integration.
  - **Search**: Real-time product search.

## Project Structure

- `src/app`: App Router pages.
  - `shop`: Product listing with filters.
  - `collections`: Collections overview.
  - `corporate`: Corporate gifting landing page.
  - `products/[id]`: Dynamic product detail pages.
  - `admin`: Admin dashboard.
- `src/components`: Reusable UI components (Header, Footer, ProductCard, etc.).
- `src/context`: React Context (Cart, Data).
- `src/lib`: Utility functions and Supabase client.

## Tech Stack

- **Framework**: Next.js 16
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Database**: Supabase (for Gallery & Admin features)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

