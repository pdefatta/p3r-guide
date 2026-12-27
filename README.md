# P3R pocket guide

An unofficial mobile companion guide for Persona 3 Reload: class and exam answers, social links, a fusion calculator, Tartarus notes and Elizabeth's requests. Set the in-game date and the Today page shows what matters that day.

## Put it on your phone

1. Open the site in Safari (iPhone) or Chrome (Android).
2. iPhone: tap Share, then Add to Home Screen. Android: open the menu, then Install app.
3. Open it from the new icon while online. After that it works offline.

Your date, ranks, checked items and pictures stay on your device. Back up or restore them at the bottom of the Today page.

## Change the guide

It is plain HTML, CSS and JavaScript with no build step. After changing any file, also change `VERSION` in `sw.js`, or phones will keep showing the old copy.

- `data.js`: personas, fusion chart, skills and Shadows
- `guide.js`, `picks.js`: answers, social links, requests, bosses and recommended personas
- `fusion.js`: fusion rules
- `app.js`: the pages
- `pics.js`: pictures you add yourself
- `install.js`, `sw.js`, `manifest.webmanifest`: offline support, updates and the Home Screen icon

## Credits

Fusion data comes from [megaten-fusion-tool](https://github.com/aqiu384/megaten-fusion-tool). Other sources are listed at the bottom of the Today page.

This is a fan project. It is not affiliated with or endorsed by Atlus or Sega, who own Persona 3 Reload. The icon is original artwork.
