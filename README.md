# library

A plain library of assets. Icons for now; buttons, cards and others will get their own folders beside `icons/`.

Open `icons/index.html` (double click) to see every icon in its 24 styles by category, search, pick colours, and click a cell to copy the still or the animated SVG.

```
icons/index.html   the page (generated)
icons/<name>/      75 files per icon (generated)
source/            drawings
icon-list.txt      approved icons: name | category | sources | animation
tools/             engine.js, page.html, build.py, render.py, check.py
```

`icons/svg/`, `icons/animated/`, the root `index.html` and `tools/built.txt` are the old layout. Nothing writes them now; they stay until the whole library is rendered and checked.

## Use a file

`icons/<name>/<name>-<weight>-<corners>-<tone>.<svg|png|gif>`

- weight: `thin`, `line`, `bold`, `solid`
- corners: `rounded`, `sharp`
- tone: `normal`, `duo` (with a soft second part), `tri` (three strengths)

`<name>.svg`, `<name>.png` and `<name>.gif` are the default style, `line-rounded-normal`.

- SVG: still, uses `currentColor`. Paste the content into HTML to colour it with CSS `color`. Inside `<img>` it is always black.
- PNG: still, 512 x 512, black on a transparent background.
- GIF: 256 x 256 on white, loops, rests on the still picture for one second between plays.

The animated SVG comes only from the page: click a cell, choose hover, once or loop next to "Copy animated SVG". A hover copy **does not move inside `<img>`**. To play on hover of a parent, give the parent the class `ic-host`. Each copy adds a random suffix to its names, so two copies in one page stay apart.

## Colours

The files are in the default colours. For a coloured icon, pick Colour and Accent on the page and copy from it. In duo an accent paints the soft part at full strength. In tri it paints the second part at full strength and the third (and the body behind the lines) as a lighter shade.

## Add an icon

Add the name to `icon-list.txt`, then an `icon({ name, does, src, keys, parts, moves })` call to a file in `source/` (new files are picked up).

- `name`: lower case and hyphens. `does`: one sentence on the animation. `src`: `own` or `Lucide <name>`. `keys`: 6 to 12 search words.
- `parts`: groups `{ move, pivot, parts }` or leaves with `line` (thin, line, bold), `body` (soft fill in duo and tri), `solid`, `fill`, `cuts`, `tone`, `tones` (any of `'normal'`, `'duotone'`, `'tritone'`), `style`, `extra` (only in the animation), `halo` (with an accent, leave this soft body out) and `lit` (with an accent, paint this part in it in line styles). `tone` 1 (default) is the part that goes soft in solid duo; in tri, 1, 2 and 3 step from strong to soft; 3 sits under 1 and 2 in line styles and over them in solid. Geometry is a path string or `(sharp, bold) => string`; helpers `P`, `C`, `box`, `L`.
- `moves`: `[[ms, state, ease], ...]` from 0 to 500 ms; state `x y r s sx sy k o d`; unnamed values are at rest; ease `out`, `in`, `io`.
- Draw on a 24 grid, live area 2 to 22. The animation acts out the icon's job and starts and ends on the still picture.

## Build, render, check

Run the `render` workflow with the icon names, or `all`:

```
gh workflow run render.yml --ref <branch> -f icons="camera lock"
```

It builds the page and SVG files, runs the page's self-test (per-icon checks for the icons of that job only), renders PNG and GIF, checks the folders and uploads an artifact with the folders, `icons/index.html` and `review/` pictures (sheets of all styles, strips of the animation). A run for `all` renders in 8 jobs at once, and one last job joins and checks them.

Download the artifact with `gh run download <run id> -n icons` in the repo root, look at the pictures, and commit the folders and the page with the source. The artifact is kept for one day; `review/` is not committed.

The page alone needs no Pillow: `python tools/build.py [names]` (Python 3.9 or newer and Chrome; set `CHROME` if it is not found). `icons/index.html?strip=<name>` and `?sheet=<name>` show one icon.

## Licence

Some icons are redrawn from Lucide: see [LICENSE-Lucide.txt](LICENSE-Lucide.txt).
