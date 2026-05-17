/* page behaviors: copy-to-clipboard, scroll-spy nav, countdowns */
(function () {
  // ── Copy-to-clipboard ────────────────────────────────────────
  const btn = document.getElementById('copy-btn');
  const cmdEl = document.getElementById('cmd-text');
  if (btn && cmdEl) {
    btn.addEventListener('click', async () => {
      const text = cmdEl.innerText.replace(/\s+/g, ' ').trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      btn.classList.add('is-copied');
      const label = btn.querySelector('.copy-label');
      const old = label.textContent;
      label.textContent = 'Copied';
      setTimeout(() => {
        btn.classList.remove('is-copied');
        label.textContent = old;
      }, 1600);
    });
  }

  // ── Scroll-spy nav ───────────────────────────────────────────
  const links = Array.from(document.querySelectorAll('#nav-sections a'));
  const targets = links
    .map(a => document.getElementById(a.dataset.target))
    .filter(Boolean);
  const setActive = (id) => {
    links.forEach(a => a.classList.toggle('is-active', a.dataset.target === id));
  };
  if ('IntersectionObserver' in window && targets.length) {
    const io = new IntersectionObserver(
      (entries) => {
        // pick the one closest to top that is intersecting
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    targets.forEach(t => io.observe(t));
  }

  // ── Countdowns ───────────────────────────────────────────────
  function fmtDelta(ms) {
    if (ms <= 0) return 'Closed';
    const s = Math.floor(ms / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    if (d > 0) return `${d}d ${h}h ${m}m`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  }
  function tick() {
    const now = Date.now();
    document.querySelectorAll('[data-countdown]').forEach(el => {
      const t = Date.parse(el.dataset.countdown);
      if (Number.isFinite(t)) el.textContent = fmtDelta(t - now);
    });
  }
  tick();
  setInterval(tick, 30 * 1000);
})();
