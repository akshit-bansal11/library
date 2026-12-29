# library

A plain library of assets. Icons for now; buttons, cards and others will get their own folders beside `icons/`.

Open `index.html` (double click) to see every icon in its 16 styles, search, pick colours, and click a cell to copy the still or the animated SVG.

```
index.html       the page (generated)
icons/source/    drawings
icons/svg/       still files (generated)
icons/animated/  animated files (generated)
tools/           engine.js, page.html, build.py
```

## Use a file

`icons/svg/<name>/<weight>-<corners>-<tone>.svg`

- weight: `thin`, `line`, `bold`, `solid`
- corners: `rounded`, `sharp`
- tone: `normal`, `duo` (with a soft second part)

Example: `icons/svg/home/bold-sharp-duo.svg`. Paste the file's content into HTML to colour it with CSS `color`. Inside `<img>` it is always black.

`icons/animated/` uses the same names. Those play on hover when the SVG is pasted into the page or opened by itself. **They do not move inside `<img>`** (an image gets no hover): copy the "loop" or "once" version from the page (click a cell, choose loop or once next to "Copy animated SVG") and save that as the file. To play on hover of a parent, give the parent the class `ic-host`.

The page's copy of an animated icon adds a random suffix to its names, so two copies pasted into one page stay apart. The files do not: paste the same solid file twice and both share one mask.

## Colours

The files are in the default colours: `currentColor`, with the soft part of duo at partial strength. For a coloured one, pick Colour and Accent on the page and copy from it. An accent paints the soft part of duo at full strength under the main colour. By hand: in a line style (`thin`, `line`, `bold`) the soft part is the `<g opacity="0.25">` group, so remove the opacity and set `fill` on its paths; in `solid` it is the `<g opacity="0.35">` group, so remove the opacity and set `fill` or `stroke` there.

## Add an icon

Add an `icon({ name, does, src, keys, parts, moves })` call to a file in `icons/source/` (new files are picked up), then build:

```
python tools/build.py
```

Needs Python 3.9 or newer and Chrome (set `CHROME` if it is not found). Commit the source and the generated files together.

- `name`: lower case and hyphens. `does`: one sentence on the animation. `src`: `own` or `Lucide <name>`. `keys`: 6 to 12 search words.
- `parts`: groups `{ move, pivot, parts }` or leaves with `line` (thin, line, bold), `body` (soft fill in duo), `solid`, `fill`, `cuts`, `tone`, `tones` (`['normal']` or `['duotone']` only), `style`, `extra` (only in the animation), `halo` (with an accent, leave this soft body out) and `lit` (with an accent, paint this part in it in line styles). `tone` 1 (default) is the part that goes soft in solid duo; 2 stays full; 3 is like 2 but sits under 1 and 2 in line styles and over them in solid. Geometry is a path string or `(sharp, bold) => string`; helpers `P`, `C`, `box`, `L`.
- `moves`: `[[ms, state, ease], ...]` from 0 to 500 ms; state `x y r s sx sy k o d`; unnamed values are at rest; ease `out`, `in`, `io`.
- Draw on a 24 grid, live area 2 to 22. The animation acts out the icon's job and starts and ends on the still picture.

Check: `index.html?selftest` must say `selftest PASS`; look at `index.html?strip=<name>` and `?sheet=<name>`.

## Licence

Some icons are redrawn from Lucide: see [LICENSE-Lucide.txt](LICENSE-Lucide.txt).
