document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.mark');
  let module, start, last, moved;
  function load() {
    return module ??= import('/pattern.js?v=fold').then(m => m.setup(button)).catch(() => {
      module = null;
      button.title = 'Could not load patterns. Tap to retry.';
      return null;
    });
  }
  button.disabled = false;
  button.onclick = event => {
    if (!event.detail || !moved) load().then(p => p?.change(1));
  };
  button.onkeydown = event => {
    const steps = { ArrowLeft: -1, ArrowRight: 1, Escape: 0 };
    if (Object.hasOwn(steps, event.key)) {
      event.preventDefault();
      load().then(p => p?.change(steps[event.key]));
    }
  };
  button.onpointerdown = event => {
    if (!event.isPrimary || event.button) return;
    button.setPointerCapture(event.pointerId);
    start = last = event.clientX;
    moved = false;
    load();
  };
  button.onpointermove = event => {
    if (!button.hasPointerCapture(event.pointerId)) return;
    if (!moved && Math.abs(event.clientX - start) < 5) return;
    moved = true;
    const delta = (event.clientX - last) * 2 * Math.PI / button.offsetWidth;
    last = event.clientX;
    load().then(p => p?.drag(delta));
  };
});
