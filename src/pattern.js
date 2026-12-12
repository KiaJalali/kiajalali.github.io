import { ellipse, count } from '../.build/curve.cjs';

export function setup(button) {
  const svg = button.querySelector('svg');
  const names = ['Fold', 'Bloom', 'Trefoil', 'Orbit', 'Iris'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, phase = 0, animation;
  const nodes = Array.from({ length: count }, () => document.createElementNS(svg.namespaceURI, 'ellipse'));
  const frame = () => nodes.map((_, i) => ellipse(index, phase, i));
  let current = frame();

  function draw(points) {
    current = points;
    points.forEach(([x, y, rx, ry, angle], i) => {
      nodes[i].setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + angle + ')');
      nodes[i].setAttribute('rx', rx);
      nodes[i].setAttribute('ry', ry);
    });
  }
  draw(current);
  svg.replaceChildren(...nodes);

  function change(step) {
    cancelAnimationFrame(animation);
    index = step ? (index + step + names.length) % names.length : 0;
    phase = 0;
    button.setAttribute('aria-label', names[index] + '. Change pattern. Drag to reshape, Escape to reset.');
    const start = current, end = frame(), time = performance.now();
    if (reduced.matches) return draw(end);
    function tick(now) {
      const t = Math.min(1, Math.max(0, now - time) / 480);
      const k = t * t * (3 - 2 * t);
      draw(start.map((row, i) => row.map((v, j) => v + (end[i][j] - v) * k)));
      if (t < 1) animation = requestAnimationFrame(tick);
    }
    animation = requestAnimationFrame(tick);
  }

  function drag(delta) {
    phase += delta;
    cancelAnimationFrame(animation);
    animation = requestAnimationFrame(() => draw(frame()));
  }
  return { change, drag };
}
