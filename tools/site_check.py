"""Pictures and checks of the built website in dist/. Never committed. Needs Chrome.

Usage: python tools/site_check.py
"""
import base64
import http.server
import json
import mimetypes
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
SHOTS = ROOT / "shots"
VERCEL = ROOT / "vercel.json"

P_VALUES = (0, 0.08, 0.18, 0.28, 0.48, 0.57, 0.66, 0.80, 0.90, 1)
OVERLAP_P = {0.28, 0.48, 0.66, 0.80}
FLOOR_P = {0.28, 0.48}
PHONE_SMALL_P = (0, 0.28, 0.48, 0.66, 0.80, 1)
PHONE_SMALL_SHOTS = {0, 0.28, 0.48, 0.66, 1}
VIEWPORTS = (("wide", 1280, 800), ("phone", 390, 844))
SCHEMES = ("light", "dark")
SOON_TABS = ("loaders", "numbers", "buttons", "cards")
OVERFLOW_WIDTHS = (
    (320, 800),
    (390, 844),
    (768, 1024),
    (1024, 768),
    (1440, 900),
    (1920, 1080),
    (2537, 1277),
    (3840, 2160),
)
FULL_WIDTH_VIEWPORTS = (("wide-2537", 2537, 1277), ("wide-1920", 1920, 1080))

EXTRA_TYPES = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8",
    ".woff2": "font/woff2",
    ".xml": "application/xml; charset=utf-8",
}


def load_header_rules():
    data = json.loads(VERCEL.read_text(encoding="utf-8"))
    return [
        (re.compile(f"^(?:{rule['source']})$"), rule.get("headers", []))
        for rule in data.get("headers", [])
    ]


def headers_for(path, rules):
    merged = {}
    for pattern, entries in rules:
        if pattern.match(path):
            for entry in entries:
                merged[entry["key"].lower()] = (entry["key"], entry["value"])
    return list(merged.values())


def make_handler(header_rules):
    dist_root = DIST.resolve()

    class DistHandler(http.server.BaseHTTPRequestHandler):
        def _resolve(self, raw_path):
            path = urllib.parse.unquote(urllib.parse.urlsplit(raw_path).path)
            if path in ("", "/"):
                return 200, DIST / "index.html", "/"
            if path in ("/icons", "/icons/"):
                return 200, DIST / "icons" / "index.html", path

            rel = path.lstrip("/")
            candidate = (DIST / rel).resolve()
            if candidate.is_relative_to(dist_root):
                if candidate.is_file():
                    return 200, candidate, path
                index_file = candidate / "index.html"
                if candidate.is_dir() and index_file.is_file():
                    return 200, index_file, path
                html_alt = (DIST / f"{rel}.html").resolve()
                if html_alt.is_relative_to(dist_root) and html_alt.is_file():
                    return 200, html_alt, path

            return 404, DIST / "404.html", path

        def _serve(self, send_body):
            status, target, req_path = self._resolve(self.path)
            if not target.is_file():
                status = 404
                data = b""
                ctype = "text/plain; charset=utf-8"
            else:
                data = target.read_bytes()
                ctype = (
                    EXTRA_TYPES.get(target.suffix.lower())
                    or mimetypes.guess_type(target.name)[0]
                    or "application/octet-stream"
                )

            self.send_response(status)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(data)))
            for key, value in headers_for(req_path, header_rules):
                self.send_header(key, value)
            self.end_headers()
            if send_body and data:
                try:
                    self.wfile.write(data)
                except (BrokenPipeError, ConnectionAbortedError, ConnectionResetError):
                    pass

        def do_GET(self):
            self._serve(send_body=True)

        def do_HEAD(self):
            self._serve(send_body=False)

        def log_message(self, format, *args):
            pass

    return DistHandler


def start_server():
    rules = load_header_rules()
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), make_handler(rules))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, f"http://127.0.0.1:{server.server_port}"


