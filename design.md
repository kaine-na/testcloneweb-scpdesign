```yaml
---
title: "PawBytes | AI Automation Impact for Indonesian SMEs"
description: "Computed design specification for https://pawbytes.io/id based on single-page analysis on 2026-05-06."
analyzedAt: "2026-05-06T04:58:16.874Z"
scanType: "single-page"
confidence: "medium"
totalElements: 398
---
```

# Design Specification: PawBytes (https://pawbytes.io/id)

## 1. Source Summary

| Metadata | Value |
|----------|-------|
| **URL** | `https://pawbytes.io/id` |
| **Analyzed At** | `2026-05-06T04:58:16.874Z` |
| **Scan Type** | Single‑page |
| **Total Elements Analyzed** | 398 (matched nodes) |
| **Layout Signals** | 105 flex items, 6 grid items, 3 sticky/fixed, z‑index layers observed (1,1,1,1,1,1,5,5) |
| **Detected Libraries** | GSAP, utility‑class system (likely Tailwind), Bootstrap CSS variables present |
| **Overall Confidence** | Medium — many values are directly computed, but some shadow/gradient strings are truncated in the raw data. Where confidence is low it is explicitly labelled. |

## 2. Visual Theme & Brand Atmosphere

The design conveys a **modern, dark‑first, SaaS‑style brand** with strong red accents and a heavy use of **deep near‑black backgrounds** (`rgb(9, 9, 11)` / `rgb(17, 24, 39)`) combined with **soft light grey surfaces** (`rgb(244, 244, 245)`, `rgb(250, 250, 250)`). The primary accent is **a vivid red** (`rgb(253, 58, 37)`) used in gradients, decorative glows, and the brand’s CTA buttons. The atmosphere is **premium, technical, and focused on performance**.

- **Dark backgrounds** evoke trust, seriousness, and a tech‑driven focus.  
- **Red gradients** (radial/linear) are used for overlays, button accents, and decorative “glow” corners — they signal action and urgency.  
- **Light sections** use an almost‑white `#f5f5f5` with delicate shadow/emboss treatments to create card depth.  
- **Glass‑like effects** (backdrop‑filter `blur(44px)`) appear over hero images.

```css
:root {
  /* Core brand colors */
  --color-brand-red: #fd3a25;
  --color-brand-red-gradient-start: #ea2b16;
  --color-brand-red-gradient-end: #ff3b26;
  --color-background-dark: #09090b;
  --color-background-dark-alt: #111827;
  --color-background-light: #f5f5f5;
  --color-surface-light: #f4f4f5;
  --color-surface-white: #fafafa;
  --color-text-primary: #09090b;
  --color-text-inverse: #edecec;
  --color-text-muted: #a1a1aa;
  --color-border-light: #e4e4e7;
  --color-border-muted: #d4d4d8;

  /* Overlay / glow colors */
  --color-glow-red-1: rgba(253, 58, 37, 0.1);   /* used in shadow‑5 */
  --color-glow-red-2: rgba(253, 58, 37, 0.08);  /* used in shadow‑16 */
  --color-glass-bg: rgba(255, 255, 255, 0.9);   /* language option active */
  --color-glass-shadow: rgba(0, 0, 0, 0.1);      /* card proximity shadows */
}
```

## 3. Design Tokens

### 3.1 Colors — Semantic Mapping (Detected)

```css
:root {
  /* Backgrounds */
  --bg-dark: #09090b;
  --bg-dark-alt: #111827;
  --bg-light: #f5f5f5;
  --bg-surface: #f4f4f5;
  --bg-white: #fafafa;
  --bg-glass: rgba(255, 255, 255, 0.9);
  --bg-overlay-red: rgba(253, 58, 37, 0.08);

  /* Text */
  --text-primary: #09090b;
  --text-inverse: #edecec;
  --text-muted: #a1a1aa;
  --text-subtle: #71717a;
  --text-on-dark: #d4d4d8;

  /* Borders & Dividers */
  --border-light: #e4e4e7;
  --border-muted: #d4d4d8;
  --border-glass: rgba(255, 255, 255, 0.3);

  /* Interactive */
  --interactive-bg: #272727;          /* button base gradient start */
  --interactive-bg-alt: #080808;      /* inset shadow color */
  --interactive-highlight: rgba(255, 255, 255, 0.3);
  --interactive-press: #e9e9e9;       /* light button inset shadow */

  /* Special */
  --color-red-contrast: #ea2b16;
  --color-red-active: #ff3b26;
  --color-black-soft: #000000;
  --color-shadow-knob: #2e2e2e;
}
```

