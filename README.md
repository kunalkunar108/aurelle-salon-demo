# Salon Website Concepts — CURAKART

A static, multi-concept salon website demo containing three independent fictional salon brands.

## Stack

- Semantic HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage for future mock booking/admin interactions
- Cloudflare Pages for static hosting

No Node.js runtime, backend API, database, or authentication is required.

## Project structure

```
.
├── index.html
├── brands/
│   ├── maison-elise/
│   ├── noir-studio/
│   └── blush-bloom/
├── shared/
│   ├── css/
│   ├── js/
│   └── assets/
└── legacy-aurelle/
```

Each brand will have its own customer-facing website, mock booking journey, and admin demonstration. Shared styles and scripts may be reused, but each brand's identity, content, and sample data remain independent.

## Run locally

Open the root `index.html` in a browser, or serve the repository root with any static file server. No build step is needed.

## Demo limitations

All brands and business details are fictional. Booking and admin workflows are demonstrations only. LocalStorage data is isolated to the current browser and device; it does not synchronize between customers or administrators. Admin pages will not be protected by authentication. Do not use this demo to manage real customer data or appointments.

Replace all sample content, images, contact details, service descriptions, prices, and business information before any real-world launch.

## Current progress

- [x] Static concept selector
- [x] Three independent brand entry pages
- [x] Complete customer-facing websites
- [x] Mock booking flow and confirmation
- [x] Admin dashboards and management screens
- [ ] Responsive and functional QA (pending browser walkthrough)
- [ ] Cloudflare Pages deployment (project created; first build pending)