def attach_errors(page, failures, label):
    page.on(
        "console",
        lambda msg: failures.append(f"{label}: console {msg.type}: {msg.text}")
        if msg.type == "error"
        else None,
    )
    page.on("pageerror", lambda err: failures.append(f"{label}: pageerror: {err}"))
    page.on(
        "requestfailed",
        lambda req: failures.append(f"{label}: failed request: {req.url} ({req.failure})"),
    )
    page.on(
        "response",
        lambda res: failures.append(f"{label}: HTTP {res.status}: {res.url}")
        if res.status >= 400
        else None,
    )


def open_page(browser, url, width, height, scheme, failures, label, *, reduced_motion=None, permissions=None):
    kwargs = {"viewport": {"width": width, "height": height}, "color_scheme": scheme}
    if reduced_motion is not None:
        kwargs["reduced_motion"] = reduced_motion
    context = browser.new_context(**kwargs)
    if permissions is not None:
        parts = urllib.parse.urlsplit(url)
        origin = f"{parts.scheme}://{parts.netloc}"
        context.grant_permissions(permissions, origin=origin)
    page = context.new_page()
    attach_errors(page, failures, label)
    page.goto(url, wait_until="networkidle")
    page.evaluate("() => document.fonts.ready")
    return context, page


def wait_until(page, expression, arg=None, timeout=8000):
    deadline = time.monotonic() + timeout / 1000
    while True:
        if page.evaluate(expression, arg):
            return True
        if time.monotonic() >= deadline:
            return False
        page.wait_for_timeout(100)


def scroll_scene(page, p):
    page.evaluate(
        "p => { const s = document.getElementById('scene'); "
        "window.scrollTo({ top: s.offsetTop + p * (s.offsetHeight - window.innerHeight), behavior: 'instant' }); }",
        p,
    )
    page.wait_for_timeout(1200)


def scroll_to_id(page, el_id):
    page.evaluate(
        "id => { document.getElementById(id).scrollIntoView({ behavior: 'instant', block: 'start' }); }",
        el_id,
    )
    page.wait_for_timeout(300)


def scroll_bottom(page):
    page.evaluate(
        "() => { window.scrollTo({ top: document.documentElement.scrollHeight - window.innerHeight, behavior: 'instant' }); }"
    )
    page.wait_for_timeout(300)


def check_h1_visible(page, label, failures):
    visible = page.evaluate(
        """() => {
            const h1 = document.querySelector('h1');
            if (!h1) return false;
            const r = h1.getBoundingClientRect();
            const cs = getComputedStyle(h1);
            if (r.width <= 0 || r.height <= 0) return false;
            if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) <= 0.5) return false;
            let el = h1.parentElement;
            while (el) {
                const pcs = getComputedStyle(el);
                if (pcs.visibility === 'hidden' || pcs.display === 'none' || parseFloat(pcs.opacity) <= 0.5) return false;
                el = el.parentElement;
            }
            return true;
        }"""
    )
    if not visible:
        failures.append(f"{label}: h1 is not visible at load")


def check_scene_caps(page, label, p, check_overlap, failures):
    result = page.evaluate(
        """(checkOverlap) => {
            const isShown = (el) => {
                const r = el.getBoundingClientRect();
                const cs = getComputedStyle(el);
                return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.01;
            };
            const visibleCaps = [...document.querySelectorAll('.cap')].filter(isShown);
            const overlaps = [];
            const live = document.documentElement.classList.contains('live');
            if (checkOverlap && live) {
                const plates = [...document.querySelectorAll('.plate')];
                for (const cap of visibleCaps) {
                    const cr = cap.getBoundingClientRect();
                    for (const plate of plates) {
                        const pr = plate.getBoundingClientRect();
                        if (cr.left < pr.right && cr.right > pr.left && cr.top < pr.bottom && cr.bottom > pr.top) {
                            overlaps.push(`${cap.id} overlaps plate ${plate.dataset.style || ''}`.trim());
                        }
                    }
                }
            }
            return {
                live,
                visible: visibleCaps.map((el) => el.id || el.className),
                overlaps,
            };
        }""",
        check_overlap,
    )
    if len(result["visible"]) > 1:
        failures.append(f"{label} p={p}: more than one .cap visible ({', '.join(result['visible'])})")
    if check_overlap:
        if not result["live"]:
            failures.append(f"{label} p={p}: scene is not in live mode")
        for msg in result["overlaps"]:
            failures.append(f"{label} p={p}: {msg}")


