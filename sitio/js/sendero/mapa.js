import { conMovimiento } from '../movimiento.js';

// Barra superior: se vuelve sólida al pasar 80 px.
const barra = document.querySelector('.topbar');
if (barra) {
  const marcar = () => barra.classList.toggle('topbar--fija', window.scrollY > 80);
  window.addEventListener('scroll', marcar, { passive: true });
  marcar();
}

// Mini mapa: marca la sección actual y mueve el sol por la línea.
const mapa = document.querySelector('.mapa');
if (mapa && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const enlaces = [...mapa.querySelectorAll('a[href^="#"]')];
  const total = enlaces.length;

  // Sin movimiento, el sol salta al punto actual.
  const saltar = (indice) => mapa.style.setProperty('--p', total > 1 ? (indice / (total - 1)).toFixed(3) : 0);

  enlaces.forEach((enlace, indice) => {
    const seccion = document.querySelector(enlace.getAttribute('href'));
    if (!seccion) return;
    ScrollTrigger.create({
      trigger: seccion,
      start: 'top center',
      end: 'bottom center',
      onToggle: (self) => {
        if (self.isActive) {
          enlaces.forEach((otro) => otro.removeAttribute('aria-current'));
          enlace.setAttribute('aria-current', 'true');
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) saltar(indice);
        }
      },
    });
  });

  conMovimiento(() => {
    gsap.fromTo(
      mapa,
      { '--p': 0 },
      {
        '--p': 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: true },
      },
    );
  });
}
