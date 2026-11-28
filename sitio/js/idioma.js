const preferences = new URLSearchParams(location.search);

const languageSwitches = [...document.querySelectorAll('[data-language-switch]')];
const labels = [...document.querySelectorAll('[data-label-es]')].map((element) => ({
  element,
  en: element.getAttribute('aria-label'),
  es: element.dataset.labelEs,
}));
const pageLinks = [...document.querySelectorAll('a[href]')]
  .filter((link) => /^(?:\.\.\/|casos\/)?[a-z-]+\.html(?:#|$)/.test(link.getAttribute('href')))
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