def check_floors_visible(page, label, p, failures):
    result = page.evaluate(
        """() => {
            const plates = [...document.querySelectorAll('.plate')];
            const prev = plates.map((el) => el.style.pointerEvents);
            for (const el of plates) {
                el.style.pointerEvents = 'auto';
            }
            const outside = [];
            let topmost = 0;
            try {
                for (const el of plates) {
                    const r = el.getBoundingClientRect();
                    const cx = r.left + r.width / 2;
                    const cy = r.top + r.height / 2;
                    if (cx < 0 || cx > window.innerWidth || cy < 0 || cy > window.innerHeight) {
                        outside.push(el.dataset.style || 'unknown');
                        continue;
                    }
                    const hit = document.elementsFromPoint(cx, cy).find((n) => n.classList && n.classList.contains('plate'));
                    if (hit === el) topmost++;
                }
            } finally {
                plates.forEach((el, i) => {
                    el.style.pointerEvents = prev[i];
                });
            }
            return { total: plates.length, outside, topmost };
        }"""
    )
    if result["outside"]:
        failures.append(f"{label} p={p}: plate centre outside window ({', '.join(result['outside'])})")
    if result["topmost"] < 14:
        failures.append(f"{label} p={p}: only {result['topmost']}/{result['total']} plates topmost at their centre (need >= 14)")


def check_plates_below_header(page, label, p, failures):
    result = page.evaluate(
        """() => {
            const head = document.getElementById('site-head');
            const headBottom = head ? head.getBoundingClientRect().bottom : 0;
            const w = window.innerWidth;
            const h = window.innerHeight;
            const bad = [];
            for (const el of document.querySelectorAll('.plate')) {
                const r = el.getBoundingClientRect();
                const reasons = [];
                if (r.top < headBottom) reasons.push(`top=${r.top.toFixed(1)}<header=${headBottom.toFixed(1)}`);
                if (r.left < 0) reasons.push(`left=${r.left.toFixed(1)}<0`);
                if (r.right > w) reasons.push(`right=${r.right.toFixed(1)}>${w}`);
                if (r.bottom > h) reasons.push(`bottom=${r.bottom.toFixed(1)}>${h}`);
                if (reasons.length) bad.push(`${el.dataset.style || 'unknown'}(${reasons.join(',')})`);
            }
            return { headBottom, bad };
        }"""
    )
    if result["bad"]:
        failures.append(f"{label} p={p}: plate outside safe bounds ({', '.join(result['bad'])})")


def measure_fps(page):
    return page.evaluate(
        """() => new Promise(resolve => {
            let frames = 0;
            const start = performance.now();
            function step(now) {
                frames++;
                if (now - start >= 1000) {
                    resolve(Math.round((frames * 1000) / (now - start)));
                    return;
                }
                requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        })"""
    )


def check_full_width_sections(page, label, failures):
    result = page.evaluate(
        """() => {
            const w = window.innerWidth;
            const minW = w * 0.9;
            const bad = [];
            for (const id of ['assets', 'use', 'logos']) {
                const sec = document.getElementById(id);
                if (!sec) {
                    bad.push(`${id}: missing`);
                    continue;
                }
                const wrap = sec.querySelector('.wrap') || sec;
                const r = wrap.getBoundingClientRect();
                const cs = getComputedStyle(wrap);
                const contentW = r.width - parseFloat(cs.paddingLeft || '0') - parseFloat(cs.paddingRight || '0');
                if (contentW < minW) {
                    bad.push(`${id}: content width=${contentW.toFixed(1)} < 90% of ${w} (${minW.toFixed(1)})`);
                }
            }
            return bad;
        }"""
    )
    for msg in result:
        failures.append(f"{label}: {msg}")


