import { conMovimiento } from '../movimiento.js';

// Cada tarjeta aparece una sola vez al entrar en pantalla.
conMovimiento(() => {
  const tarjetas = gsap.utils.toArray('.work-card');
  if (!tarjetas.length) return;
  gsap.set(tarjetas, { autoAlpha: 0, y: 32 });
  ScrollTrigger.batch(tarjetas, {
    once: true,
    start: 'top 85%',
    onEnter: (lote) => gsap.to(lote, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 }),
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
