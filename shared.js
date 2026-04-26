/* shared.js — sidebar, theme toggle, mobile menu */

// ── Active nav link (by filename)
(function () {
  const file = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar-nav a').forEach(a => {
    const href = a.getAttribute('href') || '';
    const linkFile = href.split('#')[0].split('/').pop() || 'index.html';
    if (linkFile === file) a.classList.add('active');
  });
})();

// ── Theme toggle
(function () {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const label = document.getElementById('theme-label');
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.body.classList.add('dark');
    if (icon) icon.className = 'bi bi-sun';
    if (label) label.textContent = 'Light Mode';
  }
  if (btn) {
    btn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      if (icon) icon.className = isDark ? 'bi bi-sun' : 'bi bi-moon';
      if (label) label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    });
  }
})();

// ── Mobile sidebar
(function () {
  const hamburger = document.getElementById('hamburger');
  const sidebar   = document.getElementById('sidebar');
  const overlay   = document.getElementById('overlay');
  if (!hamburger || !sidebar) return;
  const open  = () => { sidebar.classList.add('open'); overlay && overlay.classList.add('show'); };
  const close = () => { sidebar.classList.remove('open'); overlay && overlay.classList.remove('show'); };
  hamburger.addEventListener('click', () => sidebar.classList.contains('open') ? close() : open());
  if (overlay) overlay.addEventListener('click', close);
  sidebar.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
})();

// ── Footer year
(function () {
  const y = document.getElementById('footer-year');
  if (y) y.textContent = new Date().getFullYear();
})();