### 3.2 Typography (Detected)

**Primary Font:** `Urbanist, sans-serif` — used for all headings, body text, and UI.  
**Secondary Font:** `Roboto` — used for one detected body style (type‑11).  
**Icon Font:** `icomoon` — detected at `22px / 400 / 22px` line‑height.

```css
:root {
  --font-primary: 'Urbanist', sans-serif;
  --font-secondary: 'Roboto', sans-serif;
  --font-icon: 'icomoon';
}
```

#### Type Scale (Detected values — all `font-family: Urbanist, sans-serif` unless noted)

```css
:root {
  /* Banner / Display */
  --text-display-xxl: 400 144px/144px var(--font-primary);
  --text-display-xl:   600 96px/96px   var(--font-primary);
  --text-display-l:   400 96px/96px   var(--font-primary);
  --text-display-m:   600 72px/72px   var(--font-primary);
  --text-display-s:   600 72px/72px   var(--font-primary);   /* same size? but with diff letter-spacing, handle separately */

  /* Headings */
  --text-heading-xl: 600 36px/48px var(--font-primary);     /* letter-spacing: -0.36px */
  --text-heading-l:  600 32px/40px var(--font-primary);
  --text-heading-m:  600 24px/32px var(--font-primary);
  --text-heading-s:  600 18px/28px var(--font-primary);
  --text-heading-xs: 600 16px/24px var(--font-primary);

  /* Body */
  --text-body-l:   400 20px/50px var(--font-primary);       /* large line-height */
  --text-body-m:   400 16px/24px var(--font-primary);
  --text-body-s:   400 14px/20px var(--font-primary);

  /* UI / Labels */
  --text-label:      600 16px/24px var(--font-primary);     /* letter-spacing: 0.48px */
  --text-button-m:   600 16px/24px var(--font-primary);     /* used in buttons */
  --text-button-s:   600 14px/20px var(--font-primary);
  --text-roboto-body: 500 16px/26px var(--font-secondary);

  /* Icons (icomoon) */
  --text-icon: 400 22px/22px var(--font-icon);
}
```

**Note:** Detected letter‑spacing values:  
- `--text-display-xl`: `-2.88px`  
- `--text-display-l`: `-2.88px`  
- `--text-display-m`: `-2.16px`  
- `--text-display-s`: `-0.03px`  
- `--text-heading-xl`: `-0.36px`  
- `--text-label`: `0.48px`  

Apply these via individual declarations, not shorthand, to preserve exact values.

### 3.3 Spacing Scale (Detected)

```css
:root {
  --space-xxs: 3px;
  --space-xs:  5px;
  --space-sm:  8px;
  --space-md:  12px;
  --space-lg:  16px;
  --space-xl:  20px;
  --space-2xl: 24px;
  --space-3xl: 32px;

  /* Specific detected spacing values not forming a clean scale: */
  --space-pad-button: 8px 12px;          /* skip link */
  --space-pad-button-compact: 4px 10px;  /* language option */
  --space-pad-button-primary: 14px 24px; /* CTA buttons */
  --space-pad-card: 32px;               /* process cards */
  --space-pad-section-hero: 16px 16px 0px;
  --space-margin-section: 180px 0px 160px;
  --space-gap-sm: 5px;
  --space-gap-md: 8px;
  --space-gap-lg: 12px;
  --space-gap-xl: 16px;
  --space-gap-2xl: 24px;
  --space-inset-bottom: 0px 0px 24px;
  --space-scroll-more-offset: -160px; /* transform translateX */
}
```

### 3.4 Radius Scale (Detected)

```css
:root {
  --radius-xs: 6px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  --radius-2xl: 38px;
  --radius-3xl: 40px;
  --radius-full: 99px;
  --radius-pill: 999px;
  --radius-circular: 50%;
  --radius-hero-image: 40px;
  --radius-scroll-more: 40px 40px 0px 0px;
  --radius-nav-link: 0px 20px 20px 0px;  /* detected but low confidence — used on some nav? */
  --radius-specific-11: 11px;
  --radius-specific-13: 13px;
}
```

### 3.5 Shadows (Detected — exact multi‑layer values)

