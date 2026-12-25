# 🎄 Our Christmas Tree

**One tree, decorated together, from wherever you are.**

A shared Christmas tree for friends who live far apart. Everyone opens the same link, types their name and starts decorating. No sign-up needed.

### [Try the demo →](https://our-christmas-tree-abhi.netlify.app/?demo)

The demo has sample friends and gifts. Nothing you do there is saved.

![The tree on a snowy hill, with an ornament box on the left, gifts at its foot and a snowman beside it](docs/desktop.jpg)

## What you can do

| | |
|---|---|
| 🎁 **Leave a gift** | Wrap a box, a letter or a candy for a friend, with a note, a photo and a secret word. Choose when it can be opened, or make them play Reindeer Run first. |
| 🔔 **Hang ornaments** | Drag one from the box onto the tree. Spin the tree to decorate all the way round. |
| 🎄 **Dress the tree** | Pick a topper, a colour and a tree skirt. Everyone sees the same tree. |
| 📸 **Visit the photo booth** | Take three photos with live filters and silly hats, then save the strip or hang it on the tree. |
| 🍪 **Visit the bakery** | Ice a gingerbread cookie and hang that up too. |
| ⛄ **Build a snowman** | Drag across the snow to roll a ball. Put one ball on another and the snowman finishes itself. |
| 🎆 **See in the New Year** | A countdown runs to midnight on the 31st, then fireworks go off over the tree. |
| 👋 **See your friends** | See who's here, and watch what they add appear about two seconds later. |

<details>
<summary><b>On a phone</b></summary>
<br>
<img src="docs/phone.jpg" width="280" alt="The tree on a phone, with the ornament tray along the bottom">

It works in the browser on iPhone and Android, with nothing to install.
</details>

## Built with

- **[three.js](https://threejs.org)** for the 3D tree, ornaments and lights
- **Canvas** for the falling snow and the snow you can push around
- **Netlify Edge Functions** for the backend
- **Netlify Blobs** for storage, so there's no database to set up

There's no framework and no build step. The whole page is one HTML file.

## How the live sync works

1. Hanging, moving or removing something saves it under a new key with a version number.
2. The newest version of each item wins, so two friends adding things at once never erase each other's work.
3. Every open page asks for changes about every 2 seconds. It slows down when nobody is active and stops when the tab is hidden.

## Who can see what

- **Gifts** are only sent to someone who joins with the name on the box, after the opening date, and with the secret word if there is one. Each new gift starts with a secret word filled in. Without one, anyone who types that name can open it.
- The person who wrapped a gift can read and edit it, but only from the browser they wrapped it in. The host can remove any gift, but the site won't show them what's inside. Whoever runs the Netlify account can reach the stored data.
- **Everything else**, including photo strips and cookies hung on the tree, is visible to anyone with the link.

## Make your own

1. Fork this repo and create a Netlify site from it.
2. Deploy it and send your friends the link. Anyone can wrap a gift.
3. Optional: add an environment variable called `HOST_KEY` in Netlify with a long random value, then redeploy. Opening the site once with `#host=YOUR_HOST_KEY` at the end of the address lets that browser remove any gift.

Notes and photos are stored in Netlify, never in this repo.

## Run it on your computer

You need Node.js 22 or newer.

```sh
git clone https://github.com/abhiramiramadas/our-christmas-tree.git
cd our-christmas-tree
node test/serve.js
```

Open http://localhost:8787, or http://localhost:8787/#host=test to try it as the host. Anything you add is cleared when you stop it. Run the backend tests with `npm test`.

## What's where

```
public/index.html              the page: tree, snow, gifts
lib/tree.js                    backend logic
netlify/edge-functions/api.js  connects the backend to Netlify
test/                          tests and the local server
```

Inspired by all the cosy little Christmas websites people shared in December 2026.

Made by [Abhirami Ramadas](https://github.com/abhiramiramadas), Christmas 2026.

## Architecture & New Features

- **Modular Frontend**:
  - `public/index.html` — HTML shell and modals
  - `public/styles/main.css` — Stylesheets
  - `public/js/state.js` — Room/token state and `/api/*` client
  - `public/js/effects.js` — Synced sparkle/snow bursts and PNG snapshot export
  - `public/js/features.js` — Custom 4-digit rooms, ornament notes/reactions/reveals, undo, and snapshot UI
  - `public/js/app.js` — 3D tree, ornaments, gifts, and live sync
- **Custom 4-Digit Rooms & Access Modes**:
  - Global tree (`global`, default) or private 4-digit rooms (`?room=1234&token=...`).
  - Separate **decorate** (`editToken`) and **view-only** (`viewToken`) links enforced server-side in `lib/tree.js` / `netlify/edge-functions/api.js`.
- **Ornament Notes, Reactions & Scheduled Reveals**:
  - Attach short notes, "from" tags, emoji reactions, and optional `unlockAt` timestamps; locked notes are redacted server-side until unlocked.
- **Snapshots, OG Cards, Undo & Rate Limiting**:
  - `GET /api/og?room=...` serves dynamic SVG Open Graph preview cards.
  - `POST /api/undo` reverts recent ornament changes from the rolling 20-entry room history.
  - Sliding-window IP rate limiting is enforced in `lib/tree.js` / `netlify/edge-functions/api.js`.
