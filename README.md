# Our Christmas Tree

A shared Christmas tree for friends who live far apart. Everyone opens the same link and decorates one tree together.

**Live:** https://our-christmas-tree-abhi.netlify.app

## What you can do

- Spin a 3D tree and hang ornaments anywhere on it. Hover over one to see who hung it.
- Roll the snow on the hill into snowballs. Put one on another and the snowman finishes itself.
- See who else is on the page. Friends' changes show up in about two seconds.
- Open the gift with your name on it: a photo and a handwritten-style note.
- Tap the star to change the lights, or a bell to ring it.

## How it works

- `public/index.html` is the whole site. The tree is drawn with three.js, and the snow is a small height map on a canvas.
- `netlify/edge-functions/api.js` and `lib/tree.js` are the backend. Everything is saved in Netlify Blobs, so there is no database to set up.
- Each change is saved under a new key with a version number, so two friends saving at once never overwrite each other.
- The page asks for changes every 1.8 seconds, slows down when nobody is active, and stops when the tab is hidden.

## Wrapping gifts

Set a `HOST_KEY` environment variable in Netlify, then open the site once with `#host=YOUR_KEY` on the end of the link. That browser gets a "Wrap a gift" button. Gift notes and photos are never part of this repo.

## Run it locally

```sh
npm test              # backend tests
node test/serve.js    # http://localhost:8787, host key "test"
```

Deploy with the Netlify CLI, or connect the repo to a Netlify site.