```css
:root {
  /* shadow-1: Go‑top button shadow (white glow) */
  --shadow-go-top: rgba(255, 255, 255, 0.1) 0px 4px 20px 0px;

  /* shadow-2: Language option active (light proximity shadow) */
  --shadow-lang-active: rgba(0, 0, 0, 0.1) 0px 1px 3px 0px;

  /* shadow-3: Primary dark CTA button (truncated in raw data, shown as many layers) 
     Used on .tf-btn (Pesan Audit AI Gratis) */
  --shadow-btn-dark: 
    rgb(8, 8, 8) 0px -3px 0px 0px inset,      /* bottom inset dark edge */
    rgba(255, 255, 255, 0.3) 0px 1px 0px 0px inset,  /* top highlight (emboss) */
    rgba(0, 0, 0, 0.12) 0px 2.77px 2.21px 0px,
    rgba(0, 0, 0, 0.13) 0px 6.65px 5.32px 0px,
    rgba(0, 0, 0, 0.133) 0px 12.52px 10.02px 0px,
    rgba(0, 0, 0, 0.14) 0px 22.34px 17.87px 0px,
    rgba(0, 0, 0, 0.15) 0px 41.1px 32.88px 0px,
    rgba(0, 0, 0, 0.16) 0px 100px 80px 0px;
    /* Raw data truncated after the 100px layer — all available layers listed as shown */

  /* shadow-4: Light CTA button variant (used on secondary?) */
  --shadow-btn-light: 
    rgb(233, 233, 233) 0px -3px 0px 0px inset,
    rgba(255, 255, 255, 0.698) 0px 1px 0px 0px inset,
    rgba(0, 0, 0, 0.12) 0px 2.77px 2.21px 0px,
    rgba(0, 0, 0, 0.14) 0px 3px 3px 0px;

  /* shadow-5: Red glow shadow — used on elements with red accent */
  --shadow-red-glow: 
    rgba(0, 0, 0, 0.086) 0px 3.44px 5.57px 0px,
    rgba(255, 59, 0, 0.165) 0px 22.91px 37.08px 0px,
    rgba(255, 59, 0, 0.05) 0px 76px 123px 0px,
    rgba(255, 59, 0, 0.1) 0px 5.05px 8.18px 0px,
    rgba(255, 59, 0, 0.08) 0px 24.54px 39.73px 0px;
    /* truncated — all available layers shown */

  /* shadow-6: Similar to shadow‑4 but without the 2.77px layer */
  --shadow-btn-light-alt: 
    rgb(233, 233, 233) 0px -3px 0px 0px inset,
    rgba(255, 255, 255, 0.698) 0px 1px 0px 0px inset,
    rgba(0, 0, 0, 0.14) 0px 3px 3px 0px;

  /* shadow-7: Dark knob element (e.g., toggle) */
  --shadow-knob-dark: 
    rgba(0, 0, 0, 0.06) 0px 7.77px 2.21px 0px,
    rgba(0, 0, 0, 0.1) 0px 3px 3px 0px,
    rgb(46, 46, 46) 0px -8px 0px 0px inset,
    rgba(255, 255, 255, 0.3) 0px 4px 0px 0px inset;

  /* shadow-8: Light knob element */
  --shadow-knob-light: 
    rgba(0, 0, 0, 0.06) 0px 7.77px 2.21px 0px,
    rgba(0, 0, 0, 0.1) 0px 3px 3px 0px,
    rgba(0, 0, 0, 0.05) 0px -8px 0px 0px inset,
    rgba(255, 255, 255, 0.6) 0px 4px 0px 0px inset;

  /* shadow-9: Card shadow (soft with inset highlights) */
  --shadow-card: 
    rgba(0, 0, 0, 0.06) 0px 7.77px 16px 0px,
    rgba(0, 0, 0, 0.1) 0px 3px 3px 0px,
    rgba(0, 0, 0, 0.05) 0px -8px 0px 0px inset,
    rgba(255, 255, 255, 0.6) 0px 4px 0px 0px inset;

  /* shadow-10: Deep multi‑layer shadow (truncated) */
  --shadow-deep: 
    rgba(0, 0, 0, 0.12) 0px 2.77px 2.21px 0px,
    rgba(0, 0, 0, 0.13) 0px 6.65px 5.32px 0px,
    rgba(0, 0, 0, 0.133) 0px 12.52px 10.02px 0px,
    rgba(0, 0, 0, 0.14) 0px 22.34px 17.87px 0px,
    rgba(0, 0, 0, 0.15) 0px 41.1px 32.88px 0px,
    rgba(0, 0, 0, 0.16) 0px 100px 80px 0px;

  /* shadow-11: Light card with heavy bottom inset */
  --shadow-card-light: 
    rgb(234, 234, 234) 0px -8px 0px 0px inset,
    rgba(255, 255, 255, 0.6) 0px 4px 0px 0px inset,
    rgba(0, 0, 0, 0.06) 0px 7.77px 2.21px 0px,
    rgba(0, 0, 0, 0.1) 0px 3px 3px 0px;

  /* shadow-12: Card with softer inset */
  --shadow-card-soft: 
    rgba(0, 0, 0, 0.05) 0px -8px 0px 0px inset,
    rgba(255, 255, 255, 0.6) 0px 4px 0px 0px inset,
    rgba(0, 0, 0, 0.06) 0px 7.77px 16px 0px,
    rgba(0, 0, 0, 0.1) 0px 3px 3px 0px;

  /* shadow-13: Variant with 4px bottom inset */
  --shadow-card-variant: 
    rgba(0, 0, 0, 0.05) 0px -4px 0px 0px inset,
    rgba(255, 255, 255, 0.6) 0px 4px 0px 0px inset,
    rgba(0, 0, 0, 0.06) 0px 7.77px 16px 0px,
    rgba(0, 0, 0, 0.1) 0px 3px 3px 0px;

  /* shadow-14: Similar to shadow‑9 but different order */
  --shadow-card-alt: 
    rgba(0, 0, 0, 0.06) 0px 7.77px 16px 0px,
    rgba(0, 0, 0, 0.1) 0px 3px 3px 0px,
    rgba(0, 0, 0, 0.05) 0px -4px 0px 0px inset,
    rgba(255, 255, 255, 0.6) 0px 4px 0px 0px inset;

  /* shadow-15: Red glow button shadow (truncated) */
  --shadow-btn-red-glow: 
    rgba(0, 0, 0, 0.06) 0px -3px 0px 0px inset,
    rgba(255, 255, 255, 0.6) 0px 1px 0px 0px inset,
    rgba(0, 0, 0, 0.086) 0px 3.44px 5.57px 0px,
    rgba(255, 59, 0, 0.165) 0px 22.91px 37.08px 0px,
    rgba(255, 59, 0, 0.05) 0px 76px 123px 0px,
    rgba(255, 59, 0, 0.1) 0px 5.05px 8.18px 0px;

  /* shadow-16: Strong red glow drop shadow */
  --shadow-drop-red: rgba(0, 0, 0, 0.1) 4.29817px 18.6254px 28.6545px 0px;

  /* shadow-17: Compact dark button shadow (used on .tf-btn?) */
  --shadow-btn-dark-compact: 
    rgb(8, 8, 8) 0px -3px 0px 0px inset,
    rgba(255, 255, 255, 0.3) 0px 1px 0px 0px inset,
    rgba(0, 0, 0, 0.12) 0px 2.77px 2.21px 0px,
    rgba(0, 0, 0, 0.14) 0px 3px 3px 0px;
}
```

