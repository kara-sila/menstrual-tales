import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/inter-tight';
import './style.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { thesis, references, chapters } from './content.js';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = window.matchMedia('(pointer: coarse)').matches;

/* ───────────────────────── helpers ───────────────────────── */

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const slug = (n) => 's-' + n.replace(/\./g, '-');
const CITE = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;

function refKeys(str) {
  return str.split(',').map((k) => k.trim()).filter(Boolean);
}

// all subsections, flattened, in reading order
function flatSections() {
  const out = [];
  for (const ch of chapters) {
    for (const s of ch.sections) {
      out.push({ ...s, chapter: ch.n });
      for (const c of s.children || []) out.push({ ...c, chapter: ch.n, parent: s.n });
    }
  }
  return out;
}

function refsIn(section) {
  const keys = [];
  for (const p of section.text || []) {
    for (const m of p.matchAll(CITE)) {
      for (const k of refKeys(m[2])) if (!keys.includes(k)) keys.push(k);
    }
  }
  return keys;
}

function renderParagraph(p) {
  let html = '';
  let last = 0;
  for (const m of p.matchAll(CITE)) {
    html += esc(p.slice(last, m.index));
    const keys = refKeys(m[2]).filter((k) => references[k]);
    const label = keys.map((k) => references[k].cite).join('; ');
    html += `<span class="cite" tabindex="0" data-refs="${esc(keys.join(','))}" aria-label="${esc(m[1])}, cited: ${esc(label)}">${esc(m[1])}</span>`;
    last = m.index + m[0].length;
  }
  html += esc(p.slice(last));
  return `<p>${html}</p>`;
}

function refTitle(r) {
  return r.title ? esc(r.title) : '<span class="todo">Add title</span>';
}

/* ───────────────────────── sections ───────────────────────── */

function hero() {
  return `
  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="hero__grid" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="label hero__status"><span class="dot" aria-hidden="true"></span>${esc(thesis.status)}</p>
    <h1 class="hero__title" id="hero-title">
      <span class="line"><span>Menstrual</span></span>
      <span class="line"><span><em>Tales</em></span></span>
    </h1>
    <p class="label hero__cue" aria-hidden="true">Scroll</p>
  </section>`;
}

function bet() {
  const words = thesis.bet.split(' ').map((w) => `<span class="w">${esc(w)}</span>`).join(' ');
  return `
  <section class="bet" aria-labelledby="bet-label">
    <p class="label" id="bet-label">The bet</p>
    <p class="bet__text">${words}</p>
  </section>`;
}

function framework() {
  const cards = chapters
    .map(
      (ch) => `
    <li class="pillar reveal">
      <a href="#ch-${ch.n}">
        <span class="pillar__n">${ch.n}</span>
        <h3 class="pillar__title">${esc(ch.title)}</h3>
        <ul class="pillar__subs">
          ${ch.sections.map((s) => `<li><span>${s.n}</span>${esc(s.title)}</li>`).join('')}
        </ul>
        <span class="pillar__go label">Read chapter <span aria-hidden="true">→</span></span>
      </a>
    </li>`
    )
    .join('');
  return `
  <section class="framework light" id="framework" aria-labelledby="fw-h">
    <header class="section-head reveal">
      <p class="label">Conceptual framework</p>
      <h2 id="fw-h">Four pillars</h2>
    </header>
    <ol class="pillars">${cards}</ol>
  </section>`;
}

function imageSlot(img) {
  if (!img) return '';
  if (img.src) {
    return `<figure class="figure"><img src="${esc(img.src)}" alt="${esc(img.alt || '')}" loading="lazy" decoding="async" /></figure>`;
  }
  return `<figure class="figure figure--empty" aria-label="Image placeholder"><span class="label">Image placeholder</span><span>${esc(img.hint || 'Add an image in content.js')}</span></figure>`;
}

function body(sec) {
  if (!sec.text || !sec.text.length) {
    return `<p class="pending"><span class="label">Writing in progress</span></p>`;
  }
  const keys = refsIn(sec).filter((k) => references[k]);
  const list = keys.length
    ? `<div class="refs">
        <p class="label">References</p>
        <ul>${keys
          .map(
            (k) =>
              `<li data-ref="${k}"><span class="refs__cite">${esc(references[k].cite)}</span><span class="refs__title">${refTitle(references[k])}</span></li>`
          )
          .join('')}</ul>
      </div>`
    : '';
  return `<div class="prose">${sec.text.map(renderParagraph).join('')}</div>${list}`;
}

function sub(sec, level) {
  const H = level === 3 ? 'h3' : 'h4';
  const kids = (sec.children || []).map((c) => sub(c, 4)).join('');
  return `
  <article class="sub sub--l${level}" id="${slug(sec.n)}" aria-labelledby="${slug(sec.n)}-h">
    <div class="sub__head reveal">
      <span class="sub__n">${sec.n}</span>
      <${H} id="${slug(sec.n)}-h">${esc(sec.title)}</${H}>
    </div>
    <div class="sub__body reveal">${body(sec)}${imageSlot(sec.image)}</div>
    ${kids ? `<div class="sub__children">${kids}</div>` : ''}
  </article>`;
}

