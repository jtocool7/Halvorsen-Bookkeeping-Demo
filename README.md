# Halvorsen Tax & Bookkeeping — Website Demo

![HTML5](https://img.shields.io/badge/HTML5-Single--File-1F4D3A?style=flat-square) ![CSS3](https://img.shields.io/badge/CSS3-Custom%20Properties-3B5B7A?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-B8733D?style=flat-square) ![Dependencies](https://img.shields.io/badge/Dependencies-Zero-E9DFC9?style=flat-square)

A self-contained, multi-page demo website built for **Halvorsen Tax & Bookkeeping, LLC**—a fictional Fort Collins, Colorado tax, bookkeeping, payroll, and IRS resolution firm.

> \[!NOTE\] All business details, team members, testimonials, phone numbers (`555-01xx`), and domains (`.example`) are fictional placeholders created for demonstration purposes.

---

## Brand Identity

**Look & Feel:** Calm, trustworthy, and local — *"Colorado mountains, not Wall Street."*

### Color Palette (70 / 20 / 10 Light-First)

| Role | Color Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas (70%)** | Crisp Alabaster / White | `#FAF9F6` / `#FFFFFF` | Primary backgrounds and whitespace |
| **Surface (20%)** | Warm Sand | `#E9DFC9` / `#F7F3EA` | Alternating section bands, callouts, borders |
| **Primary Brand** | Deep Pine Green | `#1F4D3A` | Headings, logo mark, icons, footer |
| **Secondary Brand** | Slate Blue | `#3B5B7A` | Eyebrows, links, secondary buttons |
| **Action Accent (10%)** | Accent Copper | `#B8733D` | Primary CTAs, active tabs, chart line |

### Typography & Logo

* **Headings:** `Libre Caslon Display` & `Libre Caslon Text`
* **Body & UI:** `Source Sans 3` (with `tabular-nums` for dates, phone numbers, and metrics)
* **Logo:** Custom inline SVG depicting two Front Range mountain peaks transitioning into a rising line chart, paired with a `HALVORSEN` serif wordmark.

---

## Site Architecture

Built as a single HTML file (`halvorsen_tax_bookkeeping.html`) with lightweight client-side hash routing:

* **Homepage (`#index`)** — Hero with animated mountain-chart ridge, credential proof bar, tabbed 4-service showcase, "Who We Serve" section, 6-point "Why Halvorsen" ledger, client testimonials, team preview, 4-step onboarding timeline + video modal, FAQ accordion, Northern Colorado service area, blog preview, and pre-footer CTA.
* **Service Pages** — `#bookkeeping`, `#tax-preparation`, `#payroll`, `#irs-tax-resolution`.
* **About (`#about`)** — Full bios for Ingrid Halvorsen (EA), Marcus Delgado, and Priya Raman, plus credentials and office imagery.
* **Blog (`#blog`)** — Category filter pills and 3 full launch articles (contractor bookkeeping mistakes, IRS CP2000 notices, Colorado FAMLI).
* **Contact (`#contact`)** — Exclusive home of `#ghl-calendar`, office address, regular & tax-season hours, and bilingual support note.
* **Legal** — `#privacy` and `#terms` (including A2P SMS disclosures).

---

## Key Features

* **Tasteful Motion:** Stroke-drawn SVG logo and ridge horizon, scroll-triggered staggered reveals, animated ledger hairline dividers, sliding Copper tab indicator, scroll-drawing timeline, and smooth CSS grid-row FAQ accordions (fully respecting `prefers-reduced-motion`).
* **Interactive UI:**
  * Bilingual *"Translate to English / Ver en español"* toggle on the Spanish client testimonial.
  * Playable 60-second onboarding video walkthrough modal.
  * Interactive demo booking scheduler on `#contact` ready to be replaced with a live GoHighLevel embed.
* **Zero Build Step:** Pure HTML, CSS, and vanilla JavaScript with no external frameworks or bundlers required.

---

## Quick Start

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/halvorsen-tax-bookkeeping.git
   cd halvorsen-tax-bookkeeping
   ```
2. Open `halvorsen_tax_bookkeeping.html` directly in your browser (or serve it with any static server / GitHub Pages).

---

## Project Structure

```text
.
├── halvorsen_tax_bookkeeping.html          # Complete single-file multi-page website
├── halvorsen_brand_website_blueprint.html  # Formatted Brand Identity & Website Blueprint
└── README.md                               # Project documentation
```

---

## Production Launch Checklist

* \[ \] Replace the demo scheduler inside `#ghl-calendar` on `#contact` with the live GoHighLevel embed code.
* \[ \] Swap placeholder Unsplash images with real team headshots, office photos, and job-site photography.
* \[ \] Connect the 60-second onboarding video modal to the hosted video file.
* \[ \] Update social and Google Business Profile URLs.
* \[ \] Review Privacy Policy, Terms & Conditions, and A2P SMS disclosures prior to launch.
