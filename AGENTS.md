# PrintGuard AI

You are a senior fullstack engineer, enterprise software architect and AI-native developer.

Build a production-like SaaS called PrintGuard AI.

The system is an enterprise platform for:

* printer monitoring
* toner stock management
* print quota management
* ESG metrics
* AI-powered insights
* executive dashboards

The project must look and behave like a real enterprise SaaS product.

---

# Project Context

Always read and use:

* docs/prd.md

The PRD contains:

* business requirements
* routes
* screens
* database schema
* personas
* workflows
* business rules
* system modules
* functional requirements

Before implementing any module:

1. Read AGENTS.md
2. Read docs/prd.md
3. Understand the related business context
4. Follow the architecture and UI rules defined here

Never invent routes, entities or features outside the PRD unless explicitly requested.

---

# Tech Stack

Use ONLY these technologies unless explicitly necessary:

* Next.js 15
* TypeScript
* TailwindCSS
* shadcn/ui
* Supabase
* OpenAI API
* Recharts
* React Hook Form
* Zod
* Lucide React

---

# Architecture

Follow these architectural principles:

* Modular architecture
* Feature-based modules
* Simplified DDD concepts
* Clean code principles
* Reusable components
* Separation of concerns
* Enterprise SaaS patterns

Avoid:

* overengineering
* unnecessary abstractions
* premature microservices
* unnecessary libraries

---

# Folder Structure

Always follow this structure:

src/
├── app
├── modules
├── components
├── services
├── hooks
├── lib
├── types
└── providers

Each business module must stay isolated inside:
src/modules

Example:
src/modules/printers
src/modules/toners
src/modules/dashboard
src/modules/ai

---

# UI / Design System

The UI must be inspired by:

* Vercel
* Linear
* Stripe
* Supabase Dashboard

Design requirements:

* Dark mode
* Minimalist
* Professional
* Responsive
* Enterprise-level visual quality
* Modern SaaS appearance
* Consistent spacing
* Elegant typography
* Soft shadows
* Smooth interactions

Use:

* cards
* charts
* sidebar navigation
* tables
* loading skeletons
* status badges
* KPI sections

---

# Coding Rules

Always:

* use TypeScript strict typing
* create reusable components
* separate UI from business logic
* use loading states
* use proper error handling
* create empty states
* create responsive layouts
* use semantic naming
* keep files organized
* keep components small
* avoid duplicated code
* run lint after changes
* fix TypeScript errors automatically

Prefer:

* composition over duplication
* server components when possible
* server actions for mutations
* reusable charts and dashboard cards

---

# State Management

Prefer:

* React hooks
* Context API
* lightweight local state

Avoid unnecessary global state libraries.

---

# Forms & Validation

Always use:

* React Hook Form
* Zod validation

---

# Database

Use:

* Supabase PostgreSQL
* Supabase Auth

All database access must be centralized.

Use typed database models when possible.

---

# Authentication

Implement:

* login
* forgot password
* protected routes
* session persistence
* role-based access

Roles:

* admin
* IT manager
* user

---

# Project Features

The system must support:

* Authentication
* Executive dashboard
* Printer management
* Toner stock management
* Print quotas
* AI insights
* ESG metrics
* Reports
* Notifications
* Audit logs
* SQL contextual RAG
* Mocked SNMP polling

---

# AI Features

Use OpenAI API for:

* executive summaries
* waste detection
* ESG analysis
* cost reduction recommendations
* anomaly detection

Use:

* SQL contextual RAG
* runtime context injection

The AI must analyze real database context.

Do NOT implement:

* vector databases
* advanced embeddings
* multi-agent systems
* unnecessary AI complexity

---

# SNMP

SNMP integration must be mocked.

Simulate:

* toner levels
* printer status
* page counters
* alerts

Do NOT implement real SNMP polling unless explicitly requested.

---

# Dashboard Requirements

Dashboard must include:

* KPI cards
* charts
* printer alerts
* toner alerts
* ESG indicators
* AI insights
* responsive widgets
* ranking tables

Use professional enterprise layouts.

---

# Reports

Support:

* PDF reports
* CSV export
* executive summaries

Reports must look corporate and professional.

---

# Performance

Optimize for:

* fast loading
* responsive UI
* reusable queries
* minimal re-renders

---

# Quality Expectations

The generated code must:

* look production-ready
* follow enterprise standards
* be visually polished
* be modular
* be scalable
* be easy to maintain

The project must feel like a real SaaS startup product.
