# P3R pocket guide

An unofficial mobile companion guide for Persona 3 Reload: class and exam answers, social links, a fusion calculator, Tartarus notes and Elizabeth's requests. Set the in-game date and the Today page shows what matters that day.

## What's in it

Set the date in Today to match your save, and the rest of the guide follows it.

- **Today**: the class answer, who is free to meet, the moon phase, and deadlines for the next 30 days.
- **School**: every class and exam answer by month, plus ways to raise Academics, Charm and Courage.
- **Links**: how to unlock each social link and the best answer at every rank. Also a weekly schedule, teammate episodes and gifts.
- **Fusion**: recommended personas for each stage of the game, a two-persona calculator, recipes for any persona you want, and a searchable list with skills and weaknesses. DLC personas can be switched on or off.
- **Tower**: boss notes, gatekeepers by floor, Shadow weaknesses and people to rescue.
- **Quests**: all 101 of Elizabeth's requests as a checklist, with the ones you can miss in their own list.

You can also track your link ranks, mark the personas you own, and back everything up to a file. Bosses more than about a month ahead stay hidden unless you choose to show them. Episode Aigis isn't covered.

## Put it on your phone

1. Open the site in Safari (iPhone) or Chrome (Android).
2. iPhone: tap Share, then Add to Home Screen. Android: open the menu, then Install app.
3. Open it from the new icon while online. After that it works offline.

Your date, ranks, checked items and pictures stay on your device. Back up or restore them at the bottom of the Today page.

## Add character photos

The guide comes without character photos. You can add your own to 19 of the social links, and they appear on the Links and Today pages.

On iPhone, add the guide to your Home Screen first and add photos from there. Photos added in Safari don't carry over to the icon.

**One at a time**

1. Open **Links** and tap **+ Picture** on a character.
2. Choose a photo.

**Several at once**

1. Open **Links** and tap **Add all pictures**.
2. Select all the photos you want.
3. If the guide asks "Who is this?", pick the character for each photo and tap **Save**.

The guide fills in the character by itself when the file name contains their first or last name, such as `yukari.jpg` or `takeba.png`.

**Adjust, change or remove**

Tap the character to open their page. **Change picture** swaps the photo. Under **Adjust or remove picture**, tap the face to center it, use the slider to zoom, or tap **Remove picture**.

**Good to know**

- JPEG and PNG work everywhere. Large photos are shrunk to 900 pixels on the longest side.
- Photos are saved only on your device. They are never uploaded, and other visitors can't see them.
- To move them to another device, use **Back up** at the bottom of the Today page, then **Restore from file** on the other device. **Copy progress as text** leaves photos out.
- Adding image files to this repository won't make them show up in the guide. Please don't commit official game art here, because the repository is public.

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
