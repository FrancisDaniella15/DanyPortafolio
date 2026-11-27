// Del hero a Proyectos con la variante «3 · Pausa» de pruebas-scroll.
// La cámara sigue el scroll hasta el espacio vacío de la alfombrilla. Los proyectos
// terminan de enfocarse antes de que acabe el recorrido y se quedan fijos un tramo,
// absorbiendo la inercia, antes de volver al desplazamiento normal.
// Solo en el diseño de escritorio y sin «reducir movimiento»; si no, la página es normal.
(function () {
  'use strict';

  const root = document.documentElement;
  const scrolly = document.getElementById('scrolly');
  const hero = document.getElementById('inicio');
  const home = document.getElementById('home');
  if (!scrolly || !hero || !window.DanyDesk) return;

  const desk = hero.querySelector('.desk');
  const content = hero.querySelector('.hero__content');
  const avatar = hero.querySelector('.hero-avatar');
  const fill = document.getElementById('zoom-fill');
  const projects = document.getElementById('proyectos');
  const EMPTY = { x: 720, y: 385, width: 760, height: 420 };
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let active = false;
  let geo = null;
  const follow = { target: 0, current: 0, frame: null };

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
      E: { x: view.tx + EMPTY.x * view.s, y: view.ty + EMPTY.y * view.s },
      Zf: Math.max(W / (EMPTY.width * view.s), H / (EMPTY.height * view.s)),
      // Aquí termina la escena fija y los proyectos recuperan su posición natural.
      release: scrolly.offsetTop + scrolly.offsetHeight - H,
      start: scrolly.offsetTop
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
    if (avatar) {
      const avatarFade = phase(z, .08, .3);
      avatar.style.opacity = avatarFade ? (1 - avatarFade).toFixed(3) : '';
      avatar.style.transform = avatarFade ? 'translateX(' + (48 * avatarFade).toFixed(2) + 'px) translateY(' + (20 * avatarFade).toFixed(2) + 'px)' : '';
    }
    const r = easeInOut(clamp(c, 0, 1));
    projects.style.opacity = r.toFixed(3);
    projects.style.filter = r >= 1 ? '' : 'blur(' + (14 * (1 - r)).toFixed(2) + 'px)';
    projects.style.pointerEvents = r > .5 ? '' : 'none';
  }

  // Mientras dura la escena, los proyectos se fijan arriba. Al llegar al final del
  // recorrido, su posición natural coincide y vuelven a seguir el scroll.
  function pinProjects() {
    const natural = projects.offsetTop - window.scrollY;
    projects.style.transform = natural > 0 ? 'translateY(' + (-natural) + 'px)' : '';
  }

  function scrollProgress() {
    const length = Math.max(1, geo.release - geo.start);
    return clamp((window.scrollY - geo.start) / length, 0, 1);
  }

  function drawPause(progress) {
    // A 60 % la cámara ya llenó el visor; de 75 % a 100 % los proyectos quedan
    // nítidos y quietos para crear la pausa antes de liberar la página.
    render(progress / .6, (progress - .55) / .2);
  }

  function followTick() {
    follow.current += (follow.target - follow.current) * .1;
    if (Math.abs(follow.target - follow.current) < .0004) follow.current = follow.target;
    drawPause(follow.current);
    follow.frame = follow.current === follow.target ? null : requestAnimationFrame(followTick);
  }

  function updateFromScroll(immediate) {
    if (!active || !geo) return;
    pinProjects();
    follow.target = scrollProgress();
    if (immediate) {
      if (follow.frame) cancelAnimationFrame(follow.frame);
      follow.frame = null;
      follow.current = follow.target;
      drawPause(follow.current);
    } else if (!follow.frame) {
      follow.frame = requestAnimationFrame(followTick);
    }
  }

  function clearStyles() {
    [desk, content, fill, projects, avatar].filter(Boolean).forEach(function (el) {
      el.style.transform = '';
      el.style.opacity = '';
      el.style.filter = '';
      el.style.pointerEvents = '';
    });
  }

  function setActive(on) {
    if (follow.frame) cancelAnimationFrame(follow.frame);
    follow.frame = null;
    active = on;
    root.classList.toggle('scroll-fx', on);
    window.DanyDesk.fit();
    if (!on) { clearStyles(); return; }
    measure();
    updateFromScroll(true);
  }

  function update() {
    const on = !reduceQuery.matches && !root.classList.contains('desk-compact');
    if (on !== active) setActive(on);
    else if (on) {
      window.DanyDesk.fit();
      measure();
      updateFromScroll(true);
    }
  }

  function blocked() {
    return !active || Boolean(root.dataset.intro) || home.hidden;
  }

  window.addEventListener('scroll', function () {
    if (!blocked()) updateFromScroll(false);
  }, { passive: true });
  window.addEventListener('resize', update);
  reduceQuery.addEventListener('change', update);

  // Navegación interna: recorre la misma transición al ir a Proyectos o al inicio.
  window.DanyScroll = {
    go: function (id, instant) {
      if (!active) return false;
      if (id === 'proyectos') {
        window.scrollTo({ top: geo.release, behavior: instant ? 'instant' : 'smooth' });
        if (instant) updateFromScroll(true);
        return true;
      }
      if (id === 'inicio') {
        window.scrollTo({ top: 0, behavior: instant ? 'instant' : 'smooth' });
        if (instant) updateFromScroll(true);
        return true;
      }
      return false;
    }
  };

  update();
})();
