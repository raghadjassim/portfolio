# raghadjassim.com — Portfolio

A static, dependency-free portfolio (plain HTML/CSS/JS — no build step, no framework)
for Raghad Jassim, Software Engineer. Built for a fast deploy to Cloudflare Pages on
the `raghadjassim.com` domain.

## Structure

```
/
├── index.html                  # Home page (hero, projects, about, experience, skills, research, contact)
├── 404.html                    # Custom not-found page
├── projects/
│   ├── inventiq.html           # Case study
│   ├── flowbase.html           # Case study
│   ├── django-forge.html       # Case study
│   └── bilstm-air-quality.html # Case study
├── css/
│   ├── tokens.css              # Design tokens (colors, type, spacing)
│   └── styles.css              # All layout & component styles
├── js/
│   └── main.js                 # Nav toggle, case-study scroll-spy, contact form
└── assets/
    ├── favicon.svg
    └── projects/<project>/*.png  # Real screenshots per project
```

## 1. Install dependencies

None. This is plain HTML/CSS/JS — there's nothing to `npm install`.

## 2. Run locally

Any static file server works. From the project root:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

or, with Node installed:

```bash
npx serve .
```

## 3. Build for production

No build step needed — the files in this folder **are** the production build.
If you later migrate to a framework (Next.js, Astro, etc.), this same content/structure
maps directly onto pages/routes.

## 4. Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository (e.g. `raghadjassim/portfolio`).
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (project root)
5. Click **Save and Deploy**. Cloudflare will give you a `*.pages.dev` URL immediately.

## 5. Connect the custom domain (raghadjassim.com)

Since the domain is already on Cloudflare:

1. In the Pages project, go to **Custom domains → Set up a custom domain**.
2. Enter `raghadjassim.com` (and optionally `www.raghadjassim.com`).
3. Cloudflare will auto-create the correct DNS records (CNAME to your `*.pages.dev`)
   since the domain is already on your account — no manual DNS editing needed.
4. Wait for the SSL certificate to provision (usually a few minutes). Cloudflare
   handles HTTPS automatically.

## 6. Environment variables

None required. The contact form currently uses a `mailto:` fallback (no backend).

**To wire up a real contact form backend later** (optional), you have two easy options
that don't require a server:
- [Formspree](https://formspree.io) — point the form's `action` at your Formspree
  endpoint and remove the JS `preventDefault()` in `js/main.js`.
- [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/) —
  add a `/functions/contact.js` file to handle submissions server-side, since you're
  already on Cloudflare.

## 7. Updating project links / content later

- **Add or edit a project card:** edit the `<article class="project-card">` blocks in
  `index.html` under `#projects`.
- **Add or edit a case study:** duplicate one of the files in `/projects/` and update
  its content — the shared `css/styles.css` styles it automatically.
- **Swap a screenshot:** replace the file in `assets/projects/<project>/` — filenames
  are referenced directly in the HTML, so keep the same filename or update the `src`.
- **Update live/GitHub URLs:** each project card and case study has its Live Demo /
  GitHub links as plain `<a href="...">` tags near the top — search-and-replace works fine.

## Outstanding TODOs

- Add a real Open Graph image at `assets/og/cover.png` (1200×630) if you want link
  previews on social/chat apps to show a custom image instead of the default.
- LinkedIn is already wired to your real profile and shown as an icon (not the raw URL)
  in the hero, contact section, and footer, per your request.
