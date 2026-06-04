# Student Dashboard

## Overview

A futuristic student learning dashboard built using Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

The dashboard fetches course data from Supabase and displays it in a responsive Bento Grid layout with smooth animations and interactive UI components.

---

## Tech Stack

* Next.js (App Router)
* Supabase
* Tailwind CSS
* Framer Motion
* Lucide React
* TypeScript

---

## Features

* Server-side data fetching using Next.js Server Components
* Dynamic course cards fetched from Supabase
* Animated progress indicators
* Staggered page load animations
* Sidebar navigation with Framer Motion layout animations
* Responsive Bento Grid layout
* Loading skeletons
* Error handling for failed database requests
* Dynamic Lucide icons based on database values

---

## Server / Client Component Split

### Server Components

* app/page.tsx

Used for fetching course data from Supabase securely on the server before rendering.

### Client Components

* Sidebar.tsx
* CourseCard.tsx
* MotionWrapper.tsx
* MobileNav.tsx

Used for Framer Motion animations and interactive UI behavior.

---

## Environment Variables

Create a `.env.local` file:

NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=

---

## Run Locally

npm install

npm run dev

---

## Challenges Faced

* Setting up Supabase connection with Next.js
* Rendering dynamic icons from database values
* Implementing staggered animations with Framer Motion
* Maintaining responsive layouts across desktop, tablet, and mobile devices
