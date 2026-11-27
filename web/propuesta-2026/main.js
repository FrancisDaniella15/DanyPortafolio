const preferences = new URLSearchParams(location.search);
document.documentElement.dataset.phrase = preferences.get('frase') === 'b' ? 'b' : 'a';

const languageSwitches = [...document.querySelectorAll('[data-language-switch]')];
const labels = [...document.querySelectorAll('[data-label-es]')].map((element) => ({
  element,
  en: element.getAttribute('aria-label'),
  es: element.dataset.labelEs,
}));
const pageLinks = [...document.querySelectorAll('a[href]')]
  .filter((link) => /^[a-z-]+\.html(?:#|$)/.test(link.getAttribute('href')))
  .map((link) => ({link, original: link.getAttribute('href')}));

function setLanguage(language) {
  document.documentElement.lang = language;
  languageSwitches.forEach(control => {
    control.setAttribute('aria-checked', String(language === 'es'));
  });
  labels.forEach(({element, en, es}) => element.setAttribute('aria-label', language === 'es' ? es : en));
  pageLinks.forEach(({link, original}) => {
    const [page, anchor] = original.split('#');
    const query = new URLSearchParams();
    if (language === 'es') query.set('idioma', 'es');
    if (preferences.get('frase') === 'b') query.set('frase', 'b');
    link.href = page + (query.size ? '?' + query : '') + (anchor ? '#' + anchor : '');
  });
}

setLanguage(preferences.get('idioma') === 'es' ? 'es' : 'en');
languageSwitches.forEach(control => {
  control.addEventListener('click', () => {
    setLanguage(document.documentElement.lang === 'es' ? 'en' : 'es');
  });
  control.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    setLanguage(event.key === 'ArrowRight' ? 'es' : 'en');
  });
});

const orbitSection = document.querySelector('[data-orbit]');
if (orbitSection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const stage = orbitSection.querySelector('.feature__orbit');
  const cards = [...orbitSection.querySelectorAll('.orbit-card')];
  let orbitFrame = 0;
  // La onda de fondo (onda.js) lee por dónde va el giro y puede pedir un redibujo.
  const orbitState = { journey: 0, count: cards.length, redraw: null };
  window.portfolioOrbit = orbitState;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const drawOrbit = () => {
    orbitFrame = 0;
    const rect = orbitSection.getBoundingClientRect();
    const travel = Math.max(1, orbitSection.offsetHeight - window.innerHeight);
    const progress = clamp(-rect.top / travel, 0, 1);
    const messageIn = clamp(progress / .14, 0, 1);
    const cardsIn = clamp((progress - .14) / .035, 0, 1);
    orbitSection.style.setProperty('--message-opacity', messageIn.toFixed(3));
    orbitSection.style.setProperty('--message-y', `${(1 - messageIn) * 22}px`);

    const bounds = stage.getBoundingClientRect();
    const mobile = window.matchMedia('(max-width: 700px)').matches;
    const radius = bounds.width * (mobile ? .58 : .53);
    const journey = -1.85 + clamp((progress - .14) / .82, 0, 1) * (cards.length + 2.7);
    orbitState.journey = journey;

    cards.forEach((card, index) => {
      const angle = (journey - index) * .65;
      const depth = Math.cos(angle);
      const side = Math.sin(angle);
      const x = side * radius;
      const y = -side * bounds.height * .13 + (depth - .55) * bounds.height * (mobile ? .10 : .12);
      const turn = -side * 72;
      const scale = .72 + Math.max(0, depth) * .28;
      // Only the front half of the ring is visible, with gradual entry at its edges.
      const visibility = clamp((1.65 - Math.abs(angle)) / .12, 0, 1);
      card.style.zIndex = String(3 + Math.round(Math.max(0, depth) * 5));
      const edgeSoftness = clamp((Math.abs(angle) - .55) / .95, 0, 1);
      card.style.setProperty('--card-opacity', (cardsIn * visibility * (1 - edgeSoftness * .30)).toFixed(3));
      card.style.filter = `blur(${(edgeSoftness * 3.5).toFixed(2)}px)`;
      card.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) perspective(1800px) rotateY(${turn.toFixed(1)}deg) rotateZ(${(-side * 3).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    });
  };

  const requestOrbitFrame = () => {
    if (!orbitFrame) orbitFrame = requestAnimationFrame(drawOrbit);
  };
  orbitState.redraw = requestOrbitFrame;
  window.addEventListener('scroll', requestOrbitFrame, { passive: true });
  window.addEventListener('resize', requestOrbitFrame, { passive: true });
  drawOrbit();
}