def check_interactions(page, failures):
    scroll_to_id(page, "assets")

    for tab_id in SOON_TABS:
        page.locator(f"#tab-{tab_id}").click()
        page.wait_for_timeout(200)
        page.screenshot(path=str(SHOTS / f"wide-light-tab-{tab_id}.png"))

    page.locator("#tab-icons").click()
    page.wait_for_timeout(150)

    # Arrow keys move between tabs.
    page.locator("#tab-icons").focus()
    page.keyboard.press("ArrowRight")
    after_right = page.evaluate(
        "() => ({ active: document.activeElement?.id, selected: document.querySelector('[role=\"tab\"][aria-selected=\"true\"]')?.id, panelHidden: document.getElementById('panel-loaders')?.hidden })"
    )
    if after_right["selected"] != "tab-loaders" or after_right["active"] != "tab-loaders" or after_right["panelHidden"]:
        failures.append(f"wide-light: ArrowRight did not move from tab-icons to tab-loaders ({after_right})")

    page.keyboard.press("ArrowLeft")
    after_left = page.evaluate(
        "() => ({ active: document.activeElement?.id, selected: document.querySelector('[role=\"tab\"][aria-selected=\"true\"]')?.id, panelHidden: document.getElementById('panel-icons')?.hidden })"
    )
    if after_left["selected"] != "tab-icons" or after_left["active"] != "tab-icons" or after_left["panelHidden"]:
        failures.append(f"wide-light: ArrowLeft did not move from tab-loaders to tab-icons ({after_left})")

    # Changing Weight to Bold updates the first icon's markup.
    first_ico = page.locator("#try-grid .try-tile .try-ico").first
    before_markup = first_ico.inner_html()
    page.locator('#try-controls label:has(input[name="weight"][value="bold"])').click()
    if not wait_until(
        page,
        "(prev) => { const el = document.querySelector('#try-grid .try-tile .try-ico'); return !!el && el.innerHTML !== prev; }",
        arg=before_markup,
        timeout=8000,
    ):
        failures.append("wide-light: changing Weight to Bold did not change the first icon's markup")

    # Clicking an icon shows Copied.
    page.bring_to_front()
    page.evaluate(
        """() => {
            window.__copied = null;
            const fakeWrite = (text) => {
                window.__copied = String(text);
                return Promise.resolve();
            };
            if (navigator.clipboard) {
                Object.defineProperty(navigator.clipboard, 'writeText', {
                    value: fakeWrite,
                    configurable: true,
                });
            } else {
                Object.defineProperty(navigator, 'clipboard', {
                    value: { writeText: fakeWrite },
                    configurable: true,
                });
            }
        }"""
    )
    page.locator("#try-grid .try-tile").first.click()
    page.wait_for_timeout(400)
    copied_check = page.evaluate(
        """() => {
            const tile = document.querySelector('#try-grid .try-tile');
            const fb = tile && tile.querySelector('.try-fb');
            const err = document.getElementById('try-error');
            const text = typeof window.__copied === 'string' ? window.__copied : '';
            return {
                isCopied: !!tile && tile.classList.contains('is-copied'),
                fbText: fb ? fb.textContent.trim() : null,
                fbOpacity: fb ? (parseFloat(getComputedStyle(fb).opacity) || 0) : 0,
                startsWithSvg: text.startsWith('<svg'),
                hasCurrentColor: text.includes('currentColor'),
                copiedLen: text.length,
                classes: tile ? [...tile.classList] : null,
                message: err ? err.textContent.trim() : null,
            };
        }"""
    )
    if not (
        copied_check["isCopied"]
        and copied_check["fbText"] == "Copied"
        and copied_check["fbOpacity"] > 0.5
        and copied_check["startsWithSvg"]
        and copied_check["hasCurrentColor"]
    ):
        failures.append(f"wide-light: clicking an icon did not copy SVG and show Copied ({copied_check})")

    # Theme toggle updates html[data-theme], aria-pressed, and #code-color.
    before_color = page.locator("#code-color").text_content()
    page.locator("#theme-toggle").click()
    wait_until(page, "() => document.documentElement.dataset.theme === 'dark'")
    revealed = wait_until(page, "() => document.getAnimations().some(a => a.effect?.pseudoElement === '::view-transition-new(root)') || !document.startViewTransition", timeout=300)
    page.wait_for_timeout(450)
    after_theme = page.evaluate(
        "() => ({ theme: document.documentElement.dataset.theme, pressed: document.getElementById('theme-toggle')?.getAttribute('aria-pressed'), color: document.getElementById('code-color')?.textContent })"
    )
    if after_theme["theme"] != "dark" or after_theme["pressed"] != "true" or after_theme["color"] == before_color:
        failures.append(f"wide-light: theme toggle did not switch to dark ({before_color} -> {after_theme})")
    if not revealed:
        failures.append("wide-light: the theme switch did not show its circle")
    page.locator("#theme-toggle").click()
    wait_until(page, "() => document.documentElement.dataset.theme === 'light'")
    page.wait_for_timeout(450)


