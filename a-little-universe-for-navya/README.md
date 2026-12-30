# A Little Universe for Navya

Created by Maanjaaoyrr.

## Run it on your computer

You need [Node.js](https://nodejs.org) version 22.12 or newer. Then, in this folder:

```bash
npm install      # once
npm run dev      # opens the site at http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site with live updates and the "Add photo" buttons |
| `npm run build` | Checks everything and creates the finished site in `dist/` |
| `npm run preview` | Shows the finished site exactly as Navya will see it |

## Add your photos

**Easiest way:** run `npm run dev`, scroll to the scrapbook and press **Add photo** on a polaroid. The picture is made smaller for fast loading and saved into the project. These buttons only exist on your computer. Navya never sees them.

**By hand:** put pictures in `src/assets/photos/`, named `photo-1.jpg`, `photo-2.jpg` and so on. JPG, PNG and WebP work. iPhone HEIC pictures need to be saved as JPG first.

Captions, dates and shapes are in `src/data/personalContent.ts`, under `scrapbook`. To have more or fewer photos, copy or delete a line in that list.

## Edit the letter and messages

Everything is in **`src/data/personalContent.ts`**. Change the words between the quotes and save.

| Part of the site | Look for |
| --- | --- |
| First screen | `opening` |
| Title and welcome note | `welcome` |
| Photo captions | `scrapbook` |
| Flowers | `garden` |
| The apology letter | `letter` |
| Open when... envelopes | `openWhen` |
| Date ideas | `dateIdeas` |
| Star messages (keep 12, they draw an N) | `stars` |
| Final message | `ending` |

Lines marked `CHECK` were drafted for you. Keep only what is true.

If you change the title, also change it in `index.html`, which sets the browser tab.

## Use your own music

Put **one** audio file (MP3 is safest) in `src/assets/music/`. It replaces the built-in piano. Nothing plays until Navya presses the music button.

## Put it online with Vercel

**From the terminal**

```bash
npx vercel          # sign in and accept the suggested settings
npx vercel --prod   # publishes the final link
```

**Or through GitHub**

1. Put this folder in a **private** GitHub repository, because it contains your photos.
2. On [vercel.com](https://vercel.com), choose **Add New > Project** and import it.
3. Vercel recognises Vite by itself (build command `npm run build`, output folder `dist`). Press **Deploy**.

**Privacy:** search engines are asked not to list the site, but anyone who has the link can open it.

## Before you send it

- [ ] No `[PHOTO]` or `[OUR MEMORY]` placeholders are left
- [ ] The letter says what you actually mean
- [ ] Every line marked `CHECK` is true
- [ ] You opened the real link on a phone

## Project structure

```
├── index.html
├── vite.config.ts               build settings and the "Add photo" helper
└── src
    ├── data/personalContent.ts  ← all the words
    ├── assets/photos/           ← your pictures
    ├── assets/music/            ← your song (optional)
    ├── sections/                one file per part of the page
    │   ├── Opening, Welcome, Scrapbook, Garden, Letter
    │   └── OpenWhen, DateIdeas, StarMessages, Ending
    ├── components/              reusable pieces
    │   ├── Sky, Moon, Clouds, Flower, Butterfly, Scene
    │   └── Envelope, Dialog, MoonMenu, MusicPlayer
    ├── lib/                     photo loading and music
    ├── types.ts
    ├── index.css                colours, fonts, animations
    ├── App.tsx
    └── main.tsx
```
