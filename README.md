# library

A library of assets. It holds icons; buttons, cards and others will get their own folders beside `icons/`.

There are 509 icons, drawn in one hand. Each has 24 styles, and every one is an animated SVG:

- 4 weights: `thin`, `line`, `bold`, `solid`
- 2 corners: `rounded`, `sharp`
- 3 tones: `normal`, `duo` (with a soft second part), `tri` (three strengths)

## Look at them

Double click `icons/index.html`. It opens in the browser and needs no server.

- The gallery shows every icon, grouped by category. The list on the left filters it: all, general, brand, my logos, or one category. On a narrow window the list is the `Show` menu.
- Search by name or keyword. `/` jumps to the search field and `Escape` clears it.
- `Weight`, `Corners` and `Tone` change the style of the whole gallery.
- Point at a tile to play it. The arrow keys move between tiles.
- The panel on the right shows the chosen icon: all 24 styles, `Colour` and `Accent` (for duo and tri), size, speed, `Copy SVG` and `Copy animated SVG`. An animated copy plays on hover, once or in a loop. On a narrow window the panel opens from the bottom.
- `Table` shows one icon per row with all 24 styles side by side. Click a cell to open the panel.
- `Animation` switches the animation, and the sun or moon button switches the theme.
- Brand icons carry a `Brand` mark: every category ending in "logos", except My project logos. They are redrawn in this library's style, and each name and mark belongs to its owner.

## Files

`icons/<name>/` has 25 files:

- 24 files named `<name>-<weight>-<corners>-<tone>.svg`
- `<name>.svg`, which is the same as `<name>-line-rounded-normal.svg`

## Use an icon

Copy the file, or paste its code into your page.

**Colour.** The files draw with `currentColor`. Paste the code into your HTML and set the CSS `color` property on the icon or on anything around it. Inside `<img>` the page's CSS cannot reach the icon, so it is black. For a second colour, or a fixed one, pick `Colour` and `Accent` on the page and copy from it: those colours are written into the copy. In duo the accent paints the soft part at full strength. In tri it paints the second part at full strength, and the third part and the soft body as lighter shades.

**Animation.** A file plays in a loop and rests on the still picture for 1.5 seconds between plays. To turn it off, change `data-animate="on"` to `data-animate="off"` on the root `<svg>`. For an icon inside your page, `svg.setAttribute('data-animate', 'off')` does the same.

**Reduced motion.** When the system asks for reduced motion, the icon stays still.

**Shape changes.** Parts that change shape use the CSS `d: path()` property. In a browser that does not support it, those shapes stay still.

**Pasting more than once.** Each copy from the page adds a random ending to the names inside it, so two copies stay apart. The files do not. Some solid icons have a mask inside, and two pasted copies of the same file in one page share it.

## What is where

```
icons/index.html   the page (built)
icons/<name>/      25 SVG files per icon (built)
source/            drawings
tools/             build and check: engine.js, page.html, build.py, render.py, check.py, compare.py
icon-list.txt      the list: name | category | sources | animation
```

`tools/compare.py` runs in the `render` workflow and puts each logo with an `S:` source beside its original from svgl.app, with a score; with the `originals` input it draws the originals and their geometry.

## Add or change an icon

No local build is needed.

1. Write the drawing in a file in `source/`. For a new icon, also add its line to `icon-list.txt`.
2. Push your branch.
3. Run the `render` workflow with the icon names, or `all`:

   ```
   gh workflow run render.yml --ref <branch> -f icons="camera lock"
   ```

4. When the run ends, download its artifact in the repo root. It is kept for one day.

   ```
   gh run download <run id> -n icons
   ```

5. Look at the pictures in `review/`. Do not commit them.
6. The artifact has the built folders and page under `icons/`. Commit them with the source.

The workflow builds the page and the SVG files, runs the page's self-test, takes the review pictures and checks the folders.

### Drawing format

An icon is one `icon({ name, does, src, keys, act, parts, moves })` call. New files in `source/` are picked up.

- `name`: lower case and hyphens.
- `does`: one sentence on the animation.
- `src`: `own`, or `Lucide <name>`.
- `keys`: 6 to 12 search words, separated by commas.
- `act`: length of the animation in ms (default 500).
- `parts`: groups `{ move, pivot, parts }`, or leaves with these fields:
  - `line` (thin, line, bold), `body` (soft fill in duo and tri), `solid`, `fill`, `cuts`, `width`
  - `tone`: 1 (default) is the part that goes soft in solid duo. In tri, 1, 2 and 3 step from strong to soft. 3 sits under 1 and 2 in line styles and over them in solid. `solidTone` replaces it in solid.
  - `tones`: any of `'normal'`, `'duotone'`, `'tritone'`
  - `style`: `'line'` or `'solid'`
  - `extra`: shows only in the animation
  - `halo`: with an accent, leave this soft body out
  - `lit`: with an accent, paint this part in it in line styles
- Geometry is a path string or `(sharp, bold) => string`. Helpers: `P`, `C`, `box`, `L`.
- `moves`: `[[ms, state, ease], ...]` from 0 to `act`. A state has `x y r s sx sy k o d`, and `m`, a path the leaf changes into (same commands as its own path). Values not named are at rest. `ease` is `out`, `in`, `io` or `linear`.

Draw on a 24 grid, with the live area from 2 to 22. The animation acts out the icon's job, and starts and ends on the still picture.

## Logos

Company logos are redrawn in this library's own style. They are not the brands' official artwork, and the names and marks belong to their owners.

## Licence

The library is under the MIT License: see [LICENSE](LICENSE). Use it anywhere, and keep the copyright notice.

Some icons are redrawn from Lucide and stay under its licence: see [LICENSE-Lucide.txt](LICENSE-Lucide.txt).

They are marked by `src` in the source files.

The licence covers the drawings, not the logos and names they show. Those belong to their owners.
