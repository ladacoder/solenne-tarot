# Solenne Tarot — Interactive Tarot & SVG Showcase (Demo)

A free, non-commercial front-end project with **14 original inline-SVG Major Arcana illustrations**, a 3D-flip single-card draw, an interactive three-card reflection spread, and a searchable/filterable card meanings library.

- **Brand:** *Solenne Tarot* is a **fictional brand** created solely to demonstrate design and code.
- **Author on GitHub:** [@ladacoder](https://github.com/ladacoder)
- **Target GitHub Pages URL:** <https://ladacoder.github.io/solenne-tarot/>
- **Stack:** Plain HTML, CSS, and vanilla JavaScript. No build step, no frameworks, no image files, no backend.

---

## Why this version was adapted for GitHub's Terms

GitHub's policies **do not ban tarot or spiritual topics**, but they do restrict **commercial use of GitHub Pages** and **deceptive promotion**. This repository was specifically edited to comply with those rules:

| Policy (official source) | What it says | How this repo complies |
| --- | --- | --- |
| **Terms for Additional Products & Features → Pages** (effective Aug 27, 2026) | *"GitHub Pages is not intended for or allowed to be used as a free web hosting service to run your online business, e-commerce site, or any other website that is primarily directed at either facilitating commercial transactions or providing commercial software as a service (SaaS)."* It is intended *"primarily as a showcase for personal and organizational projects."* | Removed pricing cards, paid booking flow, checkout, calendar invites with prices, and `ProfessionalService` offers/priceRange JSON-LD. Repositioned as a free tarot learning & SVG art project showcase. |
| **Pages — Educational Exercises** | Learning/demo sites on Pages must **not collect any user data** and must include a **prominent disclaimer** that the project was created for educational purposes and is not associated with an original. | Zero personal-data inputs anywhere (no name/email/message forms, no newsletter, no endpoints, no `fetch` POSTs, no cookies/storage). Persistent gold disclaimer banner at the very top + repeated footer disclaimer. |
| **Acceptable Use Policies (AUP) §3 — Authenticity** | Bars impersonation and *"fraudulently misrepresenting your identity or site's purpose."* | Clearly labels Solenne Tarot as fictional, removes the invented practitioner bio/experience claims and fake business domain/email/social links, and links only to real `@ladacoder` GitHub URLs. |
| **AUP §10 — Advertising & FTC Endorsement Guidelines** | Bars misrepresentation/deception in promotion; requires compliance with the U.S. FTC Guidelines on Endorsements and Testimonials; says promotional marketing should not be the primary focus of a GitHub account/Pages. | Removed all fictional reviews, *"Verified client"* badges, *"4.9 from 180+ reviews"* ratings, and fake live-opening scarcity. Added educational/interactive content instead of sales CTAs. |

Links to the official texts:
- Pages terms: <https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages>
- Acceptable Use Policies: <https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies>

---

## Publishing free on your GitHub (`ladacoder`)

Two easy options. Either publishes this as a **public** repository (required for GitHub Pages on GitHub Free) and enables Pages.

### Option 1 — GitHub website (no terminal tools required)

1. Open <https://github.com/new> while signed in as **`ladacoder`**.
2. Repository name: **`solenne-tarot`** (exact name keeps the canonical URL and README links correct).
   - Set visibility to **Public**.
   - Do **not** add a README/license on GitHub (this repo already has them).
   - Click **Create repository**.
3. Upload files:
   - On the new repo page click **uploading an existing file** (or go to *Add file → Upload files*).
   - Drag and drop `index.html`, `styles.css`, `app.js`, `tarot-cards.js`, `README.md`, and `LICENSE` from this folder, then click **Commit changes**.
   - For `.nojekyll`: click *Add file → Create new file*, type `.nojekyll` as the filename, leave the body empty, and click **Commit changes**. (`.nojekyll` just disables Jekyll processing — plain HTML works without it too, but it's good hygiene.)
4. Enable GitHub Pages:
   - In the repository, open **Settings → Pages** (under *Code and automation*).
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Under **Branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
5. Wait 1–3 minutes. Your site goes live at **<https://ladacoder.github.io/solenne-tarot/>**.

### Option 2 — Git + GitHub CLI (`gh`)

```bash
# 1. Authenticate in your browser (never paste a password or token into chat)
gh auth login -h github.com -p https -w

# 2. From this project folder:
cd /home/simca/Projects/solenne-tarot
gh repo create ladacoder/solenne-tarot --public --source=. --remote=origin --push

# 3. Enable GitHub Pages from the main branch, root folder:
gh api -X POST /repos/ladacoder/solenne-tarot/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

Then visit **Settings → Pages** in the repo to confirm deployment, or check <https://ladacoder.github.io/solenne-tarot/> after a minute.

### Prefer the root user site (`https://ladacoder.github.io/`)?

If you name the repository `ladacoder.github.io` instead, Pages serves it at the root URL. Before publishing, update these two lines in `index.html` (and the README URL above):

- `<link rel="canonical" href="https://ladacoder.github.io/" />`
- `<meta property="og:url" content="https://ladacoder.github.io/" />`

Note: GitHub allows **one user site per account**. Asset paths in this project are relative, so both root hosting and `/<repo>/` subpath hosting work without changes.

---

## Want to run a *real* paid tarot business instead?

Do **not** put a paid booking/pricing site on GitHub Pages — upgrading to a paid GitHub plan does **not** remove the Pages commercial-use ban.

Keep your code on your GitHub profile (`ladacoder`) and connect the repository to a static host that **allows commercial websites** on its free tier:

- **Cloudflare Pages (Free)** — free `*.pages.dev` subdomain or your own domain, SSL included, static asset requests free, allows commercial sites. Use external checkout links (e.g. Stripe Payment Links, Cal.com, Calendly) rather than collecting card numbers on your page.
- **Netlify (Free)** — explicitly allows commercial projects, free `*.netlify.app` subdomain, SSL and custom domains. New free accounts have a monthly credit cap; sites pause if credits run out.

A full commercial booking version of this design (with the 3-step scheduling widget, price calculator, `.ics` download, service filters, and newsletter/contact modals) was saved **locally on this computer** at:

```
/home/simca/Projects/solenne-tarot-business/
```

It is deliberately **not** inside this repository. See `BACKUP-README.md` in that folder for compliant hosting steps and the honesty checklist (real business identity, real email/domain, and **only genuine client reviews** — never sample reviews presented as real — per FTC rules).

---

## Local preview

- Open `index.html` directly in a browser, or run:
  ```bash
  ./start-preview.sh
  ```
  then visit <http://localhost:8080>.

## Files & customization

| File | Purpose |
| --- | --- |
| `index.html` | Page sections, SEO meta, `WebApplication` JSON-LD (free educational app — no prices or ratings), prominent demo disclaimers, accessible markup |
| `styles.css` | Design tokens (`:root` colors/fonts), layout, card-flip styles, library/spread/modal styles, responsive rules down to 360px, reduced-motion support |
| `tarot-cards.js` | 14 bespoke SVG Major Arcana cards + card back (`window.TarotArt`) + original upright/reversed meanings, journal prompts, and next steps (`window.TAROT_DECK`) |
| `app.js` | Library rendering/filter/search, card detail modal with upright/reversed toggle, 1-card draw, prompt selector, 3-card spread, FAQ accordion, info modals — 100% client-side |
| `.nojekyll` | Tells GitHub Pages to serve files directly without Jekyll |

To change the project/repo links or colors:
- Search `index.html` for `ladacoder/solenne-tarot` to point to a different repo name or owner.
- Edit CSS custom properties under `:root` at the top of `styles.css` for colors and fonts.

## Disclaimer

Intended for ages 18 and over. Tarot content on this demo is for self-reflection and entertainment only and is not a substitute for professional medical, psychological, legal, or financial advice. Code and original SVG illustrations are released under the [MIT License](LICENSE).