**No `text-shadow` was detected** — all shadow data refers to `box-shadow`.

### 3.6 Gradients (Detected — exact values)

```css
:root {
  /* Gradient 1: Dark button glass layer (used on .tf-btn dark variant) */
  --gradient-btn-dark: radial-gradient(62.56% 62.56% at 28.14% -10.42%, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(0deg, #272727, #272727);

  /* Gradient 2: Hero background image (url) */
  --gradient-hero-image: url('https://pawbytes.io/aigocy/assets/images/section/hero-1.jpg');

  /* Gradient 3: Light surface with glass shine (used on light sections) */
  --gradient-surface-light: linear-gradient(0deg, #f5f5f5, #f5f5f5), radial-gradient(62.56% 62.56% at 28.14% -10.42%, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%);

  /* Gradient 4: Dark metallic gradient (used on overlays/headers) */
  --gradient-metallic: linear-gradient(132.09deg, #43484d 11.15%, #292c2e 79.01%);

  /* Gradient 5: Red accent gradient (used on CTAs with red) */
  --gradient-red: linear-gradient(0deg, #ea2b16 0%, #ff3b26 100%);

  /* Gradient 6: Light glass shine (used on light backgrounds) */
  --gradient-glass-light: radial-gradient(62.56% 62.56% at 28.14% -10.42%, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(0deg, #f5f5f5, #f5f5f5);

  /* Gradient 7: Fade to dark (used for hero overlay) */
  --gradient-fade-dark: linear-gradient(360deg, rgba(41, 44, 46, 0) 0%, #292c2e 100%);

  /* Gradient 8: Hyper dark glass (used on .section? / dark cards) */
  --gradient-dark-glass: radial-gradient(62.56% 62.56% at 28.14% -10.42%, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(0deg, #18181b, #18181b);

  /* Gradient 9: Red gradient combined with glass shine */
  --gradient-red-glass: linear-gradient(0deg, #ea2b16 0%, #ff3b26 100%), radial-gradient(62.56% 62.56% at 28.14% -10.42%, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%);

  /* Gradient 10: Red glow corner (top right) */
  --gradient-red-corner-tr: radial-gradient(circle at 100% 0%, rgb(253, 58, 37) 0%, rgba(0, 0, 0, 0) 90%);

  /* Gradient 11: Red glow corner (bottom right) */
  --gradient-red-corner-br: radial-gradient(circle at 100% 100%, rgb(253, 58, 37) 0%, rgba(0, 0, 0, 0) 90%);

  /* Gradient 12: Right‑to‑left fade out */
  --gradient-fade-right: linear-gradient(to right, rgb(253, 58, 37) 0%, rgba(0, 0, 0, 0) 100%);

  /* Gradient 13: Left‑to‑right fade out */
  --gradient-fade-left: linear-gradient(to left, rgb(253, 58, 37) 0%, rgba(0, 0, 0, 0) 100%);

  /* Gradient 14: White highlight fade (used on overlay) */
  --gradient-white-shine: linear-gradient(0deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0) 100%);

  /* Gradient 15: Horizontal glass reflection (used on buttons) */
  --gradient-glass-reflection: linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 50%, rgba(255, 255, 255, 0) 100%);
}
```

