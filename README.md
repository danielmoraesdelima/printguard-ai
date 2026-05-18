# PrintGuard AI

Enterprise platform for printer fleet monitoring, toner stock management, print quota control, and AI-powered insights — built with Next.js 16 and deployed on Vercel.

## Features

- **Fleet Dashboard** — Real-time KPIs, ESG metrics, monthly trends, AI insight feed
- **Printer Monitoring** — SNMP-based status, toner levels, per-printer activity timeline
- **Toner Inventory** — Stock control, critical alerts, replenishment history, sector breakdown
- **Quota Management** — Per-user/department print quotas with utilization tracking
- **AI Insights** — Automated analysis of waste, anomalies, and cost optimization recommendations
- **Executive Reports** — PDF/CSV exports, scheduled reports, ESG impact reporting
- **Settings** — User management, SNMP config, notification rules, AI integration

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Charts | Recharts |
| Database | Supabase (PostgreSQL + Auth) |
| AI | OpenAI API |
| Deployment | Vercel |

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/your-org/printguard-ai.git
cd printguard-ai
pnpm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in your Supabase and OpenAI credentials (see `.env.example` for all variables).

### 3. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The app redirects to `/dashboard`.

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm type-check` | Run TypeScript compiler check |

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login / auth pages
│   ├── (dashboard)/     # Protected dashboard routes
│   │   ├── dashboard/
│   │   ├── impressoras/
│   │   ├── toners/
│   │   ├── cotas/
│   │   ├── ia/insights/
│   │   ├── relatorios/
│   │   ├── perfil/
│   │   └── configuracoes/
│   ├── layout.tsx        # Root layout (theme, font, providers)
│   └── globals.css       # Tailwind + design tokens
├── components/
│   ├── layout/           # AppSidebar, TopNav, DashboardShell
│   ├── shared/           # StatCard, DataCard, ChartWrapper, EmptyState, …
│   └── ui/               # shadcn/ui primitives
├── mocks/                # Centralized mock data (replaces DB during demo)
├── lib/                  # Utility functions (cn, formatCurrency, …)
├── providers/            # ThemeProvider
└── types/                # Shared TypeScript types
```

## Deployment on Vercel

### Quick deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-org/printguard-ai)

### Manual deploy

1. Push to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com/new)
3. Set the required environment variables (see `.env.example`)
4. Deploy — Vercel auto-detects Next.js and applies the correct build settings

### Required environment variables on Vercel

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key |
| `OPENAI_API_KEY` | OpenAI API key for AI insights |
| `NEXT_PUBLIC_APP_URL` | _(optional)_ Canonical production URL |

## Current State

The application currently runs on **centralized mock data** (`src/mocks/`). Live Supabase integration is prepared but not activated — all pages render from static mock fixtures, making the app fully functional for demo and development without external services.

## License

Private — All rights reserved.