def generate_favicons(browser):
    """Draw the favicon through a canvas: a transparent screenshot hangs in the headless browser."""
    svg = (ROOT / "site" / "favicon.svg").read_text(encoding="utf-8")
    src = "data:image/svg+xml;base64," + base64.b64encode(svg.encode("utf-8")).decode("ascii")
    context = browser.new_context()
    page = context.new_page()
    try:
        for name, size, ground in (("favicon-48.png", 48, None), ("apple-touch-icon.png", 180, "#F2F4F1")):
            data = page.evaluate(
                """async ([src, size, ground]) => {
                    const img = new Image();
                    img.width = size;
                    img.height = size;
                    img.src = src;
                    await img.decode();
                    const canvas = document.createElement('canvas');
                    canvas.width = size;
                    canvas.height = size;
                    const g = canvas.getContext('2d');
                    if (ground) { g.fillStyle = ground; g.fillRect(0, 0, size, size); }
                    const pad = ground ? size * 0.14 : 0;
                    g.drawImage(img, pad, pad, size - 2 * pad, size - 2 * pad);
                    return canvas.toDataURL('image/png').split(',')[1];
                }""",
                [src, size, ground],
            )
            (SHOTS / name).write_bytes(base64.b64decode(data))
    finally:
        context.close()


def check_no_overflow(page, label, failures):
    overflow = page.evaluate(
        "() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })"
    )
    if overflow["sw"] > overflow["cw"]:
        failures.append(f"{label}: horizontal overflow scrollWidth={overflow['sw']} > clientWidth={overflow['cw']}")


def check_first_cat_pictures(page, label, failures):
    count = page.evaluate(
        "() => { const s = document.querySelector('#gallery .cat-sec'); return s ? s.querySelectorAll('.icon-tile .ic-art svg').length : 0; }"
    )
    if count < 1:
        failures.append(f"{label}: first category has no visible SVG pictures")


def check_throttled_paint(browser, url, label, failures):
    context = browser.new_context(viewport={"width": 1280, "height": 800}, color_scheme="light")
    try:
        page = context.new_page()
        cdp = context.new_cdp_session(page)
        cdp.send("Network.enable")
        cdp.send(
            "Network.emulateNetworkConditions",
            {
                "offline": False,
                "latency": 150,
                "downloadThroughput": 200_000,
                "uploadThroughput": 200_000,
            },
        )
        cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})
        page.goto(url, wait_until="load", timeout=15000)
        ms = page.evaluate(
            """() => new Promise(resolve => {
                const check = () => {
                    const paints = performance.getEntriesByType('paint');
                    const fcp = paints.find(e => e.name === 'first-contentful-paint') || paints[0];
                    if (fcp) return resolve(fcp.startTime);
                    return false;
                };
                if (check() !== false) return;
                const obs = new PerformanceObserver(() => {
                    if (check() !== false) obs.disconnect();
                });
                obs.observe({ type: 'paint', buffered: true });
                setTimeout(() => { obs.disconnect(); resolve(null); }, 8000);
            })"""
        )
        if ms is None:
            failures.append(f"throttled {label}: no paint entry recorded")
        else:
            print(f"throttled {label} first paint: {ms / 1000:.2f} s ({ms:.0f} ms)")
            if ms > 4000:
                failures.append(f"throttled {label}: first paint {ms:.0f} ms exceeds 4000 ms")
    finally:
        context.close()


