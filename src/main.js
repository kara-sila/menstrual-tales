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
document.documentElement.classList.toggle('no-motion', reducedMotion);

/* ───────────────────────── helpers ───────────────────────── */

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const slug = (n) => 's-' + n.replace(/\./g, '-');
const CITE = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;

const refKeys = (str) =>
  str
    .split(',')
    .map((k) => k.trim())
    .filter((k) => references[k]);

const hasText = (s) => !!(s.text && s.text.length);

// all subsections, flattened, in reading order
function flatSections() {
  const out = [];
  for (const ch of chapters) {
    for (const s of ch.sections) {
      out.push({ ...s, chapter: ch.n, level: 3 });
      for (const c of s.children || []) out.push({ ...c, chapter: ch.n, parent: s.n, level: 4 });
    }
  }
  return out;
}
const allSections = flatSections();

function refsIn(section) {
  const keys = [];
  for (const p of section.text || []) {
    for (const m of p.matchAll(CITE)) {
      for (const k of refKeys(m[2])) if (!keys.includes(k)) keys.push(k);
    }
  }
  return keys;
}

const refId = (secN, key) => `ref-${secN.replace(/\./g, '-')}-${key}`;

function renderParagraph(p, secN) {
  let html = '';
  let last = 0;
  for (const m of p.matchAll(CITE)) {
    html += esc(p.slice(last, m.index));
    const keys = refKeys(m[2]);
    const label = keys.map((k) => references[k].cite).join('; ');
    // a real link to the reference entry; the hover card is an enhancement
    html += `<a class="cite" href="#${refId(secN, keys[0])}" data-refs="${esc(keys.join(','))}" aria-describedby="cite-card">${esc(m[1])}<span class="sr"> (source: ${esc(label)})</span></a>`;
    last = m.index + m[0].length;
  }
  html += esc(p.slice(last));
  return `<p>${html}</p>`;
}

const refTitle = (r) => (r.title ? esc(r.title) : '<span class="todo">Add title</span>');

/* ───────────────────────── sections ───────────────────────── */

function hero() {
  const by = thesis.author ? `<p class="hero__by">${esc(thesis.author)}</p>` : '';
  return `
  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="hero__grid" aria-hidden="true"><i></i><i></i><i></i></div>
    <h1 class="hero__title" id="hero-title">
      <span class="line"><span>Menstrual</span></span>
      <span class="line"><span><em>Tales</em></span></span>
    </h1>
    <div class="hero__foot">${by}<p class="label hero__cue" aria-hidden="true">Scroll</p></div>
  </section>`;
}

function bet() {
  const words = thesis.bet
    .split(' ')
    .map((w) => `<span class="w">${esc(w)}</span>`)
    .join(' ');
  return `
  <section class="bet" aria-labelledby="bet-h">
    <h2 class="sr" id="bet-h">The bet</h2>
    <p class="bet__text">${words}</p>
  </section>`;
}

function chaptersIndex() {
  const rows = chapters
    .map((ch) => {
      const secs = allSections.filter((s) => s.chapter === ch.n);
      const written = secs.filter(hasText).length;
      const first = ch.sections[0].n;
      const last = ch.sections[ch.sections.length - 1].n;
      return `
      <li>
        <a href="#ch-${ch.n}">
          <span class="index__n">${ch.n}</span>
          <span class="index__t">${esc(ch.title)}</span>
          <span class="index__meta"><span>${first} — ${last}</span><span>${written} of ${secs.length} drafted</span></span>
        </a>
      </li>`;
    })
    .join('');
  return `
  <section class="index light" id="index" aria-labelledby="index-h">
    <header class="section-head">
      <h2 id="index-h">Four chapters</h2>
      <p class="section-head__note">The conceptual framework, chapter by chapter. In the writing below, highlighted phrases open their sources: hover, tap or tab to them.</p>
    </header>
    <ol class="index__list">${rows}</ol>
  </section>`;
}

