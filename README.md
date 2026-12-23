# Azzurro Darling Harbour landing page

A fast, single-purpose Next.js page for paid and social traffic. Visitors pick dates and guests, then land on the
live room list at azzurrohotels.com with those choices already filled in.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` to set the site address and a Google Tag Manager ID. With no ID, no tracking loads.

## Edit it

- `src/lib/site.ts`: price, rating, reviews, walking times, links
- `src/lib/questions.ts`: every question, its answer and the words that find it
- `src/components/RoomPicker.tsx`: rooms; `listed` must match the names on the booking page
- `src/app/page.tsx`: page sections
- `src/components/BookingForm.tsx`: dates, guests and hand-off to the booking page

## Christmas theme

Light snowfall in the hero, Christmas copy and a Christmas dinner question show until `christmasUntil` in `src/lib/site.ts` (26 Dec 2026,
Sydney time). The page refreshes hourly on the server, so the theme then ends by itself. This needs a Node or Vercel
host, not a static file export.

## Campaign links

- `?utm_source=tiktok&utm_campaign=...` and ad click IDs (`gclid`, `ttclid`, `fbclid`) pass through to the booking page.
- `?checkIn=2027-01-10&checkOut=2027-01-13&guests=2` fills the form in for date-specific ads.

With Tag Manager on, the page sends these events, each with `lp_source`:

- `lp_search`: a "See prices" button was pressed. The source says which one (`hero`, `sticky`, `question-privacy`...).
- `lp_question`: a question was tapped. Shows which doubts matter most to guests.
- `lp_room`: a room preference was chosen.
- `lp_whatsapp`: a WhatsApp link was tapped.
