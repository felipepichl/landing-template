<div align="center">

# Landing Template

A modern, dark-themed landing page starter built with **Next.js 14**, **Framer Motion**, and **Tailwind CSS**.

Designed to be clean, animated, and ready to ship.

[Getting Started](#getting-started) · [Stack](#stack) · [Structure](#project-structure) · [Customization](#customization) · [License](#license)

</div>

---

## Preview

> **Hero** with staggered entrance animations · **Features** grid with scroll-triggered reveals · **Stats** with spring-based counting · **CTA** with pulsing glow · Fully responsive from 320px to 4K.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 14](https://nextjs.org) (App Router) |
| Animations | [Framer Motion](https://www.framer.com/motion) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) |
| Icons | [Lucide React](https://lucide.dev) |
| Language | TypeScript |
| Package Manager | pnpm |

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/your-username/landing-template.git
cd landing-template

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

---

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Tailwind base + CSS variables + dark theme
│   ├── layout.tsx         # Root layout with Inter font
│   └── page.tsx           # Composes all sections
│
└── components/
    ├── motion-wrapper.tsx  # Reusable scroll-triggered animation wrapper
    ├── navbar.tsx          # Fixed header with blur-on-scroll + mobile menu
    ├── hero.tsx            # Full-height hero with staggered entrance
    ├── features.tsx        # 6-card grid with scroll-in + hover effects
    ├── stats.tsx           # Animated counting numbers with spring physics
    ├── cta.tsx             # Call-to-action with radial glow
    └── footer.tsx          # Multi-column footer with social links
```

---

## Components & Animations

### Navbar
Fixed header that transitions from transparent to blurred background on scroll. Includes a mobile drawer with `AnimatePresence` for smooth open/close transitions.

### Hero
Full viewport section with staggered children entrance — badge, heading, subtitle, and buttons animate in sequence using Framer Motion variants. Background features a subtle dot grid and a pulsing radial glow.

### Features
Responsive grid (1 → 2 → 3 columns) of feature cards. Each card fades in with scale and vertical offset when scrolled into view, with staggered delays. Hover state includes elevation and a soft glow effect.

### Stats
Four animated counters powered by `useMotionValue` and `useSpring`. Numbers count from zero to their target value when the section enters the viewport.

### CTA
Centered card with a pulsing background glow. Fades up on scroll. Primary button includes hover scale and box-shadow animation.

### Footer
Multi-column layout with link groups and social icons. Social buttons animate on hover with scale and vertical lift.

### Motion Wrapper
A utility component that wraps any content with scroll-triggered entrance animations. Supports four directions (`up`, `down`, `left`, `right`) and configurable delay.

```tsx
<MotionWrapper direction="up" delay={0.2}>
  <YourComponent />
</MotionWrapper>
```

---

## Customization

### Accent Color

The entire color scheme is controlled by a single CSS variable in `globals.css`:

```css
:root {
  --accent: 250 90% 65%;  /* HSL values — change this to rebrand */
}
```

This propagates to all components through the Tailwind `accent` color token (`bg-accent`, `text-accent`, `border-accent/20`, etc).

### Content

All text, links, and data are defined as constants at the top of each component file — no CMS or config layer to learn. Just edit the arrays directly.

### Static Export

To generate a fully static site (no server required), add this to `next.config.js`:

```js
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
}
```

---

## Responsive Breakpoints

| Breakpoint | Behavior |
|-----------|----------|
| `< 640px` | Single column layouts, smaller typography, mobile nav |
| `sm` (640px) | Two-column stats, adjusted spacing |
| `md` (768px) | Desktop nav, multi-column grids, larger headings |
| `lg` (1024px) | Three-column features, max typography sizes |

---

## License

MIT — use it however you want.
