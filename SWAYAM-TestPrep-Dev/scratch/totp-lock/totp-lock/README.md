# TOTP Lock (Vite + React + Vercel)

Blurs your entire site behind an overlay until the visitor enters a valid
6-digit code from an authenticator app (Google Authenticator, Authy, etc).
Once unlocked, it stays unlocked for 4 hours (tracked in `localStorage`),
then automatically re-locks and blurs again — no refresh required.

## How it works

- `api/verify-totp.js` — a Vercel serverless function that checks the
  submitted code against a secret stored in an environment variable
  (`TOTP_SECRET`). The secret never ships to the browser.
- `src/LockScreen.jsx` — the blur overlay + code input form, and the
  localStorage helpers for tracking the unlock timestamp.
- `src/App.jsx` — wraps your site content, blurs it while locked, and
  schedules a timer to re-lock exactly when the 4-hour window ends.

## 1. Generate your own secret (do this yourself, don't reuse any example)

Run this once on your own machine:

```bash
npm install otpauth qrcode
node generate-secret.js
```

This prints:
- A **base32 secret** — save this, you'll put it in Vercel as an env variable.
- A **QR code** (in the terminal) — scan it with Google Authenticator or Authy.
- A fallback `otpauth://` URL if you'd rather generate the QR code image elsewhere
  (e.g. paste it into https://www.the-qrcode-generator.com or similar).

⚠️ Treat the secret like a password. Anyone with it can generate valid codes.

## 2. Set the environment variable in Vercel

In your Vercel project settings → **Environment Variables**, add:

| Name          | Value                          |
|---------------|---------------------------------|
| `TOTP_SECRET` | the base32 secret from step 1   |

Set it for Production (and Preview/Development if you test there too).

## 3. Deploy

```bash
npm install
vercel deploy
```

Or connect the repo to Vercel via the dashboard — it auto-detects Vite and
will pick up `api/verify-totp.js` as a serverless function automatically.

## 4. Customize

- Replace the placeholder content inside `src/App.jsx` (`<h1>Your Site Content</h1>`)
  with your actual site.
- To change the timeout, edit `FOUR_HOURS_MS` in `src/LockScreen.jsx`.
- To change the issuer/label shown in the authenticator app, edit both
  `generate-secret.js` and `api/verify-totp.js` (they must match).

## Notes on security

- This protects against casual visitors, not a determined attacker — anyone
  who reads `TOTP_SECRET` from your Vercel env (or who you share the QR code
  with) can generate valid codes.
- The blur is a UI-level gate. The actual page content in `App.jsx` still
  loads into the browser DOM (just blurred and non-interactive) — it is not
  fetched from the server only after unlock. If you need the content itself
  to be secret (not just hidden visually), you'd need to fetch protected
  content from a serverless function *after* verification, rather than
  rendering it in the DOM upfront. Let me know if you want that version instead.
- Rate limiting: this basic version doesn't rate-limit guesses. For extra
  safety you could add a simple attempt counter/delay in `verify-totp.js`.
