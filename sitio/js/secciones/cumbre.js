import { conMovimiento } from '../movimiento.js';

// La vista de la cumbre la pone el mundo. Aquí solo entra el contenido, cuando la cámara
// ya se asentó arriba y la sección está casi en su sitio.
conMovimiento(() => {
  const cumbre = document.querySelector('.cumbre');
  if (!cumbre) return;
  const contenido = gsap.utils.toArray(cumbre.querySelectorAll('.cumbre__estado, .cumbre h2, .contact-row > div, .cumbre__linkedin'));

  gsap.set(contenido, { autoAlpha: 0, y: 26 });
  ScrollTrigger.create({
    trigger: cumbre,
    start: 'top 20%',
    once: true,
    onEnter: () => gsap.to(contenido, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out' }),
  });
});