function imageSlot(img) {
  if (!img) return '';
  if (img.src) {
    return `<figure class="figure"><img src="${esc(img.src)}" alt="${esc(img.alt || '')}" loading="lazy" decoding="async" /></figure>`;
  }
  return `<figure class="figure figure--empty"><span class="label">Image placeholder</span><span>${esc(img.hint || 'Add an image in content.js')}</span></figure>`;
}

function content(sec) {
  const keys = refsIn(sec);
  const H = `h${sec.level + 2}`;
  const list = keys.length
    ? `<div class="refs">
        <${H} class="label">References</${H}>
        <ul>${keys
          .map(
            (k) =>
              `<li id="${refId(sec.n, k)}" data-ref="${k}" tabindex="0"><span class="refs__cite">${esc(references[k].cite)}</span><span class="refs__title">${refTitle(references[k])}</span></li>`
          )
          .join('')}</ul>
      </div>`
    : '';
  return `<div class="node__content"><div class="prose">${sec.text.map((p) => renderParagraph(p, sec.n)).join('')}</div>${list}</div>`;
}

// one point on the timeline
function node(sec) {
  const H = sec.level === 3 ? 'h3' : 'h4';
  const written = hasText(sec);
  const hasKids = (sec.children || []).length > 0;
  const empty = !written && !hasKids;
  return `
  <article class="node node--l${sec.level}${written ? '' : ' node--empty'}" id="${slug(sec.n)}" aria-labelledby="${slug(sec.n)}-h">
    <span class="node__n" aria-hidden="true">${sec.n}</span>
    <span class="node__dot" aria-hidden="true"></span>
    <div class="node__body">
      <div class="node__head">
        <${H} id="${slug(sec.n)}-h"><span class="sr">${sec.n} </span>${esc(sec.title)}</${H}>
        ${empty ? '<span class="tag">In progress</span>' : ''}
      </div>
      ${written ? content(sec) : ''}
      ${imageSlot(sec.image)}
    </div>
  </article>`;
}

function timeline() {
  return `
  <div id="chapters">
  ${chapters
    .map((ch, i) => {
      const dark = i % 2 === 1;
      const secs = allSections.filter((s) => s.chapter === ch.n);
      return `
    <section class="chapter${dark ? ' chapter--dark' : ' light'}" id="ch-${ch.n}" data-n="${ch.n}" data-title="${esc(ch.title)}" aria-labelledby="ch-${ch.n}-h">
      <span class="tl-line" aria-hidden="true"></span>
      <span class="tl-progress" aria-hidden="true"></span>
      <div class="tl-head">
        <span class="tl-num" aria-hidden="true">${ch.n}</span>
        <span class="tl-dot" aria-hidden="true"></span>
        <h2 id="ch-${ch.n}-h"><span class="sr">Chapter ${ch.n}: </span>${esc(ch.title)}</h2>
      </div>
      <div class="tl-rows">${secs.map(node).join('')}</div>
    </section>`;
    })
    .join('')}
  </div>`;
}

