# CateraOS Client

Next.js (App Router) frontend for **CateraOS**, an online catering booking platform: browse packages, request bookings, track events, pay securely with SSLCommerz sandbox, review completed bookings, and use the AI assistant.

Live URL: set `NEXT_PUBLIC_SITE_URL` / `BETTER_AUTH_URL` to your Vercel domain in production. Server repository: see the sibling `server/` repo in this project (its GitHub link is configured on the deployed server repo remote).

## Setup

```bash
npm install
cp .env.example .env.local   # fill every value
npm run dev                  # http://localhost:3000
npm run build                # production build check
```

Env names (values live only in `.env.local` / Vercel): `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`, `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.

Google OAuth: in Google Cloud Console create a Web OAuth client with authorised origin `http://localhost:3000` (plus your live domain) and redirect URI `{BETTER_AUTH_URL}/api/auth/callback/google`. Add the live domain to BetterAuth trusted origins via `BETTER_AUTH_URL`, and allow the live domain in MongoDB Atlas Network Access.

## Demo login (after seeding)

1. Run the server seed (`npm run seed:admin` in `server/`) using `.env` values.
2. Open `/login` and sign in with the seeded admin email/password from your own env file.
3. Promote a customer to manager from `/dashboard/admin/customers`, or register a new account (customers are the default role).

## Features

- Public: home with featured packages and testimonials (shown only when reviews exist), package details with menus and reviews, about/contact.
- Customer: booking form with field errors and a display-only estimate (server total after submit), bookings list/detail with timeline, snapshots, cancel confirmation, report-issue, Pay Now (Completed + unpaid only), payment result/history, profile, reviews for Completed unreviewed bookings.
- Manager: own packages CRUD with menu builder (Appetizer, Main Course, Dessert, Beverage; unsaved-changes warning), booking requests (accept/reject/move one step), events (upcoming/ongoing/completed), payments, profile.
- Admin: managers/customers/categories, all packages/bookings (filters, reported issues, Awaiting Payment highlight), transactions and gateway refunds.
- Dashboards: stat cards, recent bookings, Recharts monthly revenue bar chart and booking-status donut, popular packages; money formatted with ৳.
- AI assistant: floating “CateraOS Assistant” chat with history (session), typing indicator, suggestions, package links, safe plain-text replies. Try: “80 guests, 40000 BDT wedding”.

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui components, Recharts, BetterAuth (MongoDB adapter + JWT + Google), lucide-react, sonner.

Screenshots: add captures of Home, a package detail, a customer booking timeline, and an admin dashboard here after deployment.
