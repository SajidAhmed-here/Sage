# Sage Education Consultancy — Landing Page

A responsive, accessible landing page for Sage Education Consultancy, built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS v4**.

Brand colours, typography (Lora + Poppins) and tone are taken from the Brand Application Deck (v2.0).

## Features

- Mobile-first responsive layout
- Sticky header with accessible mobile menu
- Skip-to-content link & visible focus states (HCI / WCAG)
- Semantic HTML, ARIA where needed (FAQ accordion, form labels)
- Soft Gen-Z friendly copy aimed at UK college leavers
- Higher-study routes presented as one option among several (not hard-sold)
- Free-call CTA with simple contact form (swap for Calendly / backend later)

## Quick start

```bash
cd sage-landing
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Development server       |
| `npm run build`| Production build         |
| `npm start`    | Run production build     |
| `npm run lint` | ESLint                   |

## Project structure

```
src/
  app/
    layout.tsx      # Root layout, fonts, metadata
    page.tsx        # Landing page composition
    globals.css     # Brand tokens + Tailwind
  components/
    Logo.tsx
    Header.tsx
    Hero.tsx
    HowItWorks.tsx
    Support.tsx
    Stories.tsx
    FAQ.tsx
    BookCTA.tsx
    Footer.tsx
```

## Customisation notes

1. **Contact form** – currently a placeholder. Replace the `onSubmit` handler in `BookCTA.tsx` with your preferred solution (Formspree, Calendly embed, API route, etc.).
2. **Email / domain** – search for `example.co.uk` and update.
3. **Testimonials** – replace the sample quotes in `Stories.tsx` with real (consented) stories.
4. **Analytics** – add your preferred analytics in `layout.tsx` if needed.

## HCI principles applied

- Consistency of colour, type and spacing across sections
- Clear hierarchy and single primary action (“Book a free call”)
- Progressive disclosure in FAQ
- Keyboard and screen-reader support (skip link, focus rings, labelled form controls, ARIA expanded/controls)
- Adequate contrast (deep green / cream / brass palette)
- Responsive breakpoints for phone → tablet → desktop
- Error prevention on the form (required fields, sensible placeholders)

## Licence

Internal use for Sage Education Consultancy.
