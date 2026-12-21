# qFree for clinics — join.qfree.health

Static landing page for clinics and doctors, built with [Astro](https://astro.build) and Tailwind CSS v4 from the Figma frame "Clinic landing · 1440", and deployed to GitHub Pages at **https://join.qfree.health**.

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # outputs ./dist
pnpm preview    # serves ./dist
pnpm check      # astro check (type-checks .astro files)
```

Requires Node 22+ and pnpm.

## Where things live

| Path | What |
| --- | --- |
| `src/config.ts` | Contact details, WhatsApp number, sign-in URL, pilot seat count, form options. Change these first. |
| `src/data/*.ts` | All page copy: steps, features, plans, FAQ. |
| `src/components/*.astro` | One component per section, top to bottom of the page. |
| `src/styles/global.css` | Tailwind import and the design tokens (`@theme`) from Figma. |
| `src/assets/` | Photos and SVG icons exported from Figma. |
| `public/CNAME` | Custom domain for GitHub Pages. |

## Lead forms

There is no backend. Both forms (hero call-back and "Bring my clinic online") validate in the browser and open a WhatsApp deep link (`https://wa.me/<number>?text=…`) with the details prefilled. The number lives in `src/config.ts`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site with `withastro/action` and publishes it with `actions/deploy-pages`.

One-time setup in the GitHub repository:

1. **Settings → Pages → Build and deployment → Source:** *GitHub Actions*.
2. **Settings → Pages → Custom domain:** `join.qfree.health` (the committed `public/CNAME` keeps it across deploys).
3. At your DNS provider add `CNAME join → untitledbuild.github.io`.
4. Once the certificate is issued, tick **Enforce HTTPS**.

## Figma

Design file: `eF7atqIcDzvTOqVNT7kMgZ`, node `203:1085` ("Clinic landing · 1440"). The pricing section follows the later three-tier model (Basic / Premium / Premium+) rather than the single ₹0 card in the frame.
