# 🎄 Our Christmas Tree

**One tree, decorated together, from wherever you are.**

A shared Christmas tree for friends who live far apart. Everyone opens the same link, types their name and starts decorating. No sign-up needed.

### [Open the tree →](https://our-christmas-tree-abhi.netlify.app)

![The tree on a snowy hill, with an ornament box on the left, gifts at its foot and a snowman beside it](docs/desktop.jpg)

## What you can do

| | |
|---|---|
| 🎁 **Open your gift** | Find the box with your name at the foot of the tree. There's a photo and a handwritten-style note inside. |
| 🔔 **Hang ornaments** | Drag one from the box onto the tree. Spin the tree to decorate all the way round. |
| ⛄ **Build a snowman** | Drag across the snow to roll a ball. Put one ball on another and the snowman finishes itself. |
| 👋 **See your friends** | See who's here, and watch what they add appear about two seconds later. |
| ⭐ **Play around** | Tap the star to change the lights. Tap a bell to ring it. Hover over anything to see who made it. |

<details>
<summary><b>On a phone</b></summary>
<br>
<img src="docs/phone.jpg" width="280" alt="The tree on a phone, with the ornament tray along the bottom">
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

## Make your own

1. Fork this repo and create a Netlify site from it.
2. In Netlify, add an environment variable called `HOST_KEY` with a long random value. Keep it private.
3. Deploy, then open your site once with `#host=YOUR_HOST_KEY` at the end of the address. That browser now shows a **Wrap a gift** button.
4. Wrap a gift for each friend and send them the normal link.

A gift opens for anyone who joins with the name on the box, so add a secret word to anything personal. Notes and photos are stored in Netlify, never in this repo.

## Run it on your computer

You need Node.js 22 or newer.

```sh
git clone https://github.com/abhiramiramadas/our-christmas-tree.git
cd our-christmas-tree
node test/serve.js
```

Open http://localhost:8787, or http://localhost:8787/#host=test to wrap gifts. Anything you add is cleared when you stop it. Run the backend tests with `npm test`.

## What's where

```
public/index.html              the page: tree, snow, gifts
lib/tree.js                    backend logic
netlify/edge-functions/api.js  connects the backend to Netlify
test/                          tests and the local server
```

Made by [Abhirami Ramadas](https://github.com/abhiramiramadas), Christmas 2026.
