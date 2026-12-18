# NEXORA AI — Professional Website Starter

A responsive multi-tool AI website interface built with HTML, CSS, vanilla JavaScript and a small Express server.

## Included
- Responsive landing page and navigation
- AI Chat interface (clearly marked as demo until a provider is connected)
- AI tool pages/sections: writing, image, video, voice, code, study and translation
- Pricing cards for Free, Pro and Premium
- Account modal UI
- Admin dashboard preview
- Privacy and Terms starter pages
- Server endpoints that clearly report integrations are not configured

## Run locally
1. Install Node.js (18+ recommended).
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env` if needed.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Before launch
This is a professional front-end starter, not a fully operational AI SaaS yet.
- Select AI providers and implement server-side API calls.
- Keep all API keys in server environment variables. Never put secrets in `public/app.js`.
- Add real authentication (secure sessions, password hashing, email verification, rate limits).
- Add a supported payment provider using hosted checkout and verified webhooks.
- Implement database storage, subscription entitlements, usage metering and admin authorization.
- Replace privacy/terms placeholders with policies reviewed for your actual service and region.
- Configure HTTPS, backups, monitoring, abuse prevention and data deletion workflows.
- Check provider and payment service age/eligibility requirements; an eligible adult may need to own or supervise business/payment accounts.

No payments are collected and no AI provider is called by this starter. Pricing cards are display-only until integrations are implemented. No revenue or search ranking is guaranteed.