**Note:** Gradients are most often used on **button backgrounds** and **section overlays**. The radial‑glass pattern (at position 62.56% 62.56%) appears on nearly every dark button or card to give a subtle glass highlight. The red corner gradients (10 & 11) are used as decorative glows around the page.

### 3.7 Effects (Detected)

```css
:root {
  --blur-strong: blur(44px);
  --blur-moderate: blur(56px);
  --blur-light: blur(4px);
  --opacity-faded: 0.0663;
  --opacity-light: 0.8687;
  --filter-invert: brightness(0) invert(1);
  --mix-blend-default: normal;  /* detected as 'normal, normal' */
}
```

**Backdrop‑filter usage**: The `blur(44px)` and `blur(56px)` are likely applied to overlay elements (e.g., glass panels). The `filter: brightness(0) invert(1)` is used on an icon to make it white on dark backgrounds.

### 3.8 Motion (Detected)

```css
:root {
  /* Transition durations */
  --duration-fast: 0.3s;
  --duration-base: 0.6s;
  --duration-slow: 0.8s;
  --duration-1s: 1s;

  /* Easing curves */
  --ease-exit: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: ease-in-out;
  --ease-linear: linear;
  --ease-default: ease;

  /* Transition shorthand (multi‑property) */
  --transition-fast: 0.3s ease;
  --transition-base: 0.6s var(--ease-exit);
  --transition-bg-color: background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;

  /* Animation names (detected but keyframes not analyzed) */
  --animation-icon-bounce: iconBounce;
  --animation-move3: move3;
}
```

**Specific detected transitions:**
- `background-color 0.3s, color 0.3s, box-shadow 0.3s` (all `ease`) — used on language option links.
- General elements use `0.3s` transition shorthand.
- `.process-card` uses `0.6s cubic-bezier(0.22, 1, 0.36, 1)` (likely entrance animation).
- A 0.8s `ease-in-out` transition on `transform` is detected on some elements.

**⚠️ Low confidence — keyframe definitions were not captured.** The animation names `iconBounce` and `move3` were extracted from computed styles, but their keyframe rules were not included in the analysis. Implementation must supply appropriate keyframes based on observed intent.

### 3.9 Breakpoints (Detected)

Analysis indicates responsive stylesheets and media queries are in use. Specific breakpoint values were not extracted from the raw CSS due to the single‑page nature. Tailwind‑style classes suggest breakpoints at standard tw values:
- `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px), `2xl` (1536px).

## 4. Typography System

### Complete Type Scale with CSS

```css
/* Type 6: Display XL (400 weight) */
h1.display-l {
  font-family: 'Urbanist', sans-serif;
  font-size: 96px;
  font-weight: 400;
  line-height: 96px;
  letter-spacing: -2.88px;
}