function chapterSections() {
  return `
  <div id="chapters">
  ${chapters
    .map(
      (ch) => `
    <section class="chapter light" id="ch-${ch.n}" aria-labelledby="ch-${ch.n}-h">
      <div class="chapter__head">
        <div class="chapter__pin">
          <p class="label">Chapter ${ch.n}</p>
          <span class="chapter__n" aria-hidden="true">${ch.n}</span>
          <h2 id="ch-${ch.n}-h">${esc(ch.title)}</h2>
        </div>
      </div>
      <div class="chapter__body">
        ${ch.sections.map((s) => sub(s, 3)).join('')}
      </div>
    </section>`
    )
    .join('')}
  </div>`;
}

function connections() {
  const secs = flatSections();
  const keys = Object.keys(references);
  const used = Object.fromEntries(secs.map((s) => [s.n, refsIn(s)]));
  const head = secs
    .map((s) => `<th scope="col"><a href="#${slug(s.n)}" title="${esc(s.title)}">${s.n}</a></th>`)
    .join('');
  const rows = keys
    .map((k) => {
      const cells = secs
        .map((s) =>
          used[s.n].includes(k)
            ? `<td class="on"><span class="node" aria-label="Cited in ${s.n}"></span></td>`
            : '<td><span class="sr">—</span></td>'
        )
        .join('');
      return `<tr><th scope="row">${esc(references[k].cite)}</th>${cells}</tr>`;
    })
    .join('');

  return `
  <section class="connections" id="connections" aria-labelledby="cx-h">
    <header class="section-head reveal">
      <p class="label">References × chapters</p>
      <h2 id="cx-h">Connections</h2>
      <p class="section-head__note">Each dot is a place where a reference supports the writing. The grid fills in as the writing grows.</p>
    </header>
    <div class="matrix reveal" tabindex="0" role="region" aria-label="Connections grid, scrolls sideways">
      <table>
        <thead><tr><th scope="col"><span class="sr">Reference</span></th>${head}</tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </section>`;
}

function now() {
  const secs = flatSections();
  const written = secs.filter((s) => s.text && s.text.length).length;
  const refCount = Object.keys(references).length;
  const steps = thesis.nextSteps.length
    ? `<ul class="steps">${thesis.nextSteps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`
    : `<p class="pending"><span class="label">Next steps: add them in content.js</span></p>`;
  return `
  <section class="now light" id="now" aria-labelledby="now-h">
    <header class="section-head reveal">
      <p class="label">Where I am now</p>
      <h2 id="now-h">${esc(thesis.stage)}</h2>
      <p class="section-head__note">${esc(thesis.stageNote)}</p>
    </header>
    <dl class="tally reveal">
      <div><dt>Subchapters with writing</dt><dd>${written}<span>/${secs.length}</span></dd></div>
      <div><dt>References gathered</dt><dd>${refCount}</dd></div>
      <div><dt>Chapters</dt><dd>${chapters.length}</dd></div>
    </dl>
    <div class="reveal">${steps}</div>
  </section>
  <footer class="foot light">
    <span>${esc(thesis.title)}</span>
    <span class="label">${esc(thesis.status)}</span>
  </footer>`;
}

document.getElementById('app').innerHTML =
  hero() + bet() + framework() + chapterSections() + connections() + now();

/* ───────────────────────── citations ───────────────────────── */

const card = document.getElementById('cite-card');
let activeCite = null;

function setRelated(keys, on) {
  for (const k of keys) {
    document.querySelectorAll(`.refs li[data-ref="${k}"]`).forEach((li) => li.classList.toggle('is-on', on));
  }
}

function showCard(el) {
  if (activeCite && activeCite !== el) hideCard();
  activeCite = el;
  const keys = el.dataset.refs.split(',');
  card.innerHTML = keys
    .map((k) => {
      const r = references[k];
      return `<div class="cite-card__item">
        <p class="cite-card__cite">${esc(r.cite)}</p>
        <p class="cite-card__title">${refTitle(r)}</p>
        ${r.source ? `<p class="cite-card__src">${esc(r.source)}</p>` : ''}
      </div>`;
    })
    .join('');
  card.hidden = false;
  el.classList.add('is-on');
  setRelated(keys, true);

  const rect = el.getClientRects();
  const box = rect[rect.length - 1] || el.getBoundingClientRect();
  const cw = card.offsetWidth;
  const ch = card.offsetHeight;
  let x = Math.min(Math.max(12, box.left), window.innerWidth - cw - 12);
  let y = box.bottom + 10;
  if (y + ch > window.innerHeight - 12) y = Math.max(12, el.getClientRects()[0].top - ch - 10);
  card.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  card.classList.remove('is-in');
  void card.offsetWidth;
  card.classList.add('is-in');
}

