# American ATV Adventures

Public site for American ATV Adventures in Fairburn, Georgia: guided ATV tours, the shop’s trail videos, and a booking request.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. `npm run build` typechecks and writes `dist/`, including `404.html` for GitHub Pages.

## GitHub Pages

Pushes to `main` run `.github/workflows/deploy.yml` and publish `dist/`. In the repo settings, Pages must use GitHub Actions as the source.

The build uses relative asset paths, so the same `dist/` works at `https://commandcenter478-hub.github.io/american-atv-adventures/` and later at the custom domain root. Page links use the hash form, such as `/american-atv-adventures/#/tours`, so a refresh loads `index.html` with a normal 200 response. `404.html` is a copy of `index.html`, and `.nojekyll` is included, so an unknown path still opens the site instead of GitHub’s default missing-page screen.

When DNS for `Americanatvadventures.com` points at GitHub Pages, add that domain in the repo’s Pages settings. Do not add a `CNAME` file before that, or the `github.io` preview stops being the live address.

## What’s in here

- Pages follow the live shop: home, tours, safety, about, FAQs, location, and contact, plus a trail-video gallery.
- Photos, the badge logo, and all eight MP4s are in `public/media/` and are served by the site.
- Clips are from TikTok [@american_atv_adventures](https://www.tiktok.com/@american_atv_adventures). View counts on the cards are the totals captured in December 2026, not a live counter.
- The contact form does not take payment and does not store a submission. It shows a confirmation, then the guest calls (404) 610-2719 or emails the request.

## Hours

The contact and booking pages on the current shop list Monday, Tuesday, and Thursday 11:00 AM–4:00 PM, Friday 4:00–6:00 PM, Saturday and Sunday 1:00–6:00 PM, and Wednesday closed. The homepage lists a longer day. This site uses the contact and booking schedule everywhere and says to call to confirm.
