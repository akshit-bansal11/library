<img src="site/favicon.svg" width="72" height="72" alt="">

# Copypasta

A library of assets. It holds icons; buttons, cards and others will get their own folders beside `icons/`.

Website: https://library-alpha-beryl.vercel.app

There are 2543 icons, drawn in one hand. Each has 16 styles, and every one is a still SVG:

- 4 weights: `thin`, `line`, `bold`, `solid`
- 2 corners: `rounded`, `sharp`
- 2 tones: `normal`, `duo` (with a soft second part)

Animation and its `data-animate` switch were removed on 2027-01-01, as was the `tri` tone.

## Look at them

Double click `icons/index.html`. It opens in the browser and needs no server.

- The gallery shows every icon, grouped by category. The `Icons` tab holds the general icons and the `Brands` tab holds the logos. The list on the left filters the open tab: all, my logos, or one category. On a narrow window the list is the `Show` menu.
- Search by name or keyword. `/` jumps to the search field and `Escape` clears it.
- `Weight`, `Corners` and `Tone` change the style of the whole gallery.
- The arrow keys move between tiles.
- The panel on the right shows the chosen icon: all 16 styles, `Colour` and `Accent` (for duo), size and `Copy SVG`. On a narrow window the panel opens from the bottom.
- `Table` shows one icon per row with all 16 styles side by side. Click a cell to open the panel.
- The sun or moon button switches the theme.
- Brand icons carry a `Brand` mark: every category ending in "logos", except My project logos. They are redrawn in this library's style, and each name and mark belongs to its owner.

## Files

`icons/<name>/` has 17 files:

- 16 files named `<name>-<weight>-<corners>-<tone>.svg`
- `<name>.svg`, which is the same as `<name>-line-rounded-normal.svg`

## Use an icon

Copy the file, or paste its code into your page.

**Colour.** The files draw with `currentColor`. Paste the code into your HTML and set the CSS `color` property on the icon or on anything around it. Inside `<img>` the page's CSS cannot reach the icon, so it is black. For a second colour, or a fixed one, pick `Colour` and `Accent` on the page and copy from it: those colours are written into the copy. In duo the accent paints the soft part at full strength.

## What is where

```
icons/index.html   the page (built)
icons/<name>/      17 SVG files per icon (built)
source/            drawings
tools/             build and check: engine.js, page.html, build.py, render.py, check.py, compare.py
icon-list.txt      the list: name | category | sources
```

`tools/compare.py` runs in the `render` workflow and puts each logo with an `S:` source beside its original from svgl.app, with a score; with the `originals` input it draws the originals and their geometry.

## Add or change an icon

No local build is needed. How every icon must be drawn: [ICON-RULES.md](ICON-RULES.md).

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

An icon is one `icon({ name, src, keys, parts })` call. New files in `source/` are picked up.

- `name`: lower case and hyphens.
- `src`: `own`.
- `keys`: 6 to 12 search words, separated by commas.
- `parts`: leaves with these fields (a group `{ parts }` may hold them):
  - `line` (thin, line, bold), `body` (soft fill in duo), `solid`, `fill`, `cuts` (`{ d }` holes added to `solid`), `width`
  - `tone`: 1 (default) is the part that goes soft in solid duo. 2 is full strength. 3 sits under 1 and 2 in line styles and over them in solid. `solidTone` replaces it in solid.
  - `tones`: any of `'normal'`, `'duotone'`
  - `style`: `'line'` or `'solid'`
  - `halo`: with an accent, leave this soft body out
  - `lit`: with an accent, paint this part in it in line styles
- Geometry is a path string or `(sharp, bold) => string`. Helpers: `P`, `C`, `box`, `L`.

Draw on a 24 grid, with the live area from 2 to 22.

## Logos

Company logos are redrawn in this library's own style. They are not the brands' official artwork, and the names and marks belong to their owners. To have a logo removed, raise an issue: https://github.com/akshit-bansal11/library/issues

## Licence

The library is under the MIT License: see [LICENSE](LICENSE). Use it anywhere, and keep the copyright notice.

The licence covers the drawings, not the logos and names they show. Those belong to their owners.
