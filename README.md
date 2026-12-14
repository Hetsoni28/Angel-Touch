<img src="docs/readme/header.svg" width="100%" alt="Angel Touch. A brass pot pours warm oil into the name until the letters are full.">

Angel Touch is a women-only beauty parlour, Ayurvedic salon and academy in Satellite, Ahmedabad, run by Heena Thaker. This is its website: the public pages, the customer area, the admin area and the content studio, in one Next.js app.

It is live at **[www.angeltouch.in](https://www.angeltouch.in)**.

<br>

<a href="https://www.angeltouch.in">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/home-still.jpg">
  <img src="docs/readme/home.webp" width="100%" alt="The home page. Oil falls onto one treatment photo and the next one spreads out from where it lands.">
</picture>
</a>

In Shirodhara, warm oil falls in a thin, steady stream onto the forehead. On the home page the same stream falls on one treatment and opens the next. It is a small WebGL shader written for this page, and it stops drawing when nothing moves: [`pourRenderer.ts`](src/lib/pourRenderer.ts).

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/steam-dark.svg">
  <img src="docs/readme/steam-light.svg" align="right" width="136" alt="">
</picture>

## What is in it

**Treatments and services.** The full salon menu, with a page for each main service. No prices: every booking goes to the salon's WhatsApp.

**Academy.** The courses Heena Thaker teaches, with what each one covers.

**Classes.** Live online classes on making Ayurvedic products, and recordings of past ones for the people allowed to watch them.

**Shop.** It shows "almost ready" until the first product is published, then turns into a catalogue by itself.

**Customer area.** Classes, recordings, membership, payments and profile.

**Admin.** Customers, enrolments, memberships, payments and recording links, and a button to give someone a class or take it back.

Online payment with Razorpay is built and switched off. While it is off, classes and membership go to WhatsApp too.

<br>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/sign-in-still.jpg">
  <img src="docs/readme/sign-in.webp" width="100%" alt="The sign-in page. A butterfly leaves a lotus and lands on the box being filled in.">
</picture>

The butterfly lands on whichever box you are in. It folds its wings while a password is hidden and opens them when you show it, and the lotus opens as you type. The flight is worked out every frame, so it never takes the same route twice: [`butterfly.ts`](src/lib/butterfly.ts).

<br>

<p align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/menu-still.jpg">
  <img src="docs/readme/menu.webp" width="390" alt="The phone menu. A lotus leaf floats across green water to the tab that was tapped.">
</picture>
</p>

The customer menu on phones is a pond. Tap a tab and the leaf drifts over, pushing the water ahead of it; the wave reaches the far side and comes back. The water is 61 points pulling on their neighbours, with no keyframes: [`pond.ts`](src/lib/pond.ts).

All of this holds still for anyone whose device asks for less motion.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/jali-dark.svg">
  <img src="docs/readme/jali-light.svg" align="right" width="136" alt="">
</picture>

## Where things live

| | | |
|---|---|---|
| **Words and photos** | Sanity, edited at `/studio` | The salon changes its own site. An edit shows about a minute after publishing. |
| **People** | Supabase | Accounts, enrolments, memberships, payments. Row level security means a customer can only read their own rows. |
| **Recording links** | Supabase, `class_recordings` | Not in Sanity, because anyone can read what is in Sanity. Only the server reads this table, after checking who is asking. |
| **Bookings and questions** | WhatsApp | There is no inbox to look after. Every link is built in [`whatsapp.ts`](src/utils/whatsapp.ts). |

```text
src/
  app/            pages, API routes and server actions
  components/     atoms, then molecules, then organisms
  lib/            animations, SEO, payments, Supabase access
  sanity/         content types and queries
supabase/
  migrations/     the database, in order
```

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/lep-dark.svg">
  <img src="docs/readme/lep-light.svg" align="right" width="136" alt="">
</picture>

## Run it

You need Node 20.9 or newer.

```bash
git clone https://github.com/Hetsoni28/Angel-Touch.git
cd Angel-Touch
npm install
```

Make a file called `.env.local` in the main folder:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3002

# Supabase: Project Settings, API
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Sanity: sanity.io/manage
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
```

```bash
npm run dev
```

The site opens on [localhost:3002](http://localhost:3002) and the content studio on [localhost:3002/studio](http://localhost:3002/studio).

For a new Supabase project, run the files in [`supabase/migrations`](supabase/migrations) in order. To switch payments on, set `NEXT_PUBLIC_PAYMENTS_ENABLED=true`, add the Razorpay keys (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`) and build again.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/mirror-dark.svg">
  <img src="docs/readme/mirror-light.svg" align="right" width="136" alt="">
</picture>

## Who can watch a recording

1. Someone who joined the live class can watch that class's recording, free.
2. Someone with an active membership can watch the past classes in the library.
3. Nobody else. They see a locked page.

A membership does not include new live classes. Those are always bought one at a time. The full rules are in [`CLASSES_ARCHITECTURE.md`](CLASSES_ARCHITECTURE.md); read them before changing anything about classes.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/scissors-dark.svg">
  <img src="docs/readme/scissors-light.svg" align="right" width="136" alt="">
</picture>

## Before you change something

- Components go in `atoms`, `molecules` or `organisms`. No other folders beside them.
- Treatments never get a price or an "Add to cart" button.
- Customer pages read the database with `createClient()`, so row level security applies. `createServiceClient()` skips it. Use that one only on the server, after checking who is asking.
- Public pages keep Sanity content for a minute with `'use cache'`. Never cache anything that depends on who is signed in.
- No invented reviews, services or results. Names come from Sanity exactly as the salon wrote them.
- This is Next.js 16, and it differs from older versions. The guides are in `node_modules/next/dist/docs`.

<br>

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/diya-dark.svg">
  <img src="docs/readme/diya-light.svg" width="104" alt="">
</picture>
<br>
Designed and developed by HNTech
</p>
