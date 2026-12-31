"""Review pictures of the icons, never committed. Runs in GitHub Actions after build.py. Needs Chrome.

Usage: python tools/render.py name ...|all
"""
import sys
import time

from build import ICONS, PAGE, ROOT, run_chrome

REVIEW = ROOT / "review"


def shoot(query, width, height, out):
    # The window is taller than the page: headless Chrome may keep part of it for itself.
    run_chrome(PAGE.as_uri() + query, f"--screenshot={out}", f"--window-size={width},{height + 200}",
               "--force-device-scale-factor=1", "--hide-scrollbars", "--virtual-time-budget=10000")
    if not out.is_file():
        raise SystemExit(f"no screenshot for {query}")


def contact_sheets(names):
    """review/contact-<n>.png (stills) and motion-<n>.png (the act), 24 icons each."""
    REVIEW.mkdir(exist_ok=True)
    for n in range(0, len(names), 24):
        part = names[n:n + 24]
        shoot(f"?contact={','.join(part)}&theme=light", 886, 36 + 81 * len(part), REVIEW / f"contact-{n // 24 + 1:02}.png")
        shoot(f"?motion={','.join(part)}&theme=light", 1254, 36 + 73 * len(part), REVIEW / f"motion-{n // 24 + 1}.png")


def main(wanted):
    if wanted[:1] == ["--contact"]:
        return contact_sheets(wanted[1:])
    names = sorted(d.name for d in ICONS.iterdir() if (d / f"{d.name}.svg").is_file()) if wanted == ["all"] else wanted
    REVIEW.mkdir(exist_ok=True)
    for name in names:
        start = time.monotonic()
        shoot(f"?sheet={name}&theme=light", 760, 484, REVIEW / f"{name}-sheet.png")
        shoot(f"?strip={name}&theme=light", 980, 1000, REVIEW / f"{name}-strip.png")
        print(f"review pictures of {name}: {time.monotonic() - start:.1f} s", flush=True)
    if 1 < len(names) <= 10:  # a taller sheet than Chrome can shoot would fail
        shoot(f"?sheet={','.join(names)}&theme=light", 760, 16 + 460 * len(names), REVIEW / "proof-sheet.png")


if __name__ == "__main__":
    main(sys.argv[1:])
