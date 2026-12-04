# MCW Mobile Car Wash

Premium responsive React + TypeScript + Vite website. The original repository was empty (main, no assets, dependencies or deployment files). No company-specific contact data, coverage, pricing, history or reviews was supplied.

## Run

Requires Node.js 24. Run `npm ci`, `npm run dev`, `npm test`, and `npm run build`. Production output is `dist/`. `npm run preview` serves the production build.

## Hosting

GitHub Pages deploys automatically from main using `.github/workflows/deploy.yml`. Pages source must be **GitHub Actions** (verified during setup). Build command: `npm run build`. Output: `dist`. GitHub Actions sets `VITE_BASE_PATH=/mcw-mobile-car-wash/` and `VITE_SITE_URL=https://andrewmadume.github.io`.

The SEO build produces route directories for all eleven pages, so direct navigation works on GitHub Pages. `404.html` renders the custom missing-page UI. HTTPS is supplied by Pages. The repository is public.

Cloudflare Pages is also supported: connect this repository, use `npm run build`, output `dist`, Node 24, `VITE_BASE_PATH=/`, and `VITE_SITE_URL=https://your-verified-domain`. `_redirects` supplies SPA fallback. `_headers` supplies security headers on Cloudflare only; GitHub Pages does not apply that file. If adding an external enquiry provider, update its exact origin in the CSP `connect-src` directive.

## Business configuration before accepting enquiries

- `src/config/site.ts`: verified phone, WhatsApp international number, email, operating hours, address (if applicable), coverage, social links and privacy contact. Empty fields never generate invented contact links or map pins.
- `src/config/services.ts`: confirm offered services and scope before setting `confirmed: true`. Unconfirmed records are enquiry topics, with availability explicitly unconfirmed.
- `src/config/packages.ts`: approved names, inclusions, eligible vehicles, durations, prices and currency. Proposed options have no invented prices or inclusions.
- `src/config/gallery.ts`: replace illustrative Unsplash photographs with approved MCW work, update alt text and source credit. The comparison is a simulated finish on one stock image, explicitly labelled. Supply real paired images before presenting it as a genuine result.
- `site.testimonials`: empty and unpublished until authorised feedback is supplied.

### Enquiry delivery

No WhatsApp number or receiving backend was supplied. Forms therefore validate and prepare a downloadable text draft, explicitly marked **not sent**. They never show a false received or confirmed booking message. A configured verified WhatsApp number enables URL-encoded dynamic messages. A configured email enables a mail draft.

For online delivery, set `site.enquiryEndpoint` to a trusted HTTPS endpoint with CORS support. It must perform server-side validation, length limits, rate limiting, honeypot checking, origin checks, sanitisation, and secure email/durable delivery. Configure credentials only as host environment secrets. The client expects a 2xx response only after successful acceptance, times out after 15 seconds, and preserves a downloadable draft on failure. Client-side validation and honeypot are usability measures, not backend spam protection. Confirm retention, processors, privacy contact and policy text before enabling delivery. No API secret is embedded in this site.

### Search and social

Build with a verified `VITE_SITE_URL` origin and correct base path to generate canonical URLs, sitemap, Open Graph image URLs and LocalBusiness schema. Schema uses only the supplied business name, description and configured live URL. There are no invented ratings, address or telephone. Unique route metadata is generated at build time. Add Google Search Console verification only after domain ownership is confirmed. Analytics is deliberately not activated; integrate an approved provider with any applicable consent handling rather than supplying a fake tracking ID.

## Features

Home, about, services, packages, gallery, areas, booking, fleet, contact, privacy, terms and custom 404. Sticky responsive navigation, mobile menu, WhatsApp fallback, validation and clear field errors, consent, draft download, gallery filters/lightbox (Escape and arrow keys), accessible comparison slider, FAQs, reduced-motion support, back-to-top, local fonts, SVG branding, favicon, PWA-ready manifest and 192/512 PNG icons. The manifest is install-ready groundwork; offline caching is not claimed.

## Image and font credits

Illustrative photographs are hosted locally and sourced from Unsplash under the [Unsplash License](https://unsplash.com/license). They do not depict MCW completed jobs. Exact image source URLs are listed in `src/config/gallery.ts`; hero uses `photo-1503376780353-7e6692767b70`. Interior photo: [Unsplash](https://unsplash.com/photos/the-interior-of-a-car-zjPyfetYcOQ). Fonts are Inter and Montserrat, distributed under their SIL Open Font Licenses in `public/assets/*-LICENSE.txt`.

## Verification

`npm test` covers WhatsApp destination validation and encoding, missing/invalid contact fields, required consent, invalid vehicle counts, past dates and non-confirming enquiry text. Production build performs strict TypeScript checking. Browser checks cover pages, mobile/tablet/desktop layouts, menu, form errors and draft preparation, gallery filters/lightbox, FAQ and comparison interactions. See `DELIVERY-REPORT.md` for actual deployment and final checks.