function connections() {
  const keys = Object.keys(references);
  const used = Object.fromEntries(allSections.map((s) => [s.n, refsIn(s)]));

  const groups = chapters
    .map((ch) => {
      const span = allSections.filter((s) => s.chapter === ch.n).length;
      return `<th scope="colgroup" colspan="${span}" class="grp"><a href="#ch-${ch.n}" title="${esc(ch.title)}" aria-label="Chapter ${ch.n}: ${esc(ch.title)}">Chapter ${ch.n}</a></th>`;
    })
    .join('');
  const head = allSections
    .map(
      (s) =>
        `<th scope="col"><a href="#${slug(s.n)}" title="${esc(s.title)}" aria-label="${s.n} ${esc(s.title)}">${s.n}</a></th>`
    )
    .join('');
  const rows = keys
    .map((k) => {
      const cells = allSections
        .map((s) =>
          used[s.n].includes(k)
            ? `<td class="on"><span class="node-dot"></span><span class="sr">Cited in ${s.n}</span></td>`
            : '<td></td>'
        )
        .join('');
      return `<tr><th scope="row">${esc(references[k].cite)}</th>${cells}</tr>`;
    })
    .join('');

  // the same data as a list, for narrow screens
  const list = keys
    .map((k) => {
      const where = allSections.filter((s) => used[s.n].includes(k));
      return `<li><span>${esc(references[k].cite)}</span><span class="cx-list__to">${
        where.length
          ? where.map((s) => `<a href="#${slug(s.n)}">${s.n} ${esc(s.title)}</a>`).join('')
          : '<span class="todo">Not cited yet</span>'
      }</span></li>`;
    })
    .join('');

  return `
  <section class="connections" id="connections" aria-labelledby="cx-h">
    <header class="section-head">
      <h2 id="cx-h">Connections</h2>
      <p class="section-head__note">Each dot is a place where a reference supports the writing. The grid fills in as the writing grows.</p>
    </header>
    <div class="matrix" tabindex="0" role="region" aria-label="Connections grid, scrolls sideways">
      <table>
        <thead>
          <tr><td></td>${groups}</tr>
          <tr><th scope="col"><span class="sr">Reference</span></th>${head}</tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <ul class="cx-list">${list}</ul>
  </section>`;
}

function now() {
  const drafted = allSections.filter(hasText);
  const refCount = Object.keys(references).length;
  const updated = thesis.updated ? ` Last updated ${esc(thesis.updated)}.` : '';
  const steps = thesis.nextSteps.length
    ? `<h3 class="label">Next steps</h3><ul class="steps">${thesis.nextSteps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`
    : '';
  return `
  <section class="now light" id="now" aria-labelledby="now-h">
    <header class="section-head">
      <h2 id="now-h">Where I am now</h2>
    </header>
    <div class="now__grid">
      <p class="now__lead">
        <strong>${esc(thesis.stage)}.</strong> ${esc(thesis.stageNote)}
        So far ${drafted.length} of ${allSections.length} subchapters are drafted and ${refCount} references are gathered.${updated}
      </p>
      <div class="now__side">
        ${
          drafted.length
            ? `<h3 class="label">Read the draft</h3><ul class="drafts">${drafted
                .map((s) => `<li><a href="#${slug(s.n)}"><span>${s.n}</span>${esc(s.title)}<span aria-hidden="true">→</span></a></li>`)
                .join('')}</ul>`
            : ''
        }
        ${steps}
      </div>
    </div>
  </section>`;
}

function footer() {
  return `
    <span>${esc(thesis.title)}${thesis.author ? ` · ${esc(thesis.author)}` : ''}</span>
    <span class="label">${esc(thesis.status)}</span>`;
}

document.querySelector('.nav__status').textContent = thesis.status;
document.getElementById('app').innerHTML = hero() + bet() + chaptersIndex() + timeline() + connections() + now();
document.getElementById('foot').innerHTML = footer();

/* ───────────────────────── citations ───────────────────────── */

const card = document.getElementById('cite-card');
let activeCite = null;
let openedBy = null; // 'pointer' | 'focus' | 'tap'

function setRelated(el, keys, on) {
  const scope = el.closest('.node__content');
  for (const k of keys) {
    scope.querySelectorAll(`.refs li[data-ref="${k}"]`).forEach((li) => li.classList.toggle('is-on', on));
  }
}

function placeCard(el) {
  const rects = el.getClientRects();
  const box = rects[rects.length - 1] || el.getBoundingClientRect();
  const cw = card.offsetWidth;
  const ch = card.offsetHeight;
  const x = Math.min(Math.max(12, box.left), window.innerWidth - cw - 12);
  let y = box.bottom + 10;
  if (y + ch > window.innerHeight - 12) y = Math.max(12, rects[0].top - ch - 10);
  card.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
}

