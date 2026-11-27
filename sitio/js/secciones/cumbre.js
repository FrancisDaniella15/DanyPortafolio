import { conMovimiento } from '../movimiento.js';

// La cumbre emerge del cielo: mientras la sección entra, la vista sube un poco más despacio
// que la página y se asienta. El contenido entra cuando la vista ya ocupa la pantalla.
conMovimiento(() => {
  const cumbre = document.querySelector('.cumbre');
  if (!cumbre) return;
  const imagen = cumbre.querySelector('.cumbre__imagen');
  const contenido = gsap.utils.toArray(cumbre.querySelectorAll('.cumbre__estado, .cumbre h2, .contact-row > div, .cumbre__linkedin'));

  gsap.fromTo(imagen, { yPercent: 16, scale: 1.1 }, {
    yPercent: 0,
    scale: 1,
    ease: 'none',
    scrollTrigger: { trigger: cumbre, start: 'top bottom', end: 'top top', scrub: 0.6 },
  });

  gsap.set(contenido, { autoAlpha: 0, y: 26 });
  ScrollTrigger.create({
    trigger: cumbre,
    start: 'top 45%',
    once: true,
    onEnter: () => gsap.to(contenido, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out' }),
  });
});