/* Type 7: Display XL (600 weight) */
h1.display-xl {
  font-family: 'Urbanist', sans-serif;
  font-size: 96px;
  font-weight: 600;
  line-height: 96px;
  letter-spacing: -2.88px;
}

/* Type 12: Display XXL (600) */
h1.display-xxl {
  font-family: 'Urbanist', sans-serif;
  font-size: 144px;
  font-weight: 600;
  line-height: 144px;
  letter-spacing: -4.32px;
}

/* Type 8: Display M (72px, 600) */
h2.display-m {
  font-family: 'Urbanist', sans-serif;
  font-size: 72px;
  font-weight: 600;
  line-height: 72px;
  letter-spacing: -2.16px;
}

/* Type 16: Display S (72px, 600, different letter-spacing) */
h2.display-s {
  font-family: 'Urbanist', sans-serif;
  font-size: 72px;
  font-weight: 600;
  line-height: 72px;
  letter-spacing: -0.03px;
}

/* Type 14: Heading XL (36px, 600) */
h2.heading-xl {
  font-family: 'Urbanist', sans-serif;
  font-size: 36px;
  font-weight: 600;
  line-height: 48px;
  letter-spacing: -0.36px;
}

/* Type 9: Heading L (32px, 600) */
h3.heading-l {
  font-family: 'Urbanist', sans-serif;
  font-size: 32px;
  font-weight: 600;
  line-height: 40px;
}

/* Type 17: Heading M (24px, 600) */
h4.heading-m {
  font-family: 'Urbanist', sans-serif;
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
}

/* Type 10: Heading S (18px, 600) */
h5.heading-s {
  font-family: 'Urbanist', sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 28px;
}

/* Type 1: Body M (16px, 400) */
p.body-m {
  font-family: 'Urbanist', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
}

/* Type 2: Body L (20px, 400) – large line-height */
p.body-l {
  font-family: 'Urbanist', sans-serif;
  font-size: 20px;
  font-weight: 400;
  line-height: 50px;
}

/* Type 13: Body S (14px, 400) */
p.body-s {
  font-family: 'Urbanist', sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}