function showCard(el, source) {
  if (activeCite && activeCite !== el) hideCard();
  const keys = el.dataset.refs.split(',');
  if (activeCite !== el) {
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
    card.classList.remove('is-in');
    void card.offsetWidth;
    card.classList.add('is-in');
  }
  activeCite = el;
  openedBy = source;
  el.classList.add('is-on');
  setRelated(el, keys, true);
  placeCard(el);
}

function hideCard() {
  if (!activeCite) return;
  activeCite.classList.remove('is-on');
  setRelated(activeCite, activeCite.dataset.refs.split(','), false);
  activeCite = null;
  openedBy = null;
  card.hidden = true;
  card.classList.remove('is-in');
}

// keyboard-opened cards follow their phrase; pointer-opened ones close on scroll
function onScroll() {
  if (!activeCite) return;
  if (openedBy === 'focus') placeCard(activeCite);
  else hideCard();
}

document.querySelectorAll('.cite').forEach((el) => {
  el.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && showCard(el, 'pointer'));
  el.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && openedBy === 'pointer' && hideCard());
  el.addEventListener('focus', () => {
    if (el.matches(':focus-visible')) showCard(el, 'focus');
  });
  el.addEventListener('blur', () => openedBy === 'focus' && hideCard());
  el.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.pointerType && e.pointerType !== 'mouse') {
      // touch: tap opens, tapping the same phrase again closes
      activeCite === el ? hideCard() : showCard(el, 'tap');
    } else if (!e.pointerType || e.detail === 0) {
      // keyboard Enter: jump to the reference entry
      document.getElementById(el.getAttribute('href').slice(1))?.focus();
    }
  });
});
document.addEventListener('click', (e) => !e.target.closest('.cite') && hideCard());
document.addEventListener('keydown', (e) => e.key === 'Escape' && hideCard());
window.addEventListener('scroll', onScroll, { passive: true });

// a reference in the list lights up the words it supports (hover, focus or tap)
document.querySelectorAll('.refs li[data-ref]').forEach((li) => {
  const k = li.dataset.ref;
  const spans = () =>
    [...li.closest('.node__content').querySelectorAll('.cite')].filter((s) => s.dataset.refs.split(',').includes(k));
  const on = () => {
    li.classList.add('is-on');
    spans().forEach((s) => s.classList.add('is-on'));
  };
  const off = () => {
    li.classList.remove('is-on');
    spans().forEach((s) => s.classList.remove('is-on'));
  };
  li.addEventListener('pointerenter', on);
  li.addEventListener('pointerleave', off);
  li.addEventListener('focus', on);
  li.addEventListener('blur', off);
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
  ScrollTrigger.addEventListener('scrollStart', () => openedBy !== 'focus' && hideCard());
}
document.documentElement.classList.toggle('is-smooth', !!smoother);

// in-page links go through the smoother so they glide instead of jump
document.querySelectorAll('a[href^="#"]:not(.cite)').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id === '#top' ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (smoother) smoother.scrollTo(id === '#top' ? 0 : target, true, 'top 88px');
    else if (id === '#top') window.scrollTo({ top: 0 });
    else target.scrollIntoView();
    history.replaceState(null, '', id);
    if (id !== '#top') {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
});

// nav: mark the section you are in
const navLinks = [...document.querySelectorAll('.nav nav a')];
navLinks.forEach((a) => {
  const sec = document.querySelector(a.getAttribute('href'));
  const endSec = a.dataset.until ? document.querySelector(a.dataset.until) : sec;
  if (!sec) return;
  ScrollTrigger.create({
    trigger: sec,
    start: 'top 50%',
    endTrigger: endSec,
    end: 'bottom 50%',
    onToggle: (st) => {
      if (st.isActive) navLinks.forEach((l) => l.toggleAttribute('aria-current', l === a));
      else if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
    },
  });
});

