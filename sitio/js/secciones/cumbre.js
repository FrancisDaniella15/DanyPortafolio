import { conMovimiento } from '../movimiento.js';

// La escena de la cumbre sube a su sitio al entrar en pantalla, una sola vez.
conMovimiento(() => {
  const capas = gsap.utils.toArray('.cumbre__capa');
  if (!capas.length) return;
  gsap.set(capas, { y: 40, autoAlpha: 0 });
  ScrollTrigger.create({
    trigger: '.cumbre',
    start: 'top 60%',
    once: true,
    onEnter: () => gsap.to(capas, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }),
  });
});
