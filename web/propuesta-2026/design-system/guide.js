const languageSwitches = [...document.querySelectorAll('[data-language-switch]')];
const translatedLabels = [...document.querySelectorAll('[data-label-es]')].map(element => ({
  element,
  en: element.getAttribute('aria-label'),
  es: element.dataset.labelEs,
}));
function setGuideLanguage(language) {
  document.documentElement.lang = language;
  languageSwitches.forEach(control => {
    control.setAttribute('aria-checked', String(language === 'es'));
  });
  translatedLabels.forEach(({element, en, es}) => {
    element.setAttribute('aria-label', language === 'es' ? es : en);
  });
}
languageSwitches.forEach(control => {
  control.addEventListener('click', () => {
    setGuideLanguage(document.documentElement.lang === 'es' ? 'en' : 'es');
  });
  control.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    setGuideLanguage(event.key === 'ArrowRight' ? 'es' : 'en');
  });
});
setGuideLanguage(document.documentElement.lang);
