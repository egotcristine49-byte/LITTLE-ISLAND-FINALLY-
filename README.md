# 🏝️ Little Island

A tiny, calm pixel-art island you can wander around. No goals, no timers —
just sand, palms, crabs, gulls and a handful of quiet locals.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Play

Open the live page (after enabling GitHub Pages, see below), or run it locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

You can also just double-click `index.html`.

## Controls

| Action | Desktop | Mobile |
| --- | --- | --- |
| Move | `W A S D` or arrow keys | on-screen joystick |
| Interact | `E` | **E** button |
| Pause / save | **menu** button | **menu** button |

Interact with shells, stones, palms, crabs, gulls and the villagers.
Pick up a stone and press interact facing the sea to skip it.

## Profiles & saving

Press **Create** to make a profile (name + password), then **Start**.
Progress (position, shells, moved stones) is saved automatically to your
browser's `localStorage`. Use **Continue** to load a profile later.
Saves live only on that device and browser.

## Project layout

```
index.html        page shell
css/style.css     UI styling
js/game.js        world generation, rendering, input, audio, saving
assets/title.jpg  title-screen background
assets/npcs/*.png villager sprites
favicon.svg       tab icon
.github/workflows/pages.yml   GitHub Pages deploy
```

## Publish with GitHub Pages

1. Push this repo to GitHub (default branch `main`).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included workflow deploys the site on every push to `main`.

Alternatively choose **Deploy from a branch → main / (root)**; the
`.nojekyll` file is already included.

## Customising

- **Villagers:** edit the `SPR` list at the top of the NPC section in
  `js/game.js` (name, dialogue lines, sprite path) and drop a PNG in
  `assets/npcs/`.
- **World size / seed:** `WW`, `WH` and `mul(21)` near the top of `js/game.js`.

## License

MIT, see [LICENSE](LICENSE).