def check_icons_page(browser, base_url, failures):
    # 1440x900 light + full interactive suite.
    label = "icons-wide-light"
    context, page = open_page(
        browser, f"{base_url}/icons", 1440, 900, "light", failures, label, permissions=["clipboard-read", "clipboard-write"]
    )
    try:
        page.wait_for_timeout(300)
        check_no_overflow(page, label, failures)
        check_first_cat_pictures(page, label, failures)
        page.screenshot(path=str(SHOTS / "icons-wide-light.png"))

        # Search "arrow" gives hits.
        page.locator("#q").fill("arrow")
        page.wait_for_timeout(250)
        if page.locator("#gallery .icon-tile").count() < 1:
            failures.append(f"{label}: search 'arrow' returned no hits")
        page.screenshot(path=str(SHOTS / "icons-search.png"))

        # Search "arow" suggests closest names.
        page.locator("#q").fill("arow")
        page.wait_for_timeout(250)
        if page.locator("#empty-suggest button").count() < 1:
            failures.append(f"{label}: search 'arow' returned no suggestions")

        # Clear search and switch Weight to Bold.
        page.locator("#empty-clear").click()
        page.wait_for_timeout(250)
        before_svg = page.locator("#gallery .icon-tile .ic-art").first.inner_html()
        page.locator('#style-controls label:has(input[name="weight"][value="bold"])').click()
        if not wait_until(
            page,
            "(prev) => { const el = document.querySelector('#gallery .icon-tile .ic-art'); return !!el && el.innerHTML !== prev; }",
            arg=before_svg,
            timeout=6000,
        ):
            failures.append(f"{label}: switching Weight to Bold did not change pictures")

        # Select camera: 16 styles, Copy SVG, URL holds icon=camera and restores it.
        page.locator("#q").fill("camera")
        page.wait_for_timeout(250)
        cam_tile = page.locator('#gallery .icon-tile[data-name="camera"]')
        if cam_tile.count() < 1:
            failures.append(f"{label}: could not find camera tile")
        else:
            cam_tile.click()
            wait_until(page, "() => document.querySelectorAll('#d-styles .d-style-btn').length === 16", timeout=6000)
            if page.locator("#d-styles .d-style-btn").count() != 16:
                failures.append(f"{label}: camera detail does not show 16 style buttons")
            page.evaluate(
                """() => {
                    window.__copied = null;
                    const fn = t => { window.__copied = String(t); return Promise.resolve(); };
                    if (navigator.clipboard) Object.defineProperty(navigator.clipboard, 'writeText', { value: fn, configurable: true });
                    else Object.defineProperty(navigator, 'clipboard', { value: { writeText: fn }, configurable: true });
                }"""
            )
            page.locator("#d-copy").click()
            page.wait_for_timeout(250)
            copied = page.evaluate("() => window.__copied || ''")
            if not (copied.startswith("<svg") and "currentColor" in copied):
                failures.append(f"{label}: Copy SVG gave unexpected text ({copied[:80]!r})")
            if "icon=camera" not in page.url:
                failures.append(f"{label}: address does not hold icon=camera ({page.url})")
            saved_url = page.url
            page.goto(saved_url, wait_until="networkidle")
            if not wait_until(page, "() => document.getElementById('d-name')?.textContent === 'camera'", timeout=6000):
                failures.append(f"{label}: reloading {saved_url} did not restore camera detail")

        # Brands tab shows github on search.
        page.locator("#tab-brands").click()
        page.locator("#q").fill("github")
        page.wait_for_timeout(300)
        if page.locator('#gallery .icon-tile[data-name="github"]').count() < 1:
            failures.append(f"{label}: Brands tab did not show github")

        # Table view at 1440.
        page.locator("#q").fill("")
        page.wait_for_timeout(120)
        page.locator("#tab-icons").click()
        page.locator('#view-controls label:has(input[name="view"][value="table"])').click()
        if not wait_until(page, "() => document.querySelectorAll('#table-body tr.t-row td button svg').length > 0", timeout=6000):
            failures.append(f"{label}: Table view did not populate rows")
        page.screenshot(path=str(SHOTS / "icons-table.png"))
    finally:
        context.close()

    # Additional viewports and colour schemes.
    matrix = (
        ("icons-2537-dark", 2537, 1277, "dark", "icons-2537-dark.png", False),
        ("icons-tablet", 820, 1180, "light", "icons-tablet.png", False),
        ("icons-tablet-dark", 820, 1180, "dark", None, False),
        ("icons-phone-light", 390, 844, "light", "icons-phone-light.png", True),
        ("icons-phone-dark", 390, 844, "dark", "icons-phone-dark.png", False),
        ("icons-small", 320, 568, "light", None, False),
    )
    for m_label, w, h, scheme, shot, open_sheet in matrix:
        context, page = open_page(browser, f"{base_url}/icons", w, h, scheme, failures, m_label)
        try:
            page.wait_for_timeout(250)
            check_no_overflow(page, m_label, failures)
            check_first_cat_pictures(page, m_label, failures)
            if shot:
                page.screenshot(path=str(SHOTS / shot))
            if open_sheet:
                page.locator("#gallery .icon-tile").first.click()
                page.wait_for_timeout(250)
                if not page.evaluate("() => document.getElementById('detail').open && document.getElementById('detail').classList.contains('is-sheet')"):
                    failures.append(f"{m_label}: bottom sheet did not open")
                page.screenshot(path=str(SHOTS / "icons-phone-sheet.png"))
        finally:
            context.close()


