import { conMovimiento } from '../movimiento.js';

// Proyectos. Cada hoja sube y aparece, y su imagen se descubre de abajo hacia arriba
// mientras se asienta dentro del marco, una sola vez. Después, la imagen se desliza apenas dentro del marco al pasar.
conMovimiento(() => {
  const tarjetas = gsap.utils.toArray('.work-card');
  if (!tarjetas.length) return;

  tarjetas.forEach((tarjeta) => {
    const marco = tarjeta.querySelector('.project-preview');
    const imagen = marco.querySelector('img');
    gsap.set(marco, { clipPath: 'inset(100% 0% 0% 0% round 8px)' });
    gsap.set(imagen, { scale: 1.3 });
    gsap.set(tarjeta, { autoAlpha: 0, y: 46 });

    // Paralaje interior: necesita que la imagen sobre un poco (escala 1,1 en reposo).
    gsap.fromTo(imagen, { yPercent: -4 }, {
      yPercent: 4,
      ease: 'none',
      scrollTrigger: { trigger: tarjeta, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  ScrollTrigger.batch(tarjetas, {
    once: true,
    start: 'top 82%',
    onEnter: (lote) => {
      lote.forEach((tarjeta, indice) => {
        const marco = tarjeta.querySelector('.project-preview');
        const espera = indice * 0.14;
        gsap.to(marco, { clipPath: 'inset(0% 0% 0% 0% round 8px)', duration: 1.25, ease: 'expo.out', delay: espera + 0.12 });
        gsap.to(marco.querySelector('img'), { scale: 1.1, duration: 1.7, ease: 'expo.out', delay: espera });
        gsap.to(tarjeta, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', delay: espera });
      });
    },
  });
});

// Transición compartida: la imagen y el nombre de la tarjeta viajan al caso (y vuelven).
const CLAVE = 'sendero:caso';
const nombrar = (tarjeta, activo) => {
  const imagen = tarjeta.querySelector('img');
  const titulo = tarjeta.querySelector('h3');
  if (imagen) imagen.style.viewTransitionName = activo ? 'caso-imagen' : '';
  if (titulo) titulo.style.viewTransitionName = activo ? 'caso-titulo' : '';
};

if (document.startViewTransition) {
  document.querySelectorAll('a.work-card').forEach((tarjeta) => {
    tarjeta.addEventListener('click', () => {
      nombrar(tarjeta, true);
      sessionStorage.setItem(CLAVE, tarjeta.href);
    });
  });

  // Al volver desde el caso, quitar los nombres si la página regresa de la caché.
  window.addEventListener('pageshow', (evento) => {
    if (evento.persisted) document.querySelectorAll('a.work-card').forEach((t) => nombrar(t, false));
  });

  window.addEventListener('pagereveal', (evento) => {
    const guardada = sessionStorage.getItem(CLAVE);
    if (!guardada || !evento.viewTransition) return;
    const tarjeta = [...document.querySelectorAll('a.work-card')].find((t) => t.href === guardada);
    if (!tarjeta) return;
    nombrar(tarjeta, true);
    evento.viewTransition.finished.finally(() => {
      nombrar(tarjeta, false);
      sessionStorage.removeItem(CLAVE);
    });
  });
}
