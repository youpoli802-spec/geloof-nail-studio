# Geloof Nail Studio

Premium nail salon website for **Geloof Nail Studio** in Odesa, Ukraine. A luxury, mobile-first experience combining Apple-inspired minimalism with high-end beauty branding.

## Tech Stack

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Shadcn UI
- **Backend:** Supabase (PostgreSQL, Auth)
- **Payments:** Stripe (Apple Pay, Google Pay)
- **Notifications:** Telegram Bot API, Twilio SMS, Resend Email
- **Deployment:** Vercel

## Features

### Pages
- **Home** — Hero, services, portfolio, reviews, team, Instagram, contact, map
- **Services** — Categorized treatments with pricing and booking
- **Booking** — Multi-step flow: service → master → date → time
- **Portfolio** — Before/after slider, filters, search, fullscreen preview
- **Reviews** — Google, Instagram, website reviews with verification badges
- **Contact** — Form, map, working hours, social links
- **Account** — Dashboard, loyalty, Beauty Passport, referrals
- **AI Design** — Upload hand photo, generate nail designs
- **Virtual Try-On** — Camera-based color/shape/length preview
- **Membership** — Subscription plans and gift certificates
- **Admin** — Revenue, occupancy, KPI analytics dashboard

### Unique Features
- AI Nail Design Generator
- Virtual Nail Try-On (camera)
- Beauty Passport (designs, allergies, preferences)
- Smart Loyalty System (Silver → Diamond)
- Waitlist Automation
- Smart Reminder System (24h + 2h)
- Referral Program

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- Stripe account (for payments)

### Installation

```bash
cd geloof-nail-studio
npm install
cp .env.example .env.local
```

### Environment Variables

Edit `.env.local` with your credentials:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
TELEGRAM_BOT_TOKEN=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Database Setup

Run the SQL schema in Supabase SQL Editor:

```bash
# File: supabase/schema.sql
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel
```

## Design System

| Token | Value |
|-------|-------|
| Beige | `#F7F3EE` |
| Black | `#111111` |
| Gold | `#C9A86A` |
| White | `#FFFFFF` |

**Typography:** Cormorant Garamond (display) + Inter (body)

## Project Structure

```
src/
├── app/              # Next.js App Router pages & API routes
├── components/
│   ├── home/         # Homepage sections
│   ├── layout/       # Header, Footer
│   ├── shared/       # Reusable animations, headers
│   └── ui/           # Shadcn UI components
├── lib/
│   ├── supabase/     # Supabase clients
│   ├── constants.ts  # Site data, services, team
│   ├── types.ts      # TypeScript interfaces
│   └── utils.ts      # Helpers
supabase/
└── schema.sql        # PostgreSQL schema
```

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/booking` | POST, GET | Create booking, get available slots |
| `/api/reminders` | POST | Send Telegram/Email/SMS reminders |
| `/api/ai-design` | POST | Generate AI nail designs |
| `/api/waitlist` | POST | Notify waitlist on cancellation |
| `/api/stripe` | POST | Create payment sessions |

## License

Private — Geloof Nail Studio © 2025
