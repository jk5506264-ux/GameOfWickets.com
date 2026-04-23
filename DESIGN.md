# Design Brief

**Tone:** Premium luxury sports editorial — refined, commanding, authoritative. Dark-first dark luxury with vibrant, confident accents. Billion-dollar cricket media brand aesthetic.

**Differentiation:** Glassmorphic card surfaces with semi-transparent backgrounds and backdrop blur. Orange-to-purple gradient accents on interactive badges and live indicators. Architectural precision with minimal radius. Smooth fade/slide entrance animations. Depth through layered cards and subtle elevated shadows.

## Color Palette

| Token | OKLCH | Purpose |
|-------|-------|---------|
| background | 0.12 0 0 | Near-black main surface |
| foreground | 0.94 0 0 | Primary text |
| card | 0.16 0 0 | Elevated card backgrounds |
| primary | 0.68 0.18 38 | IPL vibrant orange — CTA buttons, badges |
| secondary | 0.45 0.12 305 | Deep purple — secondary accents, headers |
| accent | 0.72 0.15 265 | Sky blue — highlights, active states |
| chart-1 | 0.68 0.18 38 | Data viz orange |
| chart-2 | 0.45 0.12 305 | Data viz purple |
| chart-3 | 0.72 0.15 265 | Data viz blue |
| chart-4 | 0.78 0.12 75 | Data viz gold |
| chart-5 | 0.62 0.19 22 | Data viz red |

## Typography

| Role | Font | Usage |
|------|------|-------|
| Display | Bricolage Grotesque (400–900) | Headlines, hero titles, match status |
| Body | DM Sans (400–700) | Content, news, stats, descriptions |
| Mono | Geist Mono (400–700) | Scores, tables, technical data |

## Structural Zones

| Zone | Treatment |
|------|-----------|
| Header | glass-elevated with border-bottom, translucent overlay with navigation |
| Hero/Featured | Full-bleed gradient accent with orange badge, semi-transparent card overlay |
| Content Cards | Stacked glass surfaces with slide-up animation on load, shadow-elevated depth |
| Live Score Ticker | Accent-colored background with slide animation, pulsing highlight state |
| Footer | Muted background with border-top, reduced opacity foreground |

## Component Patterns

- **Buttons:** primary (orange), secondary (purple), accent (blue) — all use glass background with gradient on hover
- **Cards:** glass with 0.7 opacity, fade-in animation, shadow-elevated on featured content
- **Badges:** gradient-primary background, small radius (4px), uppercase label
- **Links:** foreground text, underline on hover, smooth transition
- **Inputs:** glass background, accent ring on focus, border-border outline

## Motion & Animation

| Effect | Duration | Easing | Usage |
|--------|----------|--------|-------|
| fade-in | 0.5s | ease-out | Card entrance, content reveal |
| slide-up | 0.4s | ease-out | News items, match updates |
| transition-smooth | 0.3s | cubic-bezier(0.4, 0, 0.2, 1) | Hover states, focus changes |
| pulse | continuous | ease-in-out | Live score indicator |

## Constraints & Guardrails

- No random gradients on background — orange-to-purple gradient reserved for badges and badges only
- Card shadows respect dark theme lightness — no harsh whites or glows
- Minimum contrast L difference: 0.7 for foreground-on-background, 0.45 for foreground-on-primary
- Mobile-first responsive: `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px)
- Radius hierarchy: sm (4px), md (6px), lg (8px) — maintain architectural feel
- Max 2 typeface families (display + body), 1 mono for data

## Signature Detail

Glassmorphic cards with semi-transparent overlays and backdrop blur create an immersive, premium feel distinct from flat design. Orange-to-purple gradient accents on interactive badges and live-score pulses provide kinetic energy. Minimal radius and precise shadows maintain architectural authority.
