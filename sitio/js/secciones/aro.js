import { conMovimiento } from '../movimiento.js';

// El aro de proyectos. Viene de la versión anterior del portfolio (web/propuesta-2026):
// las tarjetas giran alrededor de un eje vertical al ritmo del scroll, y solo se ve la
// mitad de adelante del aro. La que pasa al frente es la «activa»: su nombre y sus áreas
// se muestran arriba, sobre el cielo.
// Sin movimiento no corre: el CSS (aro.css) muestra los proyectos en lista.

const PASO = 0.65;   // ángulo entre una tarjeta y la siguiente, en radianes

conMovimiento(() => {
  const seccion = document.querySelector('[data-aro]');
  if (!seccion) return undefined;
  const anillo = seccion.querySelector('.aro__anillo');
  const tarjetas = [...seccion.querySelectorAll('.aro__tarjeta')];
  const nombres = [...seccion.querySelectorAll('.aro__nombre')];
  const limitar = (valor, min, max) => Math.min(max, Math.max(min, valor));
  const estado = { giro: 0 };
  let activa = -1;

  const pintar = () => {
    const caja = anillo.getBoundingClientRect();
    const movil = window.matchMedia('(max-width: 700px)').matches;
    const radio = caja.width * (movil ? 0.6 : 0.46);

    tarjetas.forEach((tarjeta, indice) => {
      const angulo = (estado.giro - indice) * PASO;
      const fondo = Math.cos(angulo);          // 1 al frente, 0 de perfil
      const lado = Math.sin(angulo);           // -1 izquierda, 1 derecha
      const x = lado * radio;
      const y = -lado * caja.height * 0.1 + (fondo - 0.55) * caja.height * 0.1;
      const borde = limitar((Math.abs(angulo) - 0.55) / 0.95, 0, 1);
      const visible = limitar((1.65 - Math.abs(angulo)) / 0.12, 0, 1);
      tarjeta.style.zIndex = String(3 + Math.round(Math.max(0, fondo) * 5));
      tarjeta.style.opacity = (visible * (1 - borde * 0.3)).toFixed(3);
      tarjeta.style.pointerEvents = Math.abs(angulo) < 0.35 ? 'auto' : 'none';
      tarjeta.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) perspective(1800px) rotateY(${(-lado * 72).toFixed(1)}deg) rotateZ(${(-lado * 3).toFixed(1)}deg) scale(${(0.72 + Math.max(0, fondo) * 0.28).toFixed(3)})`;
    });

    // El nombre solo se muestra cuando su tarjeta ya está cerca del frente.
    const enEscena = estado.giro > -0.75 && estado.giro < tarjetas.length - 1 + 0.75;
    const frente = enEscena ? limitar(Math.round(estado.giro), 0, tarjetas.length - 1) : -1;
    if (frente !== activa) {
      activa = frente;
      nombres.forEach((nombre, indice) => nombre.classList.toggle('is-activa', indice === frente));
    }
  };

  seccion.classList.add('aro--vivo');
  // El giro empieza con la primera tarjeta entrando por un lado y termina con la última
  // saliendo por el otro.
  const giro = gsap.fromTo(estado, { giro: -1.7 }, {
    giro: tarjetas.length - 1 + 1.7,
    ease: 'none',
    onUpdate: pintar,
    scrollTrigger: { trigger: seccion, start: 'top 60%', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true, onRefresh: pintar },
  });
  pintar();

  return () => {
    giro.kill();
    seccion.classList.remove('aro--vivo');
    tarjetas.forEach((tarjeta) => tarjeta.removeAttribute('style'));
    nombres.forEach((nombre) => nombre.classList.remove('is-activa'));
  };
});
