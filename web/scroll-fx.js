// Del hero a Proyectos al hacer scroll (variante «3 · Pausa» de pruebas-scroll).
// La escena sigue al scroll con inercia: el texto del hero se va, la cámara se acerca al
// espacio vacío de la alfombrilla, la mesa se funde con el fondo y la sección de proyectos
// aparece en su sitio, de difuminada a nítida. Ya nítida, se queda fija un tramo para
// absorber la inercia y después sigue con el scroll normal.
// Solo con la escena completa (escritorio y tablet en horizontal) y sin «reducir
// movimiento»; en el diseño compacto la página es normal.
(function () {
  'use strict';

  const root = document.documentElement;
  const scrolly = document.getElementById('scrolly');
  const hero = document.getElementById('inicio');
  const home = document.getElementById('home');
  if (!scrolly || !hero || !window.DanyDesk) return;
  const desk = hero.querySelector('.desk');
  const content = hero.querySelector('.hero__content');
  const fill = document.getElementById('zoom-fill');
  const projects = document.getElementById('proyectos');
  // Espacio vacío de la alfombrilla en la foto (px): entre el monitor y el teclado.
  const EMPTY = { x: 720, y: 385, width: 760, height: 420 };
  // Tramos del recorrido (0 a 1): acercamiento, aparición de proyectos y pausa.
  const ZOOM_END = .6;
  const REVEAL = { start: .55, end: .75 };
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let active = false;
  let geo = null;
  let target = 0;
  let current = 0;
  let frame = null;

  const clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  const lerp = function (a, b, t) { return a + (b - a) * t; };
  const easeInOut = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  function phase(p, a, b) { return easeInOut(clamp((p - a) / (b - a), 0, 1)); }

  function measure() {
    const view = window.DanyDesk.view();
    const W = window.innerWidth;
    const H = window.innerHeight;
    geo = {
      W: W,
      H: H,
      // Centro del espacio vacío en pantalla y zoom con el que llena el visor.
      E: { x: view.tx + EMPTY.x * view.s, y: view.ty + EMPTY.y * view.s },
      Zf: Math.max(W / (EMPTY.width * view.s), H / (EMPTY.height * view.s)),
      // Scroll en el que la escena se suelta: ahí empieza la sección de proyectos.
      release: scrolly.offsetTop + scrolly.offsetHeight - H
    };
  }

  // z: avance del acercamiento (0 hero, 1 hueco llenando el visor). c: aparición de proyectos.
  function render(z, c) {
    const g = geo;
    const a = easeInOut(clamp(z, 0, 1));
    const Z = Math.exp(lerp(0, Math.log(g.Zf), a));
    const rot = 9 * Math.sin(Math.PI * a);
    const Sx = lerp(g.E.x, g.W / 2, a);
    const Sy = lerp(g.E.y, g.H / 2, a);
    desk.style.transform = 'translate(' + Sx.toFixed(2) + 'px, ' + Sy.toFixed(2) + 'px) rotateX(' + rot.toFixed(3) + 'deg) scale(' + Z.toFixed(4) + ') translate(' + (-g.E.x).toFixed(2) + 'px, ' + (-g.E.y).toFixed(2) + 'px)';
    fill.style.opacity = phase(z, .72, 1).toFixed(3);
    const t = phase(z, 0, .18);
    content.style.opacity = t ? (1 - t).toFixed(3) : '';
    content.style.transform = t ? 'translateY(' + (-40 * t).toFixed(2) + 'px)' : '';
    const r = easeInOut(clamp(c, 0, 1));
    projects.style.opacity = r.toFixed(3);
    projects.style.filter = r >= 1 ? '' : 'blur(' + (14 * (1 - r)).toFixed(2) + 'px)';
    projects.style.pointerEvents = r > .5 ? '' : 'none';
  }

  function renderAt(p) {
    render(p / ZOOM_END, (p - REVEAL.start) / (REVEAL.end - REVEAL.start));
  }

  // Mientras la escena está fija, la sección de proyectos se mantiene quieta arriba; al
  // soltarse la escena, su posición natural coincide y sigue con el scroll normal.
  function pin() {
    const natural = projects.offsetTop - window.scrollY;
    projects.style.transform = natural > 0 ? 'translateY(' + (-natural) + 'px)' : '';
  }

  function clearStyles() {
    [desk, fill, projects].forEach(function (el) {
      el.style.transform = '';
      el.style.opacity = '';
      el.style.filter = '';
      el.style.pointerEvents = '';
    });
    content.style.opacity = '';
    content.style.transform = '';
  }

  function progress() {
    return clamp(window.scrollY / geo.release, 0, 1);
  }

  function tick() {
    // La cámara persigue la posición del scroll con suavizado: los saltos de la rueda
    // del ratón se convierten en un movimiento continuo.
    current += (target - current) * .1;
    if (Math.abs(target - current) < .0004) current = target;
    renderAt(current);
    frame = current === target ? null : requestAnimationFrame(tick);
  }

  function onScroll() {
    if (!active) return;
    pin();
    target = progress();
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function setActive(on) {
    active = on;
    root.classList.toggle('scroll-fx', on);
    window.DanyDesk.fit();
    if (!on) { clearStyles(); return; }
    measure();
    target = current = progress();
    renderAt(current);
    pin();
  }

  function update() {
    const on = !reduceQuery.matches && !root.classList.contains('desk-compact');
    if (on !== active) setActive(on);
    else if (on) { window.DanyDesk.fit(); measure(); pin(); target = current = progress(); renderAt(current); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', update);

  // Navegación interna (site.js): Proyectos lleva al final de la pausa (proyectos nítidos y
  // listos para leer) y la transición se ve al pasar; Inicio vuelve al hero.
  window.DanyScroll = {
    go: function (id, instant) {
      if (!active || home.hidden) return false;
      const behavior = instant ? 'instant' : 'smooth';
      if (id === 'proyectos') { window.scrollTo({ top: geo.release, behavior: behavior }); return true; }
      if (id === 'inicio') { window.scrollTo({ top: 0, behavior: behavior }); return true; }
      return false;
    }
  };

  update();
})();
