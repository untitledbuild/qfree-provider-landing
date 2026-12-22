# qFree for clinics — join.qfree.health

Static landing page for clinic owners and doctors, built with [Astro](https://astro.build) and Tailwind CSS v4. Deployed to GitHub Pages at **https://join.qfree.health**.

The page makes one argument, "Quick for your patients. Chaos‑free for your clinic.", and shows it rather than describing it: every section carries a self‑contained product screen (the front‑desk queue, the patient's phone, OPD rules, reminders, analytics, the booking page) built in HTML/CSS so it is crisp at any size and easy to change. The look is black on white with the qFree violet as the only accent.

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # outputs ./dist
pnpm preview    # serves ./dist
pnpm check      # astro check (type-checks .astro files)
```

Requires Node 22+ and pnpm (pinned in `package.json`).

## Where things live

| Path | What |
| --- | --- |
| `src/config.ts` | Contact details, WhatsApp number, sign-in URL, pilot seat count, form options. Change these first. |
| `src/data/*.ts` | All page copy: the three problems (`problems.ts`), steps, the feature list and commitments (`features.ts`), plans, FAQ. |
| `src/data/screens.ts` | Sample data shown inside the two product screens (fictional names, serials, times, counts). |
| `src/components/screens/*.astro` | The mock product screens. Each declares its design width via `--cols` (width ÷ 16) and scales with its column. |
| `src/styles/mock.css` | The small UI kit the screens share (chips, rows, toggles, bars, phone and browser frames). |
| `src/components/*.astro` | One component per section, top to bottom of the page. |
| `src/styles/global.css` | Tailwind import, design tokens (`@theme`), base styles and the scroll‑reveal rules. |
| `public/og.jpg` | Social preview, a 1200×630 capture of the hero. |
| `public/CNAME` | Custom domain for GitHub Pages. |

## Contact and the lead form

There is no backend. Every "WhatsApp" link is a `https://wa.me/<number>?text=…` deep link with a prefilled message, and every email link points at the address in `src/config.ts` (currently business@qfree.health). The "Request a walkthrough" form at the bottom validates in the browser and opens the same kind of deep link with the clinic's details filled in. Plan buttons carry the chosen plan into that message.

## Motion and accessibility

Sections fade up as they enter the viewport. The effect only engages once JavaScript has marked `<html class="js">`, and never when the visitor prefers reduced motion, so nothing is hidden without JS. Mock screens and diagrams are decorative (`aria-hidden`) and each carries a visually hidden sentence describing what it shows.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site with `withastro/action` and publishes it with `actions/deploy-pages`.

One-time setup in the GitHub repository:

1. **Settings → Pages → Build and deployment → Source:** *GitHub Actions*.
2. **Settings → Pages → Custom domain:** `join.qfree.health` (the committed `public/CNAME` keeps it across deploys).
3. At your DNS provider add `CNAME join → untitledbuild.github.io`.
4. Once the certificate is issued, tick **Enforce HTTPS**.

## Design sources

The first version implemented the Figma frame `eF7atqIcDzvTOqVNT7kMgZ` / `203:1085` ("Clinic landing · 1440"). The current page departs from it deliberately: product screens instead of stock photography, a black‑and‑white palette, and far less copy. There is no photography: every graphic on the page is drawn in code. Vertical rhythm comes from one token, `--section-y` (5rem, 8rem from `lg`), applied with the `section-y` / `section-b` utilities in `src/styles/global.css`; a section that follows one with the same background uses `section-b` so the gap is not doubled. The hero board has a `compact` variant for phones.

Illustrations live in `src/components/illustrations/` (line art in ink with the brand violet as the only accent, shared `Person.astro` silhouettes, `illo.css` for the stroke and colour classes; the hero `ClinicBoard.astro` draws every doctor's sessions as a grid from `clinicDay` in `src/data/screens.ts`); the two product screens (`screens/DeskQueue.astro`, `screens/PatientPhone.astro`) use the mock-screen kit in `mock.css`.
