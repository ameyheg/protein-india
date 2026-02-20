# ProteinForIndia

A public health initiative website designed to raise awareness about the protein deficiency crisis in India. Built with Next.js 14 (App Router), Tailwind CSS, Framer Motion, Recharts, and Shadcn/UI conventions.

## Features

- **Responsive Design**: Mobile-first architecture ensures a seamless experience across all devices.
- **The Protein Crisis Hub**: Data visualizations (Recharts) exposing the dietary gaps in the Indian population.
- **Interactive Protein Calculator**: A multi-step form considering age, weight, activity, and goals to provide a personalized daily protein target.
- **Indian Food Guide**: A comprehensive database of 50+ localized food items, filterable by dietary preference (Veg, Non-Veg, Vegan).
- **Free Meal Plans**: Structured 7-day budgets, vegetarian, and muscle-building plans.
- **Myth Busters**: 3D flippable cards debunking common misconceptions about protein in India.
- **Knowledge Hub**: SEO-optimized markdown blog pages for deep dives into nutritional science.
- **Daily Protein Tracker**: A client-side `localStorage`-based tracker to help users log their daily intake and visualize their progress towards their goals.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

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

## Project Structure

- `src/app`: Contains the App Router directory structure (`/crisis`, `/calculator`, `/food-guide`, `/meal-plans`, `/myths`, `/blog`, `/tracker`, `/about`, `/resources`).
- `src/components/ui`: UI components like Navbar, Footer, Button, Input, Tabs, etc.
- `src/data`: Static databases (`food-database.ts`, `meal-plans.ts`, `myths.ts`, `blog.ts`).
- `src/lib`: Utilities (`seo.ts`, `utils.ts`).

## Typography & Colors

Using **Plus Jakarta Sans** for a highly legible, modern feel.
The custom color palette is defined in `tailwind.config.ts` and `src/app/globals.css`:
- **Primary**: Turmeric / Deep Saffron (`#F59E0B`)
- **Secondary**: Forest Green (`#166534`)
- **Backgrounds**: Cream (`#FAFAF9`), Charcoal (`#1C1917`)

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).