def main():
    if not DIST.is_dir():
        raise SystemExit("dist/ is missing; run node site/build.mjs first")

    SHOTS.mkdir(exist_ok=True)
    failures = []
    server, base_url = start_server()

    try:
        # Check unknown path returns 404.
        try:
            with urllib.request.urlopen(f"{base_url}/nope") as res:
                failures.append(f"/nope returned {res.status} instead of 404")
        except urllib.error.HTTPError as err:
            if err.code != 404:
                failures.append(f"/nope returned {err.code} instead of 404")

        with sync_playwright() as pw:
            browser = pw.chromium.launch(channel="chrome")
            try:
                check_icons_page(browser, base_url, failures)
                check_throttled_paint(browser, f"{base_url}/", "/", failures)
                check_throttled_paint(browser, f"{base_url}/icons", "/icons", failures)

                for vp_name, width, height in VIEWPORTS:
                    for scheme in SCHEMES:
                        label = f"{vp_name}-{scheme}"
                        perms = ["clipboard-read", "clipboard-write"] if (vp_name == "wide" and scheme == "light") else None
                        context, page = open_page(browser, f"{base_url}/", width, height, scheme, failures, label, permissions=perms)
                        try:
                            check_h1_visible(page, label, failures)
                            for p in P_VALUES:
                                scroll_scene(page, p)
                                check_scene_caps(page, label, p, p in OVERLAP_P, failures)
                                if p in FLOOR_P:
                                    check_floors_visible(page, label, p, failures)
                                page.screenshot(path=str(SHOTS / f"{label}-p{int(round(p * 100)):03d}.png"))

                            scroll_to_id(page, "assets")
                            page.screenshot(path=str(SHOTS / f"{label}-assets.png"))
                            scroll_to_id(page, "use")
                            page.screenshot(path=str(SHOTS / f"{label}-use.png"))
                            scroll_bottom(page)
                            page.screenshot(path=str(SHOTS / f"{label}-logos.png"))

                            if vp_name == "wide" and scheme == "light":
                                scroll_scene(page, 0.3)
                                fps_scene = measure_fps(page)
                                scroll_to_id(page, "assets")
                                fps_assets = measure_fps(page)
                                print(f"fps: p=0.3 {fps_scene}, #assets {fps_assets}")
                                check_interactions(page, failures)
                        finally:
                            context.close()

                # phone-small (320x568, light).
                context, page = open_page(browser, f"{base_url}/", 320, 568, "light", failures, "phone-small-light")
                try:
                    check_h1_visible(page, "phone-small-light", failures)
                    for p in PHONE_SMALL_P:
                        scroll_scene(page, p)
                        check_scene_caps(page, "phone-small-light", p, p in OVERLAP_P, failures)
                        if p in FLOOR_P:
                            check_floors_visible(page, "phone-small-light", p, failures)
                        if p in PHONE_SMALL_SHOTS:
                            page.screenshot(path=str(SHOTS / f"phone-small-light-p{int(round(p * 100)):03d}.png"))
                finally:
                    context.close()

                # Reduced motion full page shots.
                for vp_name, width, height, scheme in (("wide", 1280, 800, "light"), ("phone", 390, 844, "dark")):
                    label = f"reduced-{vp_name}-{scheme}"
                    context, page = open_page(
                        browser, f"{base_url}/", width, height, scheme, failures, label, reduced_motion="reduce"
                    )
                    try:
                        page.screenshot(path=str(SHOTS / f"{label}.png"), full_page=True)
                    finally:
                        context.close()

                # og.png at 1200x630 light, p = 0.28.
                context, page = open_page(browser, f"{base_url}/", 1200, 630, "light", failures, "og")
                try:
                    scroll_scene(page, 0.28)
                    check_plates_below_header(page, "og", 0.28, failures)
                    page.screenshot(path=str(SHOTS / "og.png"))
                finally:
                    context.close()

                # Full-width checks at 2537x1277 and 1920x1080 + wide-2537-dark screenshots.
                for fw_name, fw_w, fw_h in FULL_WIDTH_VIEWPORTS:
                    label = f"{fw_name}-dark"
                    context, page = open_page(browser, f"{base_url}/", fw_w, fw_h, "dark", failures, label)
                    try:
                        check_h1_visible(page, label, failures)
                        check_full_width_sections(page, label, failures)
                        if fw_name == "wide-2537":
                            scroll_scene(page, 0)
                            check_scene_caps(page, label, 0, False, failures)
                            page.screenshot(path=str(SHOTS / f"{label}-p000.png"))
                            scroll_scene(page, 0.28)
                            check_scene_caps(page, label, 0.28, True, failures)
                            check_floors_visible(page, label, 0.28, failures)
                            page.screenshot(path=str(SHOTS / f"{label}-p028.png"))
                            scroll_to_id(page, "assets")
                            page.screenshot(path=str(SHOTS / f"{label}-assets.png"))
                            scroll_to_id(page, "use")
                            page.screenshot(path=str(SHOTS / f"{label}-use.png"))
                            scroll_bottom(page)
                            page.screenshot(path=str(SHOTS / f"{label}-logos.png"))
                    finally:
                        context.close()

                # Horizontal overflow checks.
                for width, height in OVERFLOW_WIDTHS:
                    label = f"overflow-{width}"
                    context, page = open_page(browser, f"{base_url}/", width, height, "light", failures, label)
                    try:
                        overflow = page.evaluate("() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })")
                        if overflow["sw"] > overflow["cw"]:
                            failures.append(f"horizontal overflow at {width}px: scrollWidth={overflow['sw']} > clientWidth={overflow['cw']}")
                    finally:
                        context.close()

                generate_favicons(browser)
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()

    if failures:
        print("site check failed:", file=sys.stderr)
        for item in failures:
            print(f"- {item}", file=sys.stderr)
        raise SystemExit(1)

    print("site check passed")


if __name__ == "__main__":
    main()
