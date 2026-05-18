export function initPage(): void {
  // copy-to-clipboard
  const btn = document.getElementById('copy-btn') as HTMLButtonElement | null;
  const cmdEl = document.getElementById('cmd-text') as HTMLElement | null;
  if (btn && cmdEl) {
    btn.addEventListener('click', async () => {
      const text = cmdEl.innerText.replace(/\s+/g, ' ').trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      btn.classList.add('is-copied');
      const label = btn.querySelector('.copy-label') as HTMLElement | null;
      if (!label) return;
      const old = label.textContent ?? 'Copy';
      label.textContent = 'Copied';
      setTimeout(() => {
        btn.classList.remove('is-copied');
        label.textContent = old;
      }, 1600);
    });
  }

  // scroll-spy nav
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('#nav-sections a')
  );
  const targets = links
    .map(a => document.getElementById(a.dataset['target'] ?? ''))
    .filter((el): el is HTMLElement => el !== null);

  const setActive = (id: string) => {
    links.forEach(a =>
      a.classList.toggle('is-active', a.dataset['target'] === id)
    );
  };

  if ('IntersectionObserver' in window && targets.length) {
    const io = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort(
            (a, b) =>
              a.target.getBoundingClientRect().top -
              b.target.getBoundingClientRect().top
          );
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    targets.forEach(t => io.observe(t));
  }

  // countdowns
  function fmtDelta(ms: number): string {
    if (ms <= 0) return 'Closed';
    const s = Math.floor(ms / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    if (d > 0) return `${d}d ${h}h ${m}m`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  }

  function tick(): void {
    const now = Date.now();
    document.querySelectorAll<HTMLElement>('[data-countdown]').forEach(el => {
      const t = Date.parse(el.dataset['countdown'] ?? '');
      if (Number.isFinite(t)) el.textContent = fmtDelta(t - now);
    });
  }

  tick();
  setInterval(tick, 30 * 1000);
}