/* Type 4: Label / button (16px, 600) */
.label,
.btn-text {
  font-family: 'Urbanist', sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

/* Type 15: Label with letter-spacing */
.label-spaced {
  font-family: 'Urbanist', sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: 0.48px;
  text-transform: none;
}

/* Type 5: Small label (14px, 600) */
.label-sm {
  font-family: 'Urbanist', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

/* Type 11: Roboto body (16px, 500) */
.text-roboto {
  font-family: 'Roboto', sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 26px;
}

/* Type 3: icomoon icon */
.icon {
  font-family: 'icomoon';
  font-size: 22px;
  font-weight: 400;
  line-height: 22px;
}
```

## 5. Color System & Semantic Roles

| Token | HEX / RGBA | Usage | Contrast Ratio (est.) |
|-------|-----------|-------|----------------------|
| `--color-background-dark` | `#09090b` | Main dark background | White text on this yields ~16.4:1 (AA/AAA) |
| `--color-background-light` | `#f5f5f5` | Light section backgrounds | Black text yields ~16.1:1 |
| `--color-surface-light` | `#f4f4f5` | Card surfaces | Black text yields ~16.0:1 |
| `--color-brand-red` | `#fd3a25` | Accent / CTA | White text yields ~4.5:1 (AA for large text) |
| `--color-text-primary` | `#09090b` | Body text on light | Excellent on light bg |
| `--color-text-inverse` | `#edecec` | Body text on dark | ~16:1 on dark bg |
| `--color-text-muted` | `#a1a1aa` | Muted text | On dark bg ~4.4:1 (AA) |
| `--color-text-subtle` | `#71717a` | Subtle text | On dark bg ~7.5:1 (AAA) |
| `--color-text-on-dark` | `#d4d4d8` | Secondary text on dark | ~11.5:1 on dark |
| `--color-border-light` | `#e4e4e7` | Subtle borders | N/A |
| `--color-border-muted` | `#d4d4d8` | Muted borders | N/A |
| `--color-interactive-bg` | `#272727` | Dark button gradient stop | N/A |
| `--color-interactive-highlight` | `rgba(255,255,255,0.3)` | Button highlight overlay | N/A |

Bootstrap CSS variables are also present (e.g., `--bs-blue`, `--bs-red`) but are not used as primary brand colors based on computed styles.

## 6. Layout, Grid & Spacing

### Container & Section Rhythm

The page uses a fixed‑width container (`width: 1440px` for hero section) and likely flexible centering. Section padding follows a pattern of `180px 0px 160px` for major sections (margin on top/bottom). Inside sections, spacing between elements uses `24px` gaps and `16px` padding.

```css
/* Section defaults */
.section {
  padding: 180px 0px 160px;
}

/* Hero section */
.section-hero {
  position: relative;
  width: 1440px;
  height: 1000px;
  padding: 16px 16px 0px;
  display: block;
}

/* Grid / Flex patterns */
.flex-row {
  display: flex;
  gap: var(--space-gap-lg);  /* 12px */
}

.flex-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-gap-xl);  /* 16px */
}

/* Process card grid */
.process-card {
  width: 762px;
  height: 512px;
  display: flex;
  border-radius: var(--radius-3xl);
  padding: var(--space-3xl);
  background: var(--color-surface-light);
  box-shadow: var(--shadow-card);
}
```

### Z‑Index Stacking (Observed)

The analysis reports z‑index layers: `1, 1, 1, 1, 1, 1, 5, 5`. Likely:
- `z-index: 1` – base content, cards
- `z-index: 5` – fixed header / navigation
- `z-index: 1000` – go‑top button (explicitly `zIndex: 1000`)
- `z-index: 9999` – skip‑link (explicitly `zIndex: 9999`)

```css
.skip-link {
  z-index: 9999;
}
#goTop {
  z-index: 1000;
}
```

## 7. Component Specifications

### 7.1 Primary Dark CTA Button `.tf-btn` (Pesan Audit AI Gratis / Jadwalkan Audit AI Gratis)

```css
.tf-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 14px 24px;
  border-radius: var(--radius-full, 99px);
  border: none;
  background: var(--gradient-btn-dark);
  background-size: auto, auto;
  box-shadow: var(--shadow-btn-dark);
  transition: 0.3s ease;
  position: relative;     /* for z‑index stacking */
  font-family: 'Urbanist', sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: #ffffff;         /* inferred from contrast */
  cursor: pointer;
}

/* Hover state (transition only, no color change detected) */
.tf-btn:hover {
  transition-duration: 300ms;
}
```

### 7.2 Language Switcher `.lang-option` (🇮🇩 ID active, 🇺🇸 EN inactive)

```css
.lang-option {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: var(--radius-pill, 999px);
  border: none;
  font-family: 'Urbanist', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--color-text-primary);
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
}

.lang-option.active {
  background-color: rgba(255, 255, 255, 0.9);
  box-shadow: var(--shadow-lang-active);
}

.lang-option:not(.active) {
  background-color: transparent;  /* or lighter */
}
```

### 7.3 Process Card `.process-card` (Audit Alur Kerja)

```css
.process-card {
  display: flex;
  flex-direction: column;   /* inferred from layout */
  justify-content: flex-end; /* content at bottom */
  width: 762px;
  height: 512px;
  padding: 32px;
  border-radius: var(--radius-3xl, 40px);
  background: var(--color-surface-light);
  box-shadow: var(--shadow-card);
  border: none;
  color: var(--color-text-primary);
}
```

### 7.4 Skip Link `.skip-link`

```css
.skip-link {
  position: absolute;
  z-index: 9999;
  display: block;
  width: 130px;
  height: 40px;
  padding: 8px 12px;
  border-radius: var(--radius-xs, 6px);
  background: var(--color-background-dark-alt, #111827);
  color: #ffffff;
  font-family: 'Urbanist', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  border: none;
  transition: 0.3s ease;
}
```

### 7.5 Go‑Top Button `#goTop`

```css
#goTop {
  position: fixed;
  bottom: 2rem;               /* inferred */
  right: 2rem;                /* inferred */
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-full, 99px);
  background: #000000;
  border: none;
  box-shadow: var(--shadow-go-top);
  transition: 0.3s ease;
  cursor: pointer;
}
```

### 7.6 Scroll‑More Link `.scroll-more`

```css
.scroll-more {
  position: absolute;
  bottom: 0;                  /* inferred */
  left: 50%;
  transform: translateX(-50%);  /* actual transform: matrix(1,0,0,1,-160,0) on 320px wide → centering */
  width: 320px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 12px;
  border-radius: var(--radius-scroll-more, 40px 40px 0px 0px);
  background: var(--color-text-inverse, #edecec);
  color: var(--color-text-primary);
  transition: 0.3s ease;
  cursor: pointer;
}
```

### 7.7 Social / Action Link (e.g., Twitter/X) `.text-body-1.fw-semibold`

```css
.social-link {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 20px 40px;
  border-radius: var(--radius-lg, 24px);
  background: var(--color-surface-light);
  box-shadow: var(--shadow-card-alt);
  transition: 0.3s ease;
  color: var(--color-text-primary);
  font-family: 'Urbanist', sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}
```

## 8. Interaction & Feedback States

### 8.1 Hover/Focus Transitions

Most interactive elements use a simple `0.3s ease` transition on all properties. Specific multi‑property transitions are used on the language switcher:

```css
.lang-option {
  transition: background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
}
```

**⚠️ Low confidence — exact hover/focus color changes were not captured.** The analysis only recorded transition properties, not the target states. For accessibility, ensure at least a 3:1 contrast ratio change on hover/focus. Based on common patterns:
- Buttons may darken or lighten the background.
- Links may change color or add underline.

### 8.2 Active / Press State

Inset shadows on buttons (e.g., `rgb(8, 8, 8) 0px -3px 0px 0px inset`) suggest a pressed state that deepens the bottom edge. Implementation should mimic this.

### 8.3 Focus Ring

Analysis did not detect a specific `outline` or `box-shadow` for focus. **Accessibility requirement:** all interactive elements must have a visible focus indicator, e.g., `outline: 2px solid #fd3a25` or a focus ring equivalent.

### 8.4 Cursor

All interactive elements should have `cursor: pointer`.

## 9. Motion & Animation Guidelines

### 9.1 Transition Specifications

| Property | Duration | Easing | Trigger |
|----------|----------|--------|---------|
| `background-color` | 300ms | ease | hover/focus |
| `color` | 300ms | ease | hover/focus |
| `box-shadow` | 300ms | ease | hover/focus |
| `transform` | 800ms | ease-in-out | hover/focus (on scroll‑more?) |
| `all` | 300ms | ease | default interactive |

### 9.2 Animations (Detected Names)

```css
/* Animation: iconBounce – detected on some icon elements */
.element-with-bounce {
  animation: iconBounce 2s linear infinite;
}
/* ⚠️ Low confidence — actual keyframes unknown. Must be supplied by developer. */

/* Animation: move3 – detected on some scrolling element */
.element-with-move3 {
  animation: move3 1s ease-in-out infinite;  /* duration 1s from motion‑17 */
}
/* ⚠️ Low confidence — actual keyframes unknown. Must be supplied by developer. */
```

**Recommended keyframe implementation based on common web patterns:**

```css
@keyframes iconBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

@keyframes move3 {
  0% { transform: translateX(0); }
  100% { transform: translateX(10px); }
}
```

### 9.3 Entrance Animation (Inferred)

One element uses `0.6s cubic-bezier(0.22, 1, 0.36, 1)` — this is a standard “ease‑out” curve for entrance. Likely applied via `animation: fadeInUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;` or as a transition.

```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

## 10. Responsive Behavior (Observed)

Utility‑class framework (likely Tailwind) and Bootstrap variables present indicate a responsive grid. Specific breakpoints are inferred as Tailwind defaults:

```css
/* sm (640px) – mobile adjustments */
@media (max-width: 640px) {
  .section-hero { width: 100%; height: auto; padding: 12px; }
  .tf-btn { width: 100%; }
  .process-card { width: 100%; height: auto; }
  .scroll-more { width: 90%; transform: translateX(-50%); }
}

/* md (768px) – tablet */
@media (max-width: 768px) {
  .section { padding: 100px 0px; }
}

/* lg (1024px) – desktop */
@media (min-width: 1024px) {
  .d-lg-flex { display: flex; }
}
```

**⚠️ Low confidence — exact responsive values were not captured.** The above breakpoints are inferred from common practice and the detection of Tailwind classes.

## 11. Accessibility Requirements

- **Skip link** is present (`.skip-link`) – must be functional.
- **Focus indicator** must be added for all interactive elements. Use a 2px solid red outline (`#fd3a25`) or a custom focus ring.
- **Color contrast**:
  - Dark background text (`#edecec`) on `#09090b` passes AAA.
  - Red text on white (`#fd3a25` on `#fff`) passes AA for large text only; ensure sufficient size for CTAs.
  - Muted text (`#a1a1aa`) on dark background meets AA (4.4:1) but not AAA.
- **Semantic HTML**: Use `<h1>` for hero heading, `<h2>` for section headings, `<nav>` for navigation, `<main>` and
