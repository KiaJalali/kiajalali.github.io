import curve from '../.build/curve.cjs';
import Vdom from '../vendor/virtualdom.cjs';

function h(tag, attributes, ...children) {
  return new Vdom.VNode(tag, { attributes }, children.flat().map(child =>
    typeof child === 'string' ? new Vdom.VText(child) : child));
}

const email = 'kia.jjalali@gmail.com';
const github = 'https://github.com/KiaJalali';
const linkedin = 'https://www.linkedin.com/in/kiajalali';
const work = [
  ['Google', 'YouTube', '2026–present'],
  ['Bloomberg', 'Core Data', '2026'],
  ['Snap', 'Ad attribution', '2025'],
  ['DRW', 'Research infrastructure', '2024'],
  ['Amazon', 'Alexa and AWS', 'Internships'],
  ['SAP', 'Internal tools', 'Internship'],
];

// Render the first frame from the same geometry used for dragging.
function mark() {
  const lines = Array.from({ length: curve.count }, (_, i) => {
    const [x, y, , , angle] = curve.ellipse(0, 0, i);
    return h('use', { href: '#line', transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})` });
  });
  const [, , rx, ry] = curve.ellipse(0, 0, 0);
  return h('button', { class: 'mark', type: 'button', disabled: '',
    title: 'Tap to change · Drag to reshape', 'aria-label': 'Fold. Change pattern. Drag to reshape, Escape to reset.' },
    h('svg', { viewBox: '-110 -110 220 220', fill: 'none', stroke: 'currentColor',
      'stroke-width': '1', 'aria-hidden': 'true' },
      h('defs', {}, h('ellipse', { id: 'line', rx, ry })), lines));
}

function link(href, label) {
  return h('a', { href }, label, h('svg', {
    'aria-hidden': 'true', width: '10', height: '10', viewBox: '0 0 10 10'
  }, h('path', { d: 'M1 9 9 1M2 1H9V8', stroke: 'currentColor', fill: 'none', 'stroke-width': '1.25' })));
}

function intro(title, description, ...links) {
  return h('header', {}, mark(), h('h1', {}, title), h('p', {}, description),
    h('nav', { 'aria-label': 'Links' }, links));
}

function row([company, team, period]) {
  return h('li', {}, h('strong', {}, company), h('span', {}, team), h('small', {}, period));
}

const back = () => h('a', { href: '/' }, '← Kia Jalali');
export const pages = [
  {
    path: '/', title: 'Kia Jalali', description: 'Software engineer on YouTube at Google.',
    content: [
      intro('Kia Jalali', 'I’m a software engineer on YouTube at Google.',
        link('mailto:' + email, 'Email'), link(github, 'GitHub'), link(linkedin, 'LinkedIn'),
        h('a', { href: '/contact/' }, 'Résumé')),
      h('section', { id: 'work' }, h('h2', {}, 'Experience'), h('ul', {}, work.map(row))),
      h('section', {}, h('h2', {}, 'Education'),
        h('p', {}, h('strong', {}, 'Simon Fraser University'), ' ', h('span', {}, 'Computer science')))
    ]
  },
  {
    path: '/contact/', title: 'Résumé — Kia Jalali', description: 'Request a copy of Kia Jalali’s résumé.',
    content: [intro('Résumé', ['Email me at ', h('a', { href: 'mailto:' + email + '?subject=Resume' }, email),
      ' and I’ll send you a copy of my résumé.'], back())]
  },
  {
    path: '/404.html', title: 'Page not found — Kia Jalali', description: 'Page not found.',
    content: [intro('404', 'There’s no page at this address.', back())]
  }
];

const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: 'Kia Jalali',
  url: 'https://kiajalali.com', email, jobTitle: 'Software Engineer',
  worksFor: { '@type': 'Organization', name: 'Google' },
  alumniOf: { '@type': 'EducationalOrganization', name: 'Simon Fraser University' },
  sameAs: [linkedin, github]
};

export function view({ path, title, description, content }, css, script) {
  const url = person.url + path;
  return h('html', { lang: 'en' },
    h('head', {},
      h('meta', { charset: 'utf-8' }),
      h('meta', { name: 'viewport', content: 'width=device-width,initial-scale=1' }),
      h('title', {}, title), h('meta', { name: 'description', content: description }),
      h('link', { rel: 'canonical', href: url }), h('link', { rel: 'icon', href: '/favicon.svg?v=fold' }),
      Object.entries({ title, description, url, type: 'website', site_name: person.name })
        .map(([key, value]) => h('meta', { property: 'og:' + key, content: value })),
      h('meta', { name: 'twitter:card', content: 'summary' }),
      h('script', { type: 'application/ld+json' }, JSON.stringify(person)),
      h('style', {}, css), h('script', {}, script)),
    h('body', {}, h('main', {}, content),
      h('footer', {}, h('button', { id: 'theme-toggle', type: 'button', hidden: '' },
        h('span', { 'aria-hidden': 'true' }, '◐'), h('span', { id: 'label' }, 'Theme')))));
}
