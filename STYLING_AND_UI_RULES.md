Here is a comprehensive **Design & UI/UX Guideline** for the **Support Copilot** brand.

This document codifies the "Enterprise Dark Mode" aesthetic we have built, ensuring consistency across your web platform, marketing materials, and future product features.

-----

# 🎨 Support Copilot: Design System & UI/UX Guidelines

**Version 1.0** | **Theme:** "Technical Trust & Ethereal Speed"

## 1\. Core Design Philosophy

Our visual language sits at the intersection of **Developer Tools** (technical, precise, dark mode) and **Modern SaaS** (friendly, gradient-rich, easy).

  * **Trust through Precision:** Use thin borders, grids, and monospace fonts to convey that our engine is precise and reliable.
  * **Speed through Light:** Use gradients (Indigo/Cyan) and glows to imply energy, data flow, and speed.
  * **Clarity through Contrast:** High contrast text (White on Slate-950) ensures readability, while muted grays (Slate-400) handle secondary info.

-----

## 2\. Color Palette

We do not use flat colors. We use **depth**.

### The "Void" (Backgrounds)

  * **Primary Background:** `Slate-950` (\#020617) - *Not pure black. A very deep, cold blue-grey.*
  * **Surface / Cards:** `Slate-900` with varying opacity (e.g., `bg-slate-900/50`) + `backdrop-blur`.

### The "Energy" (Brand Gradients)

  * **Primary Gradient:** `from-indigo-500` (\#6366f1) `to-cyan-400` (\#22d3ee).
      * *Usage:* Text highlights, primary buttons, active borders, and flow lines.
  * **Success / ROI:** `Emerald-500` (\#10b981).
      * *Usage:* ROI stats, "Live" badges, success states.
  * **The Glow:** `Indigo-500/20` (20% opacity).
      * *Usage:* Ambient background blobs behind hero sections.

### The "Structure" (Borders & Dividers)

  * **Passive Border:** `Slate-800` (\#1e293b).
  * **Active/Hover Border:** `Indigo-500/50`.

-----

## 3\. Visual Motifs & Textures

### A. The Architectural Grid

We use a subtle background grid to ground elements in "technical reality."

  * **Implementation:** A 1px dashed or dotted line.
  * **CSS:** `linear-gradient(to right, #4f4f4f2e 1px, transparent 1px)`
  * **Vibe:** Blueprints, schematics, engineering.

### B. Glassmorphism (The "HUD" Effect)

UI elements (Cards, Navbars, Modals) should feel like glass floating over the grid.

  * **Recipe:**
    1.  Background: `bg-slate-900/60` (semi-transparent).
    2.  Blur: `backdrop-blur-md`.
    3.  Border: `border border-slate-800`.
    4.  Inner Shadow (Optional): `shadow-inner` (white/5).

### C. Ambient Glows

Never leave the background flat. Use large, blurred circles of color behind key focal points.

  * **Recipe:** `bg-indigo-500/10` + `blur-[100px]`.

-----

## 4\. Typography

### Primary Font: Sans-Serif (Inter or Geist Sans)

  * **Headings:** Bold / ExtraBold. Tight tracking (`tracking-tight`).
  * **Body:** Regular. `text-slate-400`. High readability.

### Secondary Font: Monospace (JetBrains Mono or Geist Mono)

  * **Usage:** API endpoints, status logs, "Step 01" labels, stats, and badges.
  * **Why:** Reinforces that this is a *tool*, not just a marketing page.
  * **Style:** Small size (`text-xs`), Uppercase (`uppercase`), wide tracking (`tracking-wider`).

-----

## 5\. UI Components Guide

### Buttons

  * **Primary:** Gradient background (`from-indigo-600 to-cyan-600`). Text White. Slight shadow glow (`shadow-indigo-500/20`). Rounded corners (`rounded-xl`).
  * **Secondary:** Transparent background. White Border or Slate-700 Border. Text Slate-300. Hover effect: `bg-slate-800`.

### Cards (Features / Pricing)

  * **Idle State:** Dark background (`bg-slate-900/40`), Grey border (`border-slate-800`).
  * **Hover State:** Border lights up (`border-indigo-500/50`), subtle inner glow, slight scale up (`scale-[1.02]`).

### Badges

  * **Style:** Pill shape (`rounded-full`).
  * **Background:** Low opacity color (`bg-indigo-500/10`).
  * **Border:** Matching subtle border (`border-indigo-500/20`).
  * **Text:** Bright accent color (`text-indigo-400`).
  * **Detail:** Often includes a pulsing dot or icon.

-----

## 6\. Motion & Interaction (UX)

### "The Live Simulator"

Instead of static screenshots, we use **simulated UI**.

  * **Concept:** Don't just say "We process refunds." Show a card moving from "Requested" to "Refunded."
  * **Execution:** Use `Framer Motion`. Elements should slide, fade, and scale. No abrupt cuts.

### Hover Effects

  * Everything interactive must react.
  * **Cards:** Glow on hover.
  * **Links:** Underline expands from left to right.
  * **Buttons:** Lift slightly or glow brighter.

### Flow Lines

  * Use SVG lines (dashed or solid) to connect steps (e.g., Step 1 -\> Step 2).
  * Animate particles moving along these lines to visualize data flow.

-----

## 7\. Iconography

  * **Library:** `Lucide React` (or Phosphor Icons).
  * **Style:** Thin stroke (`stroke-width={1.5}` or `2`).
  * **Color:** Usually Slate-400 in idle state, White or Accent Color in active state.
  * **Container:** Icons should often live inside a square container (`w-10 h-10`) with a rounded background (`bg-slate-800`).

-----

## 8\. Do's and Don'ts

| ✅ DO | ❌ DON'T |
| :--- | :--- |
| **Do** use dark gradients (Slate-900 to Slate-950). | **Don't** use pure black (\#000000). It kills depth. |
| **Do** use colored glows to guide the eye. | **Don't** use flat, solid colors for large backgrounds. |
| **Do** use monospace fonts for small details. | **Don't** use monospace for long paragraphs. |
| **Do** show the *product* UI (or simplified versions). | **Don't** use generic stock 3D illustrations (like 3D hands/people). |
| **Do** keep borders thin (1px). | **Don't** use thick, chunky borders. |

-----

## 9\. Example Component Structure (For Devs)

When handing off designs to developers, specify the structure as:

```html
<div class="relative bg-slate-950 overflow-hidden">
  
  <div class="absolute inset-0 bg-grid-pattern opacity-20" />
  
  <div class="absolute bg-indigo-500/10 blur-[100px]" />
  
  <div class="relative z-10 glass-card border border-slate-800">
     </div>
</div>
```