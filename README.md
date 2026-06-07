# NexusEdu Next-Gen Learning Dashboard

Welcome to the **NexusEdu Student OS Dashboard**, a futuristic, highly animated, dark-themed education dashboard prototype built with Next.js, Tailwind CSS, Framer Motion, and Supabase.

---

## 🚀 Key Architectural Choices

### 1. Hybrid Client/Server Component Split
We optimized load times and interactivity by dividing our tree into React Server Components (RSC) and Client Components:
- **Server components (`src/app/page.tsx` & database fetcher)**: Handles dynamic data extraction from Supabase (RSC). It pulls course progress details securely on the server and feeds them directly into the Bento grid.
- **Client components (`src/components/...` & animations)**: Components requiring interactive feedback, state, or animations (Sidebar clicks, hover springs, pulsing custom progress bars, dynamic tooltips, and calendar flickers) are declared with `"use client"`.

### 2. Dual-Mode Database Fetcher with Offline Fallback
To run the dashboard immediately without configuring external databases, `src/lib/supabase.ts` features a dual-mode client:
- **Connected Mode**: If `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are provided in `.env.local`, it queries your live Supabase PostgreSQL database.
- **Offline Mode**: If configuration parameters are missing, the server automatically switches to local fallback data with a **400ms delay** to preserve layout pacing and transitions.

### 3. Balanced Bento Grid & Full Responsiveness
To make the dashboard look like a premium tool, we built a perfectly balanced grid layout:
- **Desktop (>1024px)**: Left expanded Sidebar. Right 4-column grid: Greeting Hero (3 cols) + Goal Target (1 col) | 4 Course Cards (1 col each) | Activity grid (2 cols) + Leaderboard standings (2 cols).
- **Tablet (768px - 1024px)**: Left icons-only Sidebar. Right 2-column grid layout (cards wrap down).
- **Mobile (<768px)**: Bottom sticky bar. Vertical single-column list view.

---

## ⚡ Setup & Run Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables Setup
Copy the template to create your local env configuration:
```bash
cp .env.example .env.local
```
Add your live Supabase database URL and anon API key to `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key-here
```
*Note: If you leave these blank, the dashboard automatically resolves using local offline fallback data.*

### 3. Supabase Schema Script
To provision your database, create a table named `courses` with the following columns:
```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0,
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed Data (3-4 rows)
insert into courses (title, progress, icon_name, created_at) values
('Advanced React Patterns', 78, 'Atom', now() - interval '10 days'),
('Framer Motion Masterclass', 45, 'Sparkles', now() - interval '5 days'),
('Next.js App Router & Server Components', 92, 'Globe', now() - interval '2 days'),
('Database Design with Supabase & Postgres', 60, 'Database', now() - interval '1 day');
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## ✨ Micro-Interactions & Animation Specs
- **Entrance Stagger**: Bento cards fade in and translate up on Y-axis by 25px sequentially with a 0.1s stagger delay.
- **Spring Hover**: Hovering elevates cards (`scale: 1.018`) with natural, non-linear spring physics: `{ type: "spring", stiffness: 300, damping: 20 }`.
- **Layout Snapping**: Sidebar links share a `<motion.span>` layout element using `layoutId` to slide background glows between active selections.
- **Flame Flicker**: The daily streak flame flickers continuously: `scale: [1, 1.08, 1], y: [0, -3, 0]`.
- **Custom Progress Slider**: Course progress indicators slide from `width: 0` to target percentage with a spring bounce on mount.
