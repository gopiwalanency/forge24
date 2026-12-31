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
Vercel builds and deploys it using `vercel.json`. The enquiry form needs Vercel, which runs the `api/` folder. For any other host, upload the contents of `dist/` to the domain root and serve `index.html` for every unknown path, so addresses such as `/about` work.

## Before launch
**Email, address, WhatsApp and social links** go in `src/config.js`. Anything left empty is hidden on the site.

**Enquiry emails** are sent by `functions/sendEmail.js` through Gmail. In Vercel, open the project's Settings > Environment Variables, add these, then redeploy:

| Name | Value |
|---|---|
| `EMAIL_USER` | The Gmail address that sends the emails |
| `EMAIL_APP_PASSWORD` | An app password for that account, from https://myaccount.google.com/apppasswords (needs 2-Step Verification) |
| `EMAIL_TO` | Who receives enquiries. Optional: `EMAIL_USER` is used if it is empty |

Never put these values in the code. Until they are set, the form tells visitors that their message was not sent. To send real emails from your computer, copy `.env.example` to `.env.local` and fill it in.

## Pages
`/`, `/about`, `/services`, `/services/<name>`, `/media`, `/industries`, `/insights`, `/contact` and `/privacy`. They are listed in `src/App.jsx`. The home page reuses the same sections as the pages, so one edit updates both.

## Edit
- Services and their pages: `src/data/services.js`
- Industries and sectors: `src/data/industries.js`
- Media logos: `src/data/media.js`
- Film captions, text cards, photo credits and article teasers: `src/data/content.js`
- Privacy notice: `src/data/privacy.js`
- Other headings and text: `src/sections/` and `src/pages/`
- Header, menu, footer and form: `src/components/`
- Home opening scene: `src/lib/homeScene.js` and `src/lib/sparks.js`. Photo rail, sector wall and red band: `src/lib/sectionScenes.js`
- Photos and sector artwork: `src/assets/`
- Enquiry email: `functions/sendEmail.js`, called by `api/send-enquiry.js`

`src/styles.css` is ready-made CSS compiled from Tailwind, and Tailwind itself is not installed. A new Tailwind class has no effect unless it is already in that file, so add plain CSS there instead.

## Images
Photos are stored in `src/assets/`. The Unsplash photographers are credited in the footer, and the other pictures were made with AI. Media logos are trademarks of their owners.
