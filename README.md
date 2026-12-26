# sabrinawu.me

Sabrina Wu's portfolio. Built with Next.js, exported as plain files.

## Changing things

- **Projects** (text, order, media): `content/projects.js`
- **About text, email, resume and social links**: `content/site.js`
- **Carousel pictures**: `public/cards/<slug>.webp`, 1200 × 800
- **Project images and videos**: `public/work/<slug>/`. Videos are H.264 `.mp4`, each with a `.webp` still of the same name.

## Seeing it on your computer

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Publishing

Pushing to `main` publishes to GitHub Pages (`.github/workflows/deploy.yml`).
In the repository's Settings, under Pages, set Source to "GitHub Actions" first.
After adding or removing the custom domain, run "Publish site" again from the
Actions tab so the links use the right address.

## Credits

The carousel is adapted from Viscose by Yousuf Soomro (https://github.com/Yousuf-developer),
through ICE WORKS (https://github.com/MegD1/Ice-works-showcase). Code under the MIT License, see `LICENSE`.
Fonts: Satoshi (Fontshare free licence), Geist (SIL Open Font License 1.1).
The artwork and text are Sabrina Wu's and are not covered by the MIT License.
