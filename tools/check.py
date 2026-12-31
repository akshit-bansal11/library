"""Check the icon folders. Runs in GitHub Actions after build.py. Needs Chrome.

Usage: python tools/check.py name ...|all        all = every name in icon-list.txt
       python tools/check.py --self-test name    breaks a temporary copy of one folder and expects the check to fail
"""
import re
import shutil
import sys
import tempfile
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path

from build import ICONS, STYLES, export, icon_list

OLD = {"svg", "animated"}  # the old layout, kept until the whole library is checked
KEBAB = re.compile(r"[a-z0-9]+(-[a-z0-9]+)*")
KEYFRAMES = re.compile(r"@keyframes [\w-]+\{((?:[^{}]+\{[^{}]*\})+)\}")
LOCAL = ("F:" + chr(92), "C:" + chr(92) + "Users", "file:///")  # a published file never names this machine


def expected(name):
    return {f"{name}.svg", *(f"{name}-{s}.svg" for s in STYLES)}


def moves(svg):
    """True when some @keyframes rule has two frames that differ in more than their timing."""
    for block in KEYFRAMES.findall(svg):
        states = {";".join(d for d in body.split(";") if not d.startswith("animation-timing-function"))
                  for body in re.findall(r"\{([^{}]*)\}", block)}
        if len(states) > 1:
            return True
    return False


def files(folder, fails):
    """The content checks of one folder."""
    for path in sorted(folder.glob("*.svg")):
        where, text = f"{folder.name}/{path.name}", path.read_text(encoding="utf-8")
        fails["private"] += [f"{where} has {p}" for p in LOCAL if p in text]
        try:
            root = ET.fromstring(text)
        except ET.ParseError as error:
            fails["empty"].append(f"{where}: {error}")
            continue
        if not any(el.tag.endswith("path") and el.get("d") for el in root.iter()):
            fails["empty"].append(where)
        if root.get("data-animate") != "on":
            fails["switch"].append(where)
        if not moves(text):
            fails["moves"].append(where)


def check(root, names, data, listed):
    """Prints one line per check; returns the failures by check."""
    keys = {name: k for name, k, _ in data["icons"]}
    titles = {
        "names": "names are unique and kebab-case",
        "rows": "every icon has a table row",
        "keywords": "every icon has 6 to 12 keywords",
        "folders": "no folder outside the list",
        "files": "every folder has exactly its 25 files",
        "empty": "every SVG parses and draws something",
        "switch": "every file has data-animate=\"on\"",
        "moves": "every file has keyframes that change something",
        "private": "no local path in a published file",
    }
    fails = {key: [] for key in titles}
    for source in (listed, list(keys)):
        fails["names"] += [f"duplicate {n}" for n, c in Counter(source).items() if c > 1]
        fails["names"] += [f"not kebab-case: {n}" for n in source if not KEBAB.fullmatch(n)]
    folders = sorted(d.name for d in root.iterdir() if d.is_dir() and d.name not in OLD)
    fails["folders"] = [f for f in folders if f not in listed]
    page = root / "index.html"
    if page.is_file():
        fails["private"] += [f"index.html has {p}" for p in LOCAL if p in page.read_text(encoding="utf-8")]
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
            files(folder, fails)
    print(f"checked {len(names)} icons, {len(folders)} folders")
    for key, title in titles.items():
        found = fails[key]
        print(f"{'FAIL' if found else 'PASS'} {title}" + (f" ({len(found)}): {'; '.join(found[:8])}" if found else ""))
    return {key: found for key, found in fails.items() if found}


def sizes(names):
    found = [f.stat().st_size for name in names for f in (ICONS / name).glob("*.svg")]
    if found:
        print(f"size svg: {len(found)} files, average {sum(found) / len(found):.0f} B, total {sum(found)} B")


def self_test(name, data, listed):
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp) / name
        shutil.copytree(ICONS / name, folder)
        (folder / f"{name}-line-rounded-duo.svg").unlink()
        stuck = folder / f"{name}-line-rounded-normal.svg"
        stuck.write_text(KEYFRAMES.sub("", stuck.read_text(encoding="utf-8")), encoding="utf-8")
        print(f"self-test: removed {name}-line-rounded-duo.svg and the keyframes of {stuck.name}; the check must fail")
        if not {"files", "moves"} <= check(Path(tmp), [name], data, listed).keys():
            raise SystemExit("self-test failed: the broken copy passed")
    print("self-test PASS: the check failed on the broken copy")


def main(args):
    data, listed = export(), [name for name, _ in icon_list()]
    if args[:1] == ["--self-test"]:
        return self_test(args[1], data, listed)
    names = listed if args == ["all"] else args
    failed = check(ICONS, names, data, listed)
    sizes(names)
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main(sys.argv[1:])
