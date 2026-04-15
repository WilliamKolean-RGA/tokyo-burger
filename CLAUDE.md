# Tokyo Burger - Marketing Website

## Overview
Marketing website for a hamburger restaurant in Tokyo. Bilingual (Japanese/English) with Japanese as the default locale.

## Tech Stack
- **Framework**: Next.js 16 (App Router, Turbopack)
- **Styling**: Tailwind CSS v4 (PostCSS plugin, `@import "tailwindcss"` syntax)
- **Language**: TypeScript
- **i18n**: next-intl v4 — locale routing via `src/middleware.ts` and `src/i18n/`

## Commands
- `npm run dev` — Start dev server (http://localhost:3000)
- `npm run build` — Production build
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint

## Project Structure
```
src/
├── app/
│   ├── layout.tsx              # Root layout (fonts, globals)
│   ├── globals.css             # Tailwind imports + CSS variables
│   └── [locale]/
│       ├── layout.tsx          # Locale layout (NextIntlClientProvider, Header, Footer)
│       ├── page.tsx            # Home (Hero + Features)
│       ├── menu/page.tsx       # Menu grid
│       ├── about/page.tsx      # Story + Values
│       └── contact/page.tsx    # Info + Contact form
├── components/
│   ├── Header.tsx              # Nav + mobile menu + language switcher (client component)
│   ├── Footer.tsx              # Site footer
│   ├── Hero.tsx                # Landing hero section
│   └── LanguageSwitcher.tsx    # ja/en toggle (client component)
├── i18n/
│   ├── routing.ts              # Locale config (locales: ["ja", "en"], default: "ja")
│   └── request.ts              # next-intl server request config
└── middleware.ts               # Locale detection/redirect middleware
messages/
├── ja.json                     # Japanese translations
└── en.json                     # English translations
```

## i18n Conventions
- All user-facing strings go in `messages/ja.json` and `messages/en.json` — never hardcode text in components.
- Translation keys are nested by section: `nav.*`, `hero.*`, `home.*`, `menu.*`, `about.*`, `contact.*`, `footer.*`.
- Use `useTranslations("section")` in components, `setRequestLocale(locale)` in async page components.
- Japanese is the default locale. The root URL `/` redirects to `/ja`.

## Styling Conventions
- Color palette: amber/orange tones (amber-50 through amber-950) for brand identity.
- Dark mode supported via `dark:` variants and CSS custom properties.
- Rounded cards (`rounded-2xl`), subtle borders (`border-amber-200/50`), gradient backgrounds.
- Responsive: mobile-first with `sm:` / `md:` / `lg:` breakpoints.

## Key Patterns
- Pages are async server components that call `setRequestLocale(locale)` then render a sync child component that uses `useTranslations`.
- `generateStaticParams` in the locale layout enables static generation for both locales.
- Client components (`"use client"`) are only used where interactivity is needed (Header, LanguageSwitcher).

## GitHub
- Repo: WilliamKolean-RGA/tokyo-burger
- Branch: main
