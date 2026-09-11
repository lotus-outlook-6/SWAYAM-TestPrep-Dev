# Setup Complete: TOTP & Admin Lock

I have completely implemented the code for the security lock screen, the Vercel backend function, and the 12-hour Admin Bypass feature. I've also redesigned the lock screen to look highly professional, with separate OTP boxes that auto-advance and a "Ask developer for code?" link that appears after 3 failed attempts!

To make it live, you only have two steps left: Setting up your authenticator app and updating Vercel.

## 1. Pair your Google Authenticator

I have generated a new secure, unique secret for your website. You can pair it with Google Authenticator or Authy by doing **one** of the following:

- **Option A (Manual Entry):** Open your Authenticator app, add a new account manually, and enter this setup key:
  `QYT7DR3LN626TNJRDRC5XDQ2K6WJAD3R`

- **Option B (QR Code):** Scan the QR Code below:
  ![QR Code](https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=otpauth://totp/STPD%20Auth:SWAYAM%20TestPrep%20Dev?issuer=STPD%20Auth%26secret=QYT7DR3LN626TNJRDRC5XDQ2K6WJAD3R%26algorithm=SHA1%26digits=6%26period=30)

*(Note: Once paired, it will show up as **STPD Auth: SWAYAM TestPrep Dev** in your app).*

## 2. Configure Vercel Environment Variables

Right now, your Vercel deployment doesn't know the secrets. You need to add them to your Vercel project settings so the serverless function can verify the codes.

1. Go to your **Vercel Dashboard** and select your project.
2. Go to **Settings** > **Environment Variables**.
3. Add the following two variables:

| Key | Value |
| :--- | :--- |
| `TOTP_SECRET` | `QYT7DR3LN626TNJRDRC5XDQ2K6WJAD3R` |
| `ADMIN_PASSWORD` | *(Enter any 6 digits you want to use as your 12-hour master password, e.g. `123456`)* |

4. **Important:** After adding these variables, you MUST go to the **Deployments** tab and click **Redeploy** on your latest deployment for the variables to take effect.

## How it Works Now
- **For regular users:** They visit the site, see the blur, and must ask you for the current 6-digit code from your Authenticator app. If they enter it, they get **4 hours** of access. If they fail 3 times, they get a link to your IG.
- **For you:** You visit the site, type your static 6-digit `ADMIN_PASSWORD`, and you get **12 hours** of access.

You're all set! You can commit and push the latest code to GitHub, and Vercel will automatically build the new locked version.
