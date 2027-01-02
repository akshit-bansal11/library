/* Theme switch, shared by every page (house rule UX-D70): the new theme grows as one hard circle out of the button.
   Instant with reduced motion, without support, and when the system made the change. */
{
  const REVEAL_MS = 300;
  const GROUND = { light: '#F2F4F1', dark: '#17181A' };
  const page = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const current = () => page.dataset.theme || (systemDark.matches ? 'dark' : 'light');

  const sync = () => {
    if (btn) btn.setAttribute('aria-pressed', String(current() === 'dark'));
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.content = GROUND[current()];
    page.dispatchEvent(new Event('themechange'));
  };

  const apply = next => {
    page.classList.add('theme-switching');
    page.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private mode or blocked storage: the choice lasts for this page only.
    }
    sync();
    void page.offsetWidth; // settle the new colours while transitions are off
    page.classList.remove('theme-switching');
  };

  if (btn) {
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      if (!document.startViewTransition || still.matches) {
        apply(next);
        return;
      }
      const box = btn.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(() => apply(next)).ready.then(() => {
        page.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: REVEAL_MS, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'both', pseudoElement: '::view-transition-new(root)' }
        );
      }, () => {
        // Skipped by a second click or a hidden tab: the theme is applied all the same.
      });
    });
  }
  systemDark.addEventListener('change', sync);
  sync();
}
