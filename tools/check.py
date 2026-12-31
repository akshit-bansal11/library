"""Check the icon folders. Runs in GitHub Actions after build.py and render.py. Needs Pillow and Chrome.

Usage: python tools/check.py name ...|all        all = every name in icon-list.txt
       python tools/check.py --self-test name    breaks a temporary copy of one folder and expects the check to fail
"""
import re
import shutil
import sys
import tempfile
from collections import Counter
from pathlib import Path

from PIL import Image, ImageChops

from build import ICONS, STYLES, export, icon_list

OLD = {"svg", "animated"}  # the old layout, kept until the whole library is checked
SIZES = {"png": (512, 512), "gif": (256, 256)}
KEBAB = re.compile(r"[a-z0-9]+(-[a-z0-9]+)*")
LOCAL = ("F:" + chr(92), "C:" + chr(92) + "Users", "file:///")  # a published file never names this machine


def expected(name):
    return {f"{stem}.{ext}" for stem in [name, *(f"{name}-{s}" for s in STYLES)] for ext in ("svg", "png", "gif")}


def on_white(png):
    """The still PNG as the GIF shows it: black ink on white at 256 px."""
    still = Image.new("L", png.size, 255)
    still.paste(0, mask=png.convert("RGBA").getchannel("A"))
    return still.resize(SIZES["gif"], Image.Resampling.BOX)


def pictures(folder, fails):
    """The picture checks of one folder. Returns how many files were opened."""
    seen = 0
    for path in sorted([*folder.glob("*.png"), *folder.glob("*.gif")]):
        ext, where = path.suffix[1:], f"{folder.name}/{path.name}"
        seen += 1
        try:
            with Image.open(path) as image:
                if image.size != SIZES[ext]:
                    fails["size"].append(f"{where} is {image.size}")
                if set(image.info) & {"comment", "exif", "xmp", "parameters"} or (ext == "png" and image.text):
                    fails["private"].append(f"{where} has metadata")
                if ext == "png":
                    if not image.convert("RGBA").getchannel("A").getbbox():
                        fails["blank"].append(where)
                    continue
                first = image.convert("L")
                held = image.info.get("duration", 0)
                if first.getextrema()[0] == 255:
                    fails["blank"].append(where)
                if getattr(image, "n_frames", 1) < 2 or image.info.get("loop") != 0:
                    fails["frames"].append(f"{where}: {getattr(image, 'n_frames', 1)} frame(s), loop {image.info.get('loop')}")
            with Image.open(path.with_suffix(".png")) as png:
                # Thumbnailing softens edges a little, so only strong differences count, over 0.1% of the pixels.
                strong = sum(ImageChops.difference(on_white(png), first).histogram()[97:])
            if strong > 65 or held < 1000:
                fails["still"].append(f"{where}: {strong} pixels differ, held {held} ms")
        except (OSError, ValueError) as error:
            fails["blank"].append(f"{where}: {error}")
    return seen


def check(root, names, data, listed):
    """Prints one line per check; returns True when all pass."""
    keys = {name: k for name, k, _ in data["icons"]}
    titles = {
        "names": "names are unique and kebab-case",
        "rows": "every icon has a table row",
        "keywords": "every icon has 6 to 12 keywords",
        "folders": "no folder outside the list",
        "files": "every folder has exactly its 75 files",
        "size": "PNG is 512x512 and GIF is 256x256",
        "blank": "no blank or unreadable picture",
        "frames": "every GIF has 2 or more frames and loops forever",
        "still": "every GIF starts on the still picture, held 1 s",
        "private": "no local path or metadata in a published file",
    }
    fails = {key: [] for key in titles}
    for source in (listed, list(keys)):
        fails["names"] += [f"duplicate {n}" for n, c in Counter(source).items() if c > 1]
        fails["names"] += [f"not kebab-case: {n}" for n in source if not KEBAB.fullmatch(n)]
    folders = sorted(d.name for d in root.iterdir() if d.is_dir() and d.name not in OLD)
    fails["folders"] = [f for f in folders if f not in listed]
    pictured = 0
    published = [root / "index.html"]
    for name in names:
        if name not in data["rows"]:
            fails["rows"].append(name)
        count = len([k for k in keys.get(name, "").split(",") if k.strip()])
        if not 6 <= count <= 12:
            fails["keywords"].append(f"{name}: {count}")
        folder = root / name
        have = {f.name for f in folder.iterdir()} if folder.is_dir() else set()
        fails["files"] += [f"missing {name}/{f}" for f in sorted(expected(name) - have)]
        fails["files"] += [f"extra {name}/{f}" for f in sorted(have - expected(name))]
        if folder.is_dir():
            pictured += pictures(folder, fails)
            published += sorted(folder.glob("*.svg"))
    for path in published:
        if path.is_file():
            text = path.read_text(encoding="utf-8")
            fails["private"] += [f"{path.parent.name}/{path.name} has {p}" for p in LOCAL if p in text]
    print(f"checked {len(names)} icons, {len(folders)} folders, {pictured} pictures")
    for key, title in titles.items():
        found = fails[key]
        print(f"{'FAIL' if found else 'PASS'} {title}" + (f" ({len(found)}): {'; '.join(found[:8])}" if found else ""))
    return not any(fails.values())


def self_test(name, data, listed):
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp) / name
        shutil.copytree(ICONS / name, folder)
        (folder / f"{name}.png").unlink()
        gif = folder / f"{name}-line-rounded-duo.gif"
        with Image.open(gif) as image:
            first = image.copy()
        first.save(gif, loop=0)
        print(f"self-test: removed {name}.png and cut {gif.name} to one frame; the check must fail")
        if check(Path(tmp), [name], data, listed):
            raise SystemExit("self-test failed: the broken copy passed")
    print("self-test PASS: the check failed on the broken copy")


def main(args):
    data, listed = export(), [name for name, _ in icon_list()]
    if args[:1] == ["--self-test"]:
        self_test(args[1], data, listed)
    elif not check(ICONS, listed if args == ["all"] else args, data, listed):
        raise SystemExit(1)


if __name__ == "__main__":
    main(sys.argv[1:])
