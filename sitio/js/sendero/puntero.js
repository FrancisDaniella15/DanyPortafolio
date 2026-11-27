import { conMovimiento, tactil } from '../movimiento.js';

// Profundidad con el cursor: las colinas se desplazan un poco hacia donde va el puntero y
// el fondo apenas en sentido contrario. Solo con ratón; en pantallas táctiles no corre.
conMovimiento(() => {
  const valle = document.querySelector('.valle');
  if (!valle || tactil.matches) return;
  const colinas = valle.querySelector('.valle__capa--colinas');
  const lejos = valle.querySelector('.valle__capa--lejos');
  const moverColinas = gsap.quickTo(colinas, 'x', { duration: 0.9, ease: 'power3' });
  const moverLejos = gsap.quickTo(lejos, 'x', { duration: 1.3, ease: 'power3' });

  const mover = (evento) => {
    const desvio = evento.clientX / window.innerWidth - 0.5;   // de -0,5 a 0,5
    moverColinas(desvio * 22);
    moverLejos(desvio * -8);
  };
  const soltar = () => { moverColinas(0); moverLejos(0); };
  valle.addEventListener('pointermove', mover);
  valle.addEventListener('pointerleave', soltar);
  return () => {
    valle.removeEventListener('pointermove', mover);
    valle.removeEventListener('pointerleave', soltar);
  };
});
