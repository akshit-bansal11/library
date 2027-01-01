"""Build icons/index.html and each icon's SVG files. Standard library and an installed Chrome; same input, same output.

Usage: python tools/build.py [name ...|all]
       python tools/build.py --selftest [--lost] [name ...|all]
       python tools/build.py --shard index count
"""
import html
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import time

TOOLS = pathlib.Path(__file__).resolve().parent
ROOT = TOOLS.parent
ICONS = ROOT / "icons"
PAGE = ICONS / "index.html"
PLAIN = "line-rounded-normal"  # the default style, also written as <name>.svg
STYLES = [f"{w}-{c}-{t}" for w in ("line", "thin", "bold", "solid") for c in ("rounded", "sharp") for t in ("normal", "duo")]  # the page's VARIANTS order
ORDER = ["sample", "devices", "media", "tools", "status"]


def read(path):
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    data = text.encode("utf-8")
    if not path.exists() or path.read_bytes() != data:
        path.write_bytes(data)


def icon_list():
    """(name, category) for every approved icon, in file order."""
    rows = [line.split("|") for line in read(ROOT / "icon-list.txt").splitlines() if "|" in line and not line.startswith("#")]
    return [(r[0].strip(), r[1].strip()) for r in rows]


def counts():
    """What the page's self-test expects, counted from icon-list.txt on its own, not by the page's code."""
    categories = [category for _, category in icon_list()]
    mine = categories.count("My project logos")
    brand = sum(c.endswith(" logos") for c in categories) - mine
    return {"all": len(categories), "general": len(categories) - brand - mine, "brand": brand, "mine": mine}


def page():
    sources = sorted(
        (ROOT / "source").glob("*.js"),
        key=lambda p: (ORDER.index(p.stem) if p.stem in ORDER else len(ORDER), p.stem),
    )
    text = read(TOOLS / "page.html")
    for marker, part in (
        ("/*ENGINE*/", read(TOOLS / "engine.js").strip()),
        ("/*LIST*/", "const LIST = " + json.dumps(icon_list()) + "; const COUNTS = " + json.dumps(counts()) + ";"),
        ("/*ICONS*/", "\n".join(read(p).strip() for p in sources)),
    ):
        assert text.count(marker) == 1, marker
        text = text.replace(marker, part)
    write(PAGE, text)


def chrome():
    found = os.environ.get("CHROME") or shutil.which("chrome") or shutil.which("google-chrome") or shutil.which("chromium")
    for base in ("PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA"):
        path = pathlib.Path(os.environ.get(base, "")) / "Google/Chrome/Application/chrome.exe"
        if not found and path.is_file():
            found = str(path)
    if not found:
        raise SystemExit("Chrome not found: set the CHROME environment variable to its path")
    return found


def run_chrome(url, *flags, sandbox=False):
    """One headless Chrome run; fails on a non-zero exit. Returns stdout. sandbox=True for pages with downloaded content."""
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        args = [chrome(), "--headless=new", "--disable-gpu", "--no-first-run", f"--user-data-dir={profile}", *flags]
        if os.environ.get("CI") and not sandbox:
            args.append("--no-sandbox")  # the runner's user namespaces are restricted; the page is our own
        done = subprocess.run([*args, url], capture_output=True, timeout=900)
    if done.returncode:
        raise SystemExit(f"Chrome failed ({done.returncode}) on {url}\n{done.stderr.decode(errors='replace')[-2000:]}")
    return done.stdout.decode("utf-8")


def export():
    """{"icons": [[name, keywords, [[style, still svg], ...]]], "rows": [names with a table row]}."""
    dom = run_chrome(PAGE.as_uri() + "?export", "--dump-dom")
    if os.environ.get("CI") and "id=\"export\">" not in dom:
        with tempfile.TemporaryDirectory() as p:
            d = subprocess.run([chrome(), "--headless=new", "--no-sandbox", f"--user-data-dir={p}", "--enable-logging=stderr", "--v=0", "--dump-dom", PAGE.as_uri() + "?export"], capture_output=True, timeout=900)
        print("\n".join(l[:600] for l in d.stderr.decode(errors="replace").splitlines() if "CONSOLE" in l))
    block = re.search(r'<script type="application/json" id="export">(.*?)</script>', dom, re.S)
    if not block:
        raise SystemExit("export failed: an icon file has an error; open icons/index.html?export and read the console")
    return json.loads(block[1])


def selftest(names):
    """The page's own checks, per-icon ones for the named icons (all without names); fails unless it says PASS."""
    lost = "&lost" if "--lost" in names else ""
    names = [name for name in names if name != "--lost"]
    only = "" if names in ([], ["all"]) else "=" + ",".join(names)
    start = time.monotonic()
    dom = run_chrome(PAGE.as_uri() + "?selftest" + only + lost, "--dump-dom", "--virtual-time-budget=600000", "--window-size=1600,1000")
    block = re.search(r'<pre id="selftest">(.*?)</pre>', dom, re.S)
    verdict = html.unescape(block[1]) if block else "selftest did not finish"
    print(verdict)
    print(f"self-test took {time.monotonic() - start:.0f} s")
    if not verdict.startswith("selftest PASS"):
        raise SystemExit(1)


def main(wanted):
    page()
    if wanted[:1] == ["--selftest"]:
        return selftest(wanted[1:])
    drawn = {name: variants for name, _, variants in export()["icons"]}
    if wanted[:1] == ["--shard"]:  # --shard i count: the names of one share of the drawn icons
        return print(*sorted(drawn)[int(wanted[1])::int(wanted[2])])
    names = list(drawn) if wanted in ([], ["all"]) else wanted
    for name in names:
        assert re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name), f"bad icon name: {name}"
        assert name in drawn, f"not drawn: {name}"
        keep = {f"{name}.svg", *(f"{name}-{style}.svg" for style in STYLES)}
        for old in (ICONS / name).glob("*.svg"):
            if old.name not in keep:
                old.unlink()
        for style, text in drawn[name]:
            write(ICONS / name / f"{name}-{style}.svg", text)
            if style == PLAIN:
                write(ICONS / name / f"{name}.svg", text)
    print(f"icons/index.html: {PAGE.stat().st_size} bytes; {len(drawn)} icons drawn, {len(names)} folders of svg written")


if __name__ == "__main__":
    main(sys.argv[1:])
