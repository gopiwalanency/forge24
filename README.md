# Forge 24

Website for FORGE24, a PR and strategic communications agency. Built with React and Vite, with GSAP and Lenis for the animations and smooth scrolling.

## Run locally
Needs Node.js 20.19 or newer.

```
npm install
npm run dev
```

## Build
`npm run build` writes the finished site to `dist/`. `npm run preview` serves that build locally.

## Deploy
Vercel builds and deploys it using `vercel.json`. For any other host, upload the contents of `dist/` to the domain root and serve `index.html` for every unknown path, so addresses such as `/about` work.

## Before launch
Fill in `src/config.js`:
- **Form delivery** (`form.endpoint`): until it is set, the enquiry form tells visitors that their message was not sent.
- **Email, WhatsApp and social links**: anything left empty is hidden on the site.

## Pages
`/`, `/about`, `/services`, `/services/<name>`, `/media`, `/industries`, `/insights`, `/contact` and `/privacy`. They are listed in `src/App.jsx`. The home page reuses the same sections as the pages, so one edit updates both.

## Edit
- Services and their pages: `src/data/services.js`
- Industries and sectors: `src/data/industries.js`
- Media logos: `src/data/media.js`
- Film captions, text cards and article teasers: `src/data/content.js`
- Privacy notice: `src/data/privacy.js`
- Other headings and text: `src/sections/` and `src/pages/`
- Header, menu, footer and form: `src/components/`
- Illustrations: `src/art/`

`src/styles.css` is ready-made CSS compiled from Tailwind, and Tailwind itself is not installed. A new Tailwind class has no effect unless it is already in that file, so add plain CSS there instead.

## Images
Service page photos load from Unsplash and are credited on each page. Media logos are trademarks of their owners.
