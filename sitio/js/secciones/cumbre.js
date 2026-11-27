import { conMovimiento } from '../movimiento.js';

// La cumbre llega como una ventana redondeada que se abre hasta ocupar toda la pantalla,
// mientras la imagen se asienta. El contenido entra cuando la ventana ya está casi abierta.
conMovimiento(() => {
  const cumbre = document.querySelector('.cumbre');
  if (!cumbre) return;
  const marco = cumbre.querySelector('.cumbre__marco');
  const imagen = cumbre.querySelector('.cumbre__imagen');
  const contenido = gsap.utils.toArray(cumbre.querySelectorAll('.cumbre__estado, .cumbre h2, .contact-row > div, .cumbre__linkedin'));

  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: cumbre, start: 'top 92%', end: 'top 8%', scrub: 0.6 },
  })
    .fromTo(marco, { clipPath: 'inset(14% 9% 0% 9% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, 0)
    .fromTo(imagen, { scale: 1.2 }, { scale: 1 }, 0);

  gsap.set(contenido, { autoAlpha: 0, y: 26 });
  ScrollTrigger.create({
    trigger: cumbre,
    start: 'top 42%',
    once: true,
    onEnter: () => gsap.to(contenido, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out' }),
  });
});
