# BRICS Forum India 2026 Website

Official-style web application for BRICS Forum India 2026 built with Next.js.

## What is included

- Public landing page with:
  - forum overview
  - goals and key themes
  - participant cards by country with photos
  - latest updates
  - partner section
  - contacts and map with venue points
- Floating support chat widget for visitors
- Admin console at `/admin` for replying to user questions
- API endpoints:
  - `GET /api/chat?conversationId=...`
  - `POST /api/chat`
  - `GET /api/chat/conversations` (admin only)

## Run

```bash
npm install
npm run dev
```

Open:

- Website: `http://localhost:3000`
- Admin panel: `http://localhost:3000/admin`

## Admin key

1. Copy `.env.example` to `.env.local`
2. Set your key:

```bash
ADMIN_CHAT_KEY=your-secure-key
```

If not set, default key is `brics-admin-2026`.

## Google Maps API key

Add this to `.env.local` for the map block in footer:

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-key
```

## Notes

- Chat messages are stored in `data/chat-messages.json`.
- The chat storage file is ignored by git.
# india-medicine
