const choices = [...document.querySelectorAll('.chooser a')];
const studies = [...document.querySelectorAll('[data-study]')];
function showStudy() {
  const selected = choices.find(link => link.hash === location.hash) || choices[0];
  studies.forEach(study => { study.hidden = study.dataset.study !== selected.hash.slice(1); });
  choices.forEach(link => {
    if (link === selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
showStudy();
window.addEventListener('hashchange', showStudy);
