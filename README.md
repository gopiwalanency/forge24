# Forge 24

Website for Forge 24, a PR and brand communication agency. Built with React and Vite.

## Run locally
Needs Node.js 20.19 or newer.

```
npm install
npm run dev
```

## Build
`npm run build` writes the finished site to `dist/`. `npm run preview` serves that build locally.

## Deploy
Vercel builds and deploys it using `vercel.json`. For any other host, upload the contents of `dist/`.

## Edit
- Text, services, figures and testimonials: `src/data/content.js`
- Page sections: `src/sections/`
- Header, footer and intro animation: `src/components/`
- Styles and colours: `src/styles.css`

The figures, testimonials and footer contact details are placeholders. The contact form is not connected to an inbox yet: it shows a thank-you message but does not send anything.

## Photo credits
Card images in `src/assets/cards/` (via Openverse):
- On Air: "Music Radio Creative" on Flickr, CC BY – https://www.flickr.com/photos/74811153@N07/12476675213
- Breaking Story: "NS Newsflash" on Flickr, CC BY – https://www.flickr.com/photos/62693815@N03/6277337422
- Press Kit: "NASA Goddard Photo and Video" on Flickr, CC BY – https://www.flickr.com/photos/24662369@N07/3726613993
- Brand Launch: "kalleboo" on Flickr, CC BY – https://www.flickr.com/photos/82365211@N00/9397927811
- Trusted Voices: "ccnull.de Bilddatenbank" on Flickr, CC BY – https://www.flickr.com/photos/115225894@N07/54003425558
- Go Live: "Knelstrom" on Flickr, CC0 – https://www.flickr.com/photos/143549214@N07/36098250004
