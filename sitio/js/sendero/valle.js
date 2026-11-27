import { conMovimiento } from '../movimiento.js';

// Paralaje del valle: cada capa baja a su ritmo mientras la página sube.
// Sin pin; la línea de tiempo va atada al scroll de la sección.
const DESPLAZAMIENTO = { sol: 180, tepuyes: 140, medias: 90, 'colinas-fondo': 40, 'colinas-frente': 0 };

conMovimiento(() => {
  const valle = document.querySelector('.valle');
  if (!valle) return;
  const movil = window.matchMedia('(max-width: 700px)').matches;
  const escala = movil ? 0.5 : 1;
  const linea = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: valle, start: 'top top', end: 'bottom top', scrub: true },
  });
  Object.entries(DESPLAZAMIENTO).forEach(([capa, y]) => {
    const el = valle.querySelector(`.valle__capa--${capa}`);
    if (el && y) linea.to(el, { y: y * escala }, 0);
  });
  linea.to(valle.querySelector('.valle__texto'), { y: -40 * escala, autoAlpha: 0 }, 0);
});
