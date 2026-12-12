# Inforisen – Frontend Developer Intern Task

A responsive React recreation of the Inforisen SMM Panel landing page from the provided Figma design.

## Overview

Built for the Inforisen Frontend Developer Intern task, this application recreates the complete landing experience with modular React components, Tailwind CSS v4 styling tokens, Framer Motion micro-interactions, and interactive sections across desktop, tablet, and mobile viewports.

## Tech Stack

- **React 19** – Component-based UI architecture
- **Vite 6** – Development server and production bundler
- **Tailwind CSS v4** (`@tailwindcss/vite`) – Utility-first styling and responsive layouts
- **Framer Motion** – Smooth entrance, tab, accordion, and hover animations (respecting `prefers-reduced-motion`)
- **Lucide React** – Crisp vector UI icons

## Implemented Sections & Features

- **Header & Mobile Drawer**: Fixed glassmorphic navigation bar, Sign Up trigger, ambient solar glow toggle, and responsive mobile drawer.
- **Hero & Global Stats**: Dotted globe backdrop, italic display typography, CTA modals, and 6 platform metrics.
- **SMM Panel Services**: Interactive 13-platform tab switcher (Facebook, Instagram, YouTube, LinkedIn, X/Twitter, TikTok, Telegram, Spotify, SoundCloud, Threads, Discord, Traffic, Shopee).
- **How It Works & Payment Orbit**: 5-step onboarding cards over the globe network SVG and 3D concentric payment ellipse showcase.
- **Key Features & Story**: Interactive feature slide switcher (`API Integration`, `Mass Order`, `Drip Feed System`, and panel capabilities) and brand story section.
- **Advantages, Beneficiaries Accordion & Affiliate Panel**: 9-card advantages grid, expandable beneficiary accordion, and Affiliate & Child Panel showcase.
- **Reviews, Testimonials & Countries Timeline**: Trust platform cards (Google, Trustpilot, Facebook), interactive client testimonial slider, and alternating country timeline (USA, India, Bangladesh, UK).
- **FAQ, Blog, Payment Gateways & Footer**: Atmospheric FAQ accordion, blog preview cards with article reader modal, `Verified by Pay Station` and `Pay With EPS` gateway grids, and full footer with horizon watermark.

## Project Structure

```text
inforisen-frontend-task/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   ├── fonts/
    │   ├── icons/
    │   │   └── payments/
    │   ├── illustrations/
    │   └── images/
    ├── components/
    │   ├── AccordionList.jsx
    │   ├── ActionModal.jsx
    │   ├── Button.jsx
    │   ├── SectionHeader.jsx
    │   └── SparkleOrnament.jsx
    └── sections/
        ├── Advantages.jsx
        ├── AffiliatePanel.jsx
        ├── BeneficiariesAccordion.jsx
        ├── Blog.jsx
        ├── CountriesTimeline.jsx
        ├── FAQ.jsx
        ├── Footer.jsx
        ├── GlobalStats.jsx
        ├── Header.jsx
        ├── Hero.jsx
        ├── HowItWorks.jsx
        ├── KeyFeatures.jsx
        ├── PaymentGateways.jsx
        ├── PaymentOrbit.jsx
        ├── ReviewPlatforms.jsx
        ├── Services.jsx
        ├── Story.jsx
        └── Testimonials.jsx
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## Deployment

- **Live URL:** https://inforisen-frontend-task-coral.vercel.app/