// nav takes the colour of the section under it, so headings never collide with it;
// the chapter marker does the same for the section at the bottom of the screen
const root = document.documentElement;
const nav = document.querySelector('.nav');
const bands = [...document.querySelectorAll('.hero, .bet, .index, .chapter, .connections, .now, #foot')];
const bgOf = (sec) => (sec.matches('.hero, .bet') ? 'transparent' : getComputedStyle(sec).backgroundColor);
bands.forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec,
    start: 'top 64px',
    end: 'bottom 64px',
    onToggle: (st) => {
      if (!st.isActive) return;
      nav.style.setProperty('--nav-bg', bgOf(sec));
      root.classList.toggle('on-light', sec.classList.contains('light'));
    },
  });
});

// timeline: the line draws itself, each point lights up as you reach it,
// and the corner marker names the chapter you are in
const era = document.querySelector('.era');
document.querySelectorAll('.chapter').forEach((ch) => {
  const progress = ch.querySelector('.tl-progress');
  if (reducedMotion) {
    gsap.set(progress, { scaleY: 1 });
  } else {
    gsap.fromTo(
      progress,
      { scaleY: 0 },
      { scaleY: 1, ease: 'none', scrollTrigger: { trigger: ch, start: 'top 60%', end: 'bottom 60%', scrub: true } }
    );
  }
  ScrollTrigger.create({
    trigger: ch,
    start: 'top bottom-=48',
    end: 'bottom bottom-=48',
    onToggle: (st) => {
      if (!st.isActive) return;
      era.querySelector('.era__n').textContent = ch.dataset.n;
      era.querySelector('.era__t').textContent = ch.dataset.title;
      era.classList.toggle('era--on-dark', ch.classList.contains('chapter--dark'));
    },
  });
});
ScrollTrigger.create({
  trigger: '#chapters',
  start: 'top bottom-=48',
  end: 'bottom bottom-=48',
  onToggle: (st) => era.classList.toggle('is-on', st.isActive),
});
if (!reducedMotion) {
  document.querySelectorAll('.node').forEach((n) => {
    ScrollTrigger.create({
      trigger: n,
      start: 'top 62%',
      onEnter: () => n.classList.add('is-on'),
      onLeaveBack: () => n.classList.remove('is-on'),
    });
  });
}

// hero: scattered tales gather into a ring as you scroll into "the bet"
const canvas = document.querySelector('.hero-canvas');
// three.js loads after the page is readable, so the text never waits for it
import('./hero.js').then(({ createHero }) => {
  const scene = createHero(canvas, { reducedMotion });
  if (!scene) return canvas.remove();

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

  if (reducedMotion) {
    // no movement: the finished ring simply appears around the bet
    gsap.set(canvas, { autoAlpha: 0 });
    ScrollTrigger.create({
      trigger: '.bet',
      start: 'top 60%',
      end: 'bottom 30%',
      onToggle: (st) => gsap.set(canvas, { autoAlpha: st.isActive ? 1 : 0 }),
    });
    return;
  }

  scene.setActive(true);
  gsap.from(canvas, { opacity: 0, duration: 1.6, ease: 'power2.out' });
  gsap.fromTo(
    canvas,
    { autoAlpha: 1 },
    {
      autoAlpha: 0,
      ease: 'none',
      immediateRender: false,
      scrollTrigger: { trigger: '.bet', start: 'bottom 85%', end: 'bottom 15%', scrub: true },
    }
  );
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
  gsap.from('.hero__foot', { opacity: 0, duration: 1.2, delay: 0.7, ease: 'power2.out' });

  // the bet: words darken into place, finishing as the ring closes
  gsap.fromTo(
    '.bet__text .w',
    { opacity: 0.35 },
    {
      opacity: 1,
      ease: 'none',
      stagger: 0.08,
      scrollTrigger: { trigger: '.bet__text', start: 'top 85%', end: 'center 58%', scrub: true },
    }
  );
}

// fonts can change heights; re-measure after they load
document.fonts?.ready.then(() => ScrollTrigger.refresh());
