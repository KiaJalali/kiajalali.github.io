(() => {
  const root = document.documentElement;
  const key = 'kia-theme';
  function apply(value) {
    const dark = value !== 'light';
    root.dataset.theme = dark ? 'dark' : 'light';
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const next = dark ? 'Light' : 'Dark';
    button.hidden = false;
    button.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    document.getElementById('label').textContent = next;
  }
  try { apply(localStorage.getItem(key)); } catch { apply(null); }
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    document.getElementById('theme-toggle').onclick = () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
    };
  });
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) apply(e.newValue);
  });
})();