function hideCard() {
  if (!activeCite) return;
  activeCite.classList.remove('is-on');
  setRelated(activeCite.dataset.refs.split(','), false);
  activeCite = null;
  card.hidden = true;
  card.classList.remove('is-in');
}

document.querySelectorAll('.cite').forEach((el) => {
  el.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && showCard(el));
  el.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && hideCard());
  el.addEventListener('focus', () => showCard(el));
  el.addEventListener('blur', hideCard);
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    activeCite === el && document.activeElement !== el ? hideCard() : showCard(el);
  });
});
document.addEventListener('click', hideCard);
document.addEventListener('keydown', (e) => e.key === 'Escape' && hideCard());
window.addEventListener('scroll', hideCard, { passive: true });

// hovering a reference in the list lights up the words it supports
document.querySelectorAll('.refs li[data-ref]').forEach((li) => {
  const k = li.dataset.ref;
  const spans = () =>
    [...li.closest('.sub__body').querySelectorAll('.cite')].filter((s) => s.dataset.refs.split(',').includes(k));
  li.addEventListener('pointerenter', () => {
    li.classList.add('is-on');
    spans().forEach((s) => s.classList.add('is-on'));
  });
  li.addEventListener('pointerleave', () => {
    li.classList.remove('is-on');
    spans().forEach((s) => s.classList.remove('is-on'));
  });
});

/* ───────────────────────── scroll & motion ───────────────────────── */

let smoother = null;
if (!reducedMotion && !coarse) {
  smoother = ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 1.1,
    smoothTouch: 0,
  });
  smoother.content().addEventListener('scroll', hideCard);
  ScrollTrigger.addEventListener('scrollStart', hideCard);
}
document.documentElement.classList.toggle('is-smooth', !!smoother);

// in-page links go through the smoother so they glide instead of jump
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id === '#top' ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (smoother) smoother.scrollTo(id === '#top' ? 0 : target, true, 'top 72px');
    else (id === '#top' ? window.scrollTo({ top: 0 }) : target.scrollIntoView());
    history.replaceState(null, '', id);
    if (id !== '#top') {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
});

// hero: scattered tales gather into a ring as you scroll into "the bet"
const canvas = document.querySelector('.hero-canvas');
// three.js loads after the page is readable, so the text never waits for it
import('./hero.js').then(({ createHero }) => {
  const scene = createHero(canvas, { reducedMotion });
  if (!scene) return canvas.remove();
  if (!reducedMotion) gsap.from(canvas, { opacity: 0, duration: 1.6, ease: 'power2.out' });
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    endTrigger: '.bet',
    end: 'center center',
    onUpdate: (st) => !reducedMotion && scene.setProgress(st.progress),
  });
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top bottom',
    endTrigger: '.bet',
    end: 'bottom top',
    onToggle: (st) => scene.setActive(st.isActive),
  });
  if (!reducedMotion) scene.setActive(true);
  gsap.fromTo(
    canvas,
    { autoAlpha: 1 },
    {
      autoAlpha: 0,
      ease: 'none',
      scrollTrigger: { trigger: '.bet', start: 'bottom 85%', end: 'bottom 15%', scrub: true },
    }
  );
});

// chapter titles stay with you while you read (wide screens)
ScrollTrigger.matchMedia({
  '(min-width: 900px)': () => {
    document.querySelectorAll('.chapter').forEach((ch) => {
      const pin = ch.querySelector('.chapter__pin');
      ScrollTrigger.create({
        trigger: ch,
        pin,
        start: 'top 96px',
        end: () => `bottom ${96 + pin.offsetHeight + 48}px`,
        pinSpacing: false,
      });
    });
  },
});

if (!reducedMotion) {
  // hero title: lines rise once on load
  gsap.from('.hero__title .line > span', {
    yPercent: 110,
    duration: 1.4,
    ease: 'expo.out',
    stagger: 0.12,
    delay: 0.15,
  });
  gsap.from('.hero__status, .hero__cue', { autoAlpha: 0, duration: 1.2, delay: 0.7, ease: 'power2.out' });

  // the bet: words darken into place as you read down
  gsap.fromTo(
    '.bet__text .w',
    { opacity: 0.18 },
    {
      opacity: 1,
      ease: 'none',
      stagger: 0.08,
      scrollTrigger: { trigger: '.bet__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
    }
  );

  // everything else: a quiet fade-up, once
  gsap.set('.reveal', { autoAlpha: 0, y: 24 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    once: true,
    onEnter: (els) =>
      gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  });
}

// fonts can change heights; re-measure after they load
document.fonts?.ready.then(() => ScrollTrigger.refresh());
