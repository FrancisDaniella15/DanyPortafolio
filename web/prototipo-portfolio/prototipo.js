(() => {
  'use strict';
  const root = document.documentElement;
  const home = document.getElementById('home');
  const caseView = document.getElementById('case-view');
  const projects = window.DanyProjects || {};
  const variantLinks = document.querySelectorAll('[data-variant-link]');
  let currentProject = null;

  function applyVariant(variant) {
    root.dataset.variant = variant;
    variantLinks.forEach((link) => {
      if (link.dataset.variantLink === variant) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  const requestedVariant = new URLSearchParams(location.search).get('v');
  applyVariant(['brass', 'noir', 'halaska'].includes(requestedVariant) ? requestedVariant : 'brass');
  variantLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const variant = link.dataset.variantLink;
      applyVariant(variant);
      const url = new URL(location.href);
      url.searchParams.set('v', variant);
      window.history.replaceState(null, '', url);
    });
  });

  function setRollLabel(element, label) {
    element.textContent = '';
    const roll = document.createElement('span');
    roll.className = 'roll';
    const track = document.createElement('span');
    track.className = 'roll-track';
    [false, true].forEach((copy) => {
      const item = document.createElement('span');
      item.textContent = label;
      if (copy) item.setAttribute('aria-hidden', 'true');
      track.append(item);
    });
    roll.append(track);
    element.append(roll);
  }
  document.querySelectorAll('[data-roll]').forEach((element) => {
    if (!element.querySelector('.roll-track')) setRollLabel(element, element.textContent.trim());
  });

  // Hora local, sin afirmar disponibilidad.
  const time = document.querySelector('[data-caracas-time]');
  if (time) {
    const formatter = new Intl.DateTimeFormat('es-VE', { timeZone: 'America/Caracas', hour: '2-digit', minute: '2-digit', hour12: false });
    const updateTime = () => { time.textContent = `VZLA ${formatter.format(new Date())}`; };
    updateTime();
    window.setInterval(updateTime, 30000);
  }

  function focusAndScroll(element) {
    if (!element) return;
    element.scrollIntoView({ behavior: 'auto', block: 'start' });
    element.focus({ preventScroll: true });
  }
  function setHash(hash) {
    if (location.hash !== hash) window.history.pushState(null, '', hash);
  }
  function showHome(targetId, updateHash, focus = true) {
    home.hidden = false;
    caseView.hidden = true;
    document.title = 'Francis Daniella — Prototipo de portfolio';
    if (updateHash) setHash('#' + targetId);
    if (focus) focusAndScroll(document.getElementById(targetId));
  }
  function showProject(id, updateHash, focus = true) {
    const project = projects[id];
    if (!project) { showHome('proyectos', updateHash, focus); return; }
    currentProject = id;
    document.getElementById('case-title').textContent = project.name;
    document.getElementById('case-description').textContent = project.description;
    document.getElementById('case-summary').textContent = project.summary;
    const contributions = document.getElementById('case-contributions');
    contributions.replaceChildren();
    project.contributions.forEach((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      contributions.append(item);
    });
    const stages = document.getElementById('case-stages');
    stages.replaceChildren();
    project.stages.forEach(([name, text], index) => {
      const article = document.createElement('article');
      article.className = 'case-stage';
      const number = document.createElement('span');
      number.textContent = String(index + 1).padStart(2, '0');
      number.setAttribute('aria-hidden', 'true');
      const heading = document.createElement('h3');
      heading.textContent = name;
      const description = document.createElement('p');
      description.textContent = text;
      article.append(number, heading, description);
      stages.append(article);
    });
    document.getElementById('case-delivery-title').textContent = project.deliveryTitle;
    document.getElementById('case-delivery').textContent = project.delivery;
    const next = document.getElementById('next-project');
    next.dataset.next = project.next;
    setRollLabel(next, 'Siguiente: ' + projects[project.next].name);
    home.hidden = true;
    caseView.hidden = false;
    document.title = project.name + ' — Francis Daniella';
    if (updateHash) setHash('#proyecto-' + id);
    if (focus) focusAndScroll(document.getElementById('case-title'));
  }

  document.querySelectorAll('[data-project]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showProject(link.dataset.project, true);
    });
  });
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    if (link.hasAttribute('data-project')) return;
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const targetId = link.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (!target || !home.contains(target)) return;
      event.preventDefault();
      showHome(targetId, true);
    });
  });
  document.querySelectorAll('[data-back]').forEach((button) => {
    button.addEventListener('click', () => {
      showHome('proyectos', true);
      const opener = document.querySelector('[data-project="' + currentProject + '"]');
      if (opener) opener.focus({ preventScroll: true });
    });
  });
  document.getElementById('next-project').addEventListener('click', (event) => {
    showProject(event.currentTarget.dataset.next, true);
  });

  const careerToggle = document.getElementById('career-toggle');
  const career = document.getElementById('more-career');
  careerToggle.addEventListener('click', () => {
    const expanded = careerToggle.getAttribute('aria-expanded') === 'true';
    career.hidden = expanded;
    careerToggle.setAttribute('aria-expanded', String(!expanded));
    setRollLabel(careerToggle, expanded ? 'Ver toda mi trayectoria' : 'Mostrar menos');
  });

  document.getElementById('copy-email').addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('cova.francis15@gmail.com');
      status.textContent = 'Correo copiado';
    } catch (_) {
      status.textContent = 'Puedes seleccionar el correo y copiarlo.';
    }
  });

  function readLocation(focus) {
    const id = location.hash.slice(1);
    if (id.startsWith('proyecto-') && projects[id.slice(9)]) {
      showProject(id.slice(9), false, focus);
      return;
    }
    const target = document.getElementById(id);
    showHome(target && home.contains(target) ? id : 'inicio', false, focus);
  }
  window.addEventListener('hashchange', () => readLocation(true));
  readLocation(Boolean(location.hash));
})();
