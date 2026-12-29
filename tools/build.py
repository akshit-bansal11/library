"""Build index.html, then icons/svg and icons/animated. Standard library and an installed Chrome; same input, same output."""
import html
import json
import os
import pathlib
import re
import shutil
import subprocess
import tempfile

TOOLS = pathlib.Path(__file__).resolve().parent
ROOT = TOOLS.parent
ICONS = ROOT / "icons"
MADE = TOOLS / "built.txt"  # the files the last build made: only these are ever removed
ORDER = ["sample", "devices", "media", "tools", "status"]


def read(path):
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    data = text.encode("utf-8")
    if not path.exists() or path.read_bytes() != data:
        path.write_bytes(data)


def page():
    sources = sorted(
        (ICONS / "source").glob("*.js"),
        key=lambda p: (ORDER.index(p.stem) if p.stem in ORDER else len(ORDER), p.stem),
    )
    text = read(TOOLS / "page.html")
    for marker, part in (
        ("<!--LICENSE-->", html.escape(read(ROOT / "LICENSE-Lucide.txt").strip(), quote=False)),
        ("/*ENGINE*/", read(TOOLS / "engine.js").strip()),
        ("/*ICONS*/", "\n".join(read(p).strip() for p in sources)),
    ):
        assert text.count(marker) == 1, marker
        text = text.replace(marker, part)
    write(ROOT / "index.html", text)


def chrome():
    found = os.environ.get("CHROME") or shutil.which("chrome") or shutil.which("google-chrome") or shutil.which("chromium")
    for base in ("PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA"):
        path = pathlib.Path(os.environ.get(base, "")) / "Google/Chrome/Application/chrome.exe"
        if not found and path.is_file():
            found = str(path)
    if not found:
        raise SystemExit("Chrome not found: set the CHROME environment variable to its path")
    return found


def export():
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        dom = subprocess.run(
            [chrome(), "--headless=new", "--disable-gpu", "--no-first-run", f"--user-data-dir={profile}",
             "--dump-dom", (ROOT / "index.html").as_uri() + "?export"],
            capture_output=True, check=True, timeout=300,
        ).stdout.decode("utf-8")
    block = re.search(r'<script type="application/json" id="export">(.*?)</script>', dom, re.S)
    if not block:
        raise SystemExit("export failed: an icon file has an error; open index.html?export and read the console")
    return json.loads(block[1])


def main():
    page()
    files = {}
    icons = export()
    for name, variants in icons:
        assert re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name), f"bad icon name: {name}"
        assert f"svg/{name}/line-rounded-normal.svg" not in files, f"two icons named {name}"
        for style, still, animated in variants:
            files[f"svg/{name}/{style}.svg"] = still
            files[f"animated/{name}/{style}.svg"] = animated
    for path, text in files.items():
        write(ICONS / path, text)
    old = read(MADE).split() if MADE.exists() else []
    for path in sorted(set(old) - set(files)):
        target = (ICONS / path).resolve()
        if not any(target.is_relative_to(ICONS / d) for d in ("svg", "animated")):
            continue
        target.unlink(missing_ok=True)
        if target.parent.is_dir() and not any(target.parent.iterdir()):
            target.parent.rmdir()
    write(MADE, "".join(p + "\n" for p in sorted(files)))
    print(f"index.html: {(ROOT / 'index.html').stat().st_size} bytes; {len(icons)} icons, {len(files)} svg files")


if __name__ == "__main__":
    main()
