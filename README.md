# Abhilash Thilakshana — Developer Portfolio

A fast, dark-mode-first single-page developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, ready for zero-config deployment on **Vercel**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Contact Form Email Setup (Gmail SMTP)

The contact form submits to `/api/contact` (`app/api/contact/route.ts`) and sends emails directly to `abhilashthilakshana129@gmail.com` via Gmail SMTP.

1. Enable **2-Step Verification** on your Google account.
2. Create an **App Password** at [Google Account → App Passwords](https://myaccount.google.com/apppasswords) (choose **Mail**).
3. For local testing, copy `.env.example` to `.env.local` and paste your 16-character App Password:
   ```env
   GMAIL_USER=abhilashthilakshana129@gmail.com
   GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
   ```
4. For **Vercel**, add `GMAIL_USER` and `GMAIL_APP_PASSWORD` under **Project Settings → Environment Variables** and redeploy.

## Customization

- **`data/portfolio.ts`** — Update personal details, projects, skills, education, and links in one central file.
- **`public/cv.pdf`** — Replace with your latest resume PDF.
- **`public/images/profile.jpg`** & **`app/icon.png`** — Profile portrait and browser tab favicon.
