# Genesis Vocational Institute — Admissions Assistant

A mobile-first, **menu-driven** assistant that helps prospective students learn about
**Genesis Vocational Institute (GVI)** — programs, tuition, schedule, location, hours —
and funnels them to **call or email** the school. Built to turn social-media traffic
(Instagram/Facebook bios, QR codes) into real admissions conversations.

- **No API. No server. No monthly cost.** Plain HTML/CSS/JavaScript.
- Bilingual: opens in **Spanish**, with a one-tap toggle to **English**.
- No WhatsApp button (GVI has no WhatsApp line) — contact bar is **Call / Email / Directions / Website**.
- No videos/audio yet — the engine already supports adding them later (see `content.js` bottom).

---

## Files

| File                | What it is                                              | Edit it? |
|---------------------|---------------------------------------------------------|----------|
| `content.js`        | **The school's info** — programs, prices, contact, menu | ✅ **Yes** |
| `index.html`        | Page structure + branding/meta                          | Rarely   |
| `styles.css`        | Look & feel (WhatsApp style)                            | Rarely   |
| `app.js`            | The menu engine                                         | No       |
| `GENESIS_DATA.md`   | **Verified source of truth** (verbatim from the catalog) | When catalog changes |
| `assets/`           | Logo, icon, OG image                                    | —        |

> **Source of truth:** all data in `content.js` is transcribed from `GENESIS_DATA.md`,
> which was extracted verbatim from `Genesis Catalog 2026-2027 CRC.docx`
> (Volume XVIII, License #3805, effective 03/26/2026). Do not change a price/date/hour
> without re-reading the catalog.

---

## Programs (verified totals)

| Program | Clock Hours | Total Cost |
|---|---|---|
| Home Health Aide | 75 | $570 |
| Phlebotomy Technician | 165 | $650 |
| Nursing Assistant | 120 | $790 |
| Electrocardiograph (EKG) Technician | 165 | $650 |
| Patient Care Technician | 600 | $3,705 |
| Medical Assistant | 936 | $4,626 |
| Medical Billing & Coding | 1,000 | $4,260 |

Special: HHA + Nursing Assistant in the same calendar year = **$1,090** (save $270).

---

## Run / preview locally

Double-click `index.html`, or run a local server:
`python -m http.server` then open `http://localhost:8000`.

## Publish for free

Any static host: **Netlify Drop**, **GitHub Pages**, **Cloudflare Pages**, or **Vercel**
(no build step). Then put the link in GVI's Instagram/Facebook bio and turn it into a QR
code for flyers and the front desk.

---

## Open items to confirm with the school
1. **Accreditation** — the catalog says GVI "is an accredited institution" but does not name
   the accreditor in the sections read. Confirm before publishing any accreditation claim.
2. **Summer Recess** prints 2025 dates inside a 2026–2027 catalog — likely a typo; confirm.
3. **Logo** — provided (`assets/genesis-logo.jpg`, `assets/genesis-logo.svg`).
