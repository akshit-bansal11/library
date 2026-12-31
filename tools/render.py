"""PNG and GIF for each icon, plus review pictures. Runs in GitHub Actions after build.py. Needs Pillow and Chrome.

Usage: python tools/render.py name ...|all
"""
import os
import shutil
import sys
import tempfile
import threading
import time
from pathlib import Path

from PIL import Image

from build import ICONS, PAGE, PLAIN, ROOT, STYLES, run_chrome

REVIEW = ROOT / "review"
WIDTH, HEIGHT = 4352, 7696  # the ?render page in page.html
FRAMES = 16
LEVELS = 32  # black ink on white, so one grey ramp is the palette of every GIF
PALETTE = bytes(v for i in range(LEVELS) for v in [round(i * 255 / (LEVELS - 1))] * 3)
TO_LEVEL = [round(v * (LEVELS - 1) / 255) for v in range(256)]


def shoot(query, width, height, *flags):
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / "shot.png"
        # The window is taller than the page: headless Chrome may keep part of it for itself.
        run_chrome(PAGE.as_uri() + query, f"--screenshot={out}", f"--window-size={width},{height + 200}",
                   "--force-device-scale-factor=1", "--hide-scrollbars", "--virtual-time-budget=10000", *flags)
        with Image.open(out) as shot:
            if shot.width != width or shot.height < height:
                raise SystemExit(f"wrong screenshot size {shot.size} for {query}, wanted {width}x{height}")
            return shot.convert("RGBA").crop((0, 0, width, height))


def tile(shot, x, y, side):
    return shot.crop((x, y, x + side, y + side))


def grey(shot, x, y, what):
    """A 256 px GIF frame."""
    frame = tile(shot, x, y, 256).convert("L")
    if frame.getextrema()[0] == 255:
        raise SystemExit(f"blank tile: {what}")
    frame = frame.point(TO_LEVEL)
    frame.putpalette(PALETTE)
    frame.info.clear()
    return frame


def render(name):
    shot = shoot(f"?render={name}&theme=light", WIDTH, HEIGHT, "--default-background-color=00000000")
    if shot.getpixel((WIDTH - 8, HEIGHT - 8)) != (255, 0, 255, 255):
        raise SystemExit(f"{name}: the render page did not finish")
    folder = ICONS / name
    for i, style in enumerate(STYLES):
        still = tile(shot, i % 8 * 512, i // 8 * 512, 512)
        if not still.getchannel("A").getbbox():
            raise SystemExit(f"blank tile: {name} {style} png")
        still = still.convert("LA")
        still.info.clear()  # no metadata in published files
        still.save(folder / f"{name}-{style}.png", optimize=True)
        frames = [grey(shot, f * 256, 1536 + i * 256, f"{name} {style} frame {f}") for f in range(FRAMES + 1)]
        frames[0].save(folder / f"{name}-{style}.gif", save_all=True, append_images=frames[1:],
                       duration=[1000] + [30] * FRAMES, loop=0, optimize=True)
    for ext in ("png", "gif"):
        shutil.copyfile(folder / f"{name}-{PLAIN}.{ext}", folder / f"{name}.{ext}")
    shoot(f"?sheet={name}&theme=light", 760, 484).save(REVIEW / f"{name}-sheet.png", optimize=True)
    shoot(f"?strip={name}&theme=light", 980, 1000).save(REVIEW / f"{name}-strip.png", optimize=True)


def tree_memory():
    """MB held by this process and everything it started, Chrome included: private pages of each plus the largest shared part.

    Linux only, else 0. It reads statm, which costs next to nothing; smaps_rollup walks every mapping and locks it.
    """
    parents, private, shared = {}, 0, 0
    for stat in Path("/proc").glob("[0-9]*/stat"):
        try:
            parents[int(stat.parent.name)] = int(stat.read_text(errors="replace").rsplit(")", 1)[1].split()[1])
        except OSError:
            pass
    for pid in parents:
        up = pid
        while up in parents and up != os.getpid():
            up = parents[up]
        if up == os.getpid():
            try:
                resident, common = map(int, Path(f"/proc/{pid}/statm").read_text().split()[1:3])
                private, shared = private + resident - common, max(shared, common)
            except (OSError, ValueError):
                pass
    return (private + shared) * os.sysconf("SC_PAGE_SIZE") / 1048576 if parents else 0


def measured(name):
    """Renders one icon and prints its seconds and peak memory."""
    peak, done = [0.0], threading.Event()

    def sample():
        while not done.wait(0.25):
            peak[0] = max(peak[0], tree_memory())

    sampler = threading.Thread(target=sample)
    sampler.start()
    start = time.monotonic()
    try:
        measured(name)
    finally:
        done.set()
        sampler.join()
    print(f"rendered {name}: {time.monotonic() - start:.1f} s, peak {peak[0]:.0f} MB (Python, Pillow and Chrome)", flush=True)


def sizes(names):
    for ext in ("svg", "png", "gif"):
        total, count = 0, 0
        for name in names:
            files = [f.stat().st_size for f in (ICONS / name).glob(f"*.{ext}")]
            print(f"size {ext} {name}: {len(files)} files, average {sum(files) / len(files):.0f} B, total {sum(files)} B")
            total, count = total + sum(files), count + len(files)
        print(f"size {ext} ALL: {count} files, average {total / count:.0f} B, total {total} B")


def main(wanted):
    names = sorted(d.name for d in ICONS.iterdir() if (d / f"{d.name}.svg").is_file()) if wanted == ["all"] else wanted
    REVIEW.mkdir(exist_ok=True)
    for name in names:
        measured(name)
    if 1 < len(names) <= 10:  # a taller sheet than Chrome can shoot would fail
        shoot(f"?sheet={','.join(names)}&theme=light", 760, 16 + 460 * len(names)).save(REVIEW / "proof-sheet.png", optimize=True)
    sizes(names)


if __name__ == "__main__":
    main(sys.argv[1:])
