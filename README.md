# TIC TAC Logistic — Website

Modern, mobile-responsive marketing website for **TIC TAC Logistic**, a Tanzania-based freight forwarding, clearing & forwarding company. Built with Next.js 15, React 19, TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Tech stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 3** with a custom brand palette (navy + orange)
- **next/font** for self-hosted Lexend + Source Sans 3
- **next/image** for optimized images, WebP/AVIF
- Auto-generated `sitemap.xml`, `robots.txt`, JSON-LD Organization schema and PWA manifest for SEO

## Project structure

```
app/
  layout.tsx        — fonts, SEO metadata, JSON-LD
  page.tsx          — homepage composition
  globals.css       — design system tokens & utilities
  sitemap.ts        — auto-generated sitemap
  robots.ts         — robots.txt
  manifest.ts       — PWA manifest
components/
  Header.tsx        — sticky glass nav with mobile drawer
  Hero.tsx          — fullscreen video hero with live-tracking card
  TrustStrip.tsx    — marquee of regulators & networks
  About.tsx         — company story with stats badge
  Services.tsx      — bento grid of 8 services
  Process.tsx       — 4-step workflow
  Coverage.tsx      — countries served (dark glass cards)
  WhyUs.tsx         — differentiators + testimonial pull
  Testimonials.tsx  — 3-up client quotes
  CTA.tsx           — final conversion banner
  Contact.tsx       — enquiry form + contact tiles
  Footer.tsx        — full sitemap footer
public/
  nav-logo.png, footer-logo.png, about.png, hero-video.mp4, services/*
```

## Brand colors

- Navy `#1A2B6B` (primary)
- Orange `#F26522` (CTA / accent)

## Notes

- Replace placeholder contact details (phone, email, social links) in `Contact.tsx` and `Footer.tsx` when ready.
- Update the `siteUrl` in `app/layout.tsx`, `app/sitemap.ts` and `app/robots.ts` once the production domain is live.
- The contact form is wired client-side as a stub — connect it to your preferred email service (Resend, Formspree, custom API) when needed.
