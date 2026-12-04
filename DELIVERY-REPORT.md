# MCW Mobile Car Wash — Delivery Report

Delivered 4 December 2026.

## Repository and deployment

- Repository: https://github.com/andrewmadume/mcw-mobile-car-wash/
- Live website: https://andrewmadume.github.io/mcw-mobile-car-wash/
- Hosting: GitHub Pages, the approved alternative in the brief.
- Status: successfully deployed over HTTPS and opened in a browser.
- Application commit: fd1e80a70402670beba09a25d2d518dbcb159e3a.
- Successful workflow: https://github.com/andrewmadume/mcw-mobile-car-wash/actions/runs/47288332015
- Automatic deployment: pushes to main run installation, tests, production build and Pages deployment. No manual hosting credentials are embedded.
- The original repository was empty. The connected GitHub account provided write access; publication used the authenticated GitHub connector because command-line Git had no saved credentials.

## Build check

Strict TypeScript check and Vite production build passed locally and in GitHub Actions. The compiled application is approximately 270 kB JavaScript (84 kB gzip) and 24 kB CSS (6.4 kB gzip), plus locally served photography and fonts. Eleven route metadata files, a sitemap, robots file and custom 404 were generated. Build command: npm run build. Output: dist.

## Automated logic checks

Four tests passed, zero failures. They cover WhatsApp number validation and URL encoding; missing/invalid contact data and consent; invalid vehicle counts and past dates; and enquiry content that does not claim an appointment is confirmed. No fake message was sent to a business number.

## Browser and responsive checks

All eleven pages opened in the production preview and on the public website. Desktop checks found no horizontal overflow and no failed image loads on those pages. Desktop, tablet (768 × 1024) and mobile (390 × 844) layouts were visually reviewed. The homepage and seven principal enquiry/content routes were also checked for mobile overflow, with no failures.

Verified interactions include mobile navigation, required-field errors, customer enquiry preparation, fleet enquiry preparation, gallery category filtering, image lightbox open/close, FAQ expansion and keyboard adjustment of the comparison slider. The live fleet form displayed the completed draft and explicitly stated it had not been sent. The floating WhatsApp action correctly leads to the enquiry form while the number is unconfigured.

The download button is implemented and displayed with the generated draft. Automated capture of the browser download event stalled, so saving the resulting file to the device was not independently verified. Actual WhatsApp handoff, email delivery, receiving-backend processing and endpoint failure paths cannot be tested until verified destinations are configured.

## Live HTTP and SEO checks

All eleven routes returned HTTP 200 with unique titles and canonical metadata. Checked photographs, 192/512 PNG icons, SVG favicon, manifest, robots.txt and sitemap.xml returned 200. An unknown route returned HTTP 404; the custom missing-page interface was also tested locally. Open Graph metadata and LocalBusiness JSON-LD use only supplied business identity and the actual live URL. No location, ratings, reviews, contacts or tracking IDs were invented.

## Completed features

- Home, about, services, packages/pricing, gallery, service areas, book-a-wash, corporate/fleet, contact, privacy and terms pages, plus custom 404.
- Midnight/carbon automotive design, electric-blue accents, Montserrat/Inter typography, mobile layouts, premium vehicle imagery and a bespoke MCW lettermark.
- Dark, light and transparent SVG logo assets, favicon, browser/PWA icons and application manifest.
- Sticky navigation, mobile menu, conversion links, WhatsApp-ready central configuration, back-to-top, reduced-motion-aware animation and keyboard focus treatment.
- Customer, fleet and contact forms with validation, clear errors, consent, honeypot, preparation state, downloadable draft and optional HTTPS/email/WhatsApp delivery hooks.
- Filterable responsive masonry gallery and accessible lightbox. Stock imagery and simulated comparison are explicitly labelled; testimonials stay unpublished.
- Central business, service, package, vehicle-category, pricing and gallery configuration.
- HTTPS hosting and automatic main-branch deployment. Cloudflare-compatible deployment instructions and headers/fallback files are also included.

## Remaining business configuration

1. Supply the verified telephone, international WhatsApp number, email, hours, service coverage and any applicable address/social links in src/config/site.ts.
2. Confirm offered services, package inclusions, eligible vehicle categories, currency, prices and durations before publishing them as available. Current unconfirmed records are labelled enquiry topics or proposed options.
3. Supply approved MCW work photographs and authorised testimonials. Current photos are illustrative Unsplash content; the comparison is simulated, not a verified result.
4. Configure a trusted HTTPS enquiry provider or a verified WhatsApp/email destination to receive requests. Until then forms prepare drafts only. No online receiving system is claimed to be active.
5. Before backend delivery, configure server-side validation, rate limiting, spam protection and secure delivery, and confirm privacy contact, retention and processor arrangements. No backend secret belongs in client code.
6. If desired, add a custom domain, Search Console verification and an approved analytics integration after the relevant details are supplied. Offline caching is not implemented or claimed.

See README.md for operation, business configuration, licensing and Cloudflare migration instructions.

