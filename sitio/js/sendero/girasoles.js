import { conMovimiento, tactil } from '../movimiento.js';

// Profundidad con el cursor: los girasoles se desplazan un poco hacia donde va el puntero y
// las colinas apenas en sentido contrario. Solo con ratón; en pantallas táctiles no corre.
conMovimiento(() => {
  const valle = document.querySelector('.valle');
  if (!valle || tactil.matches) return;
  const girasoles = valle.querySelector('.valle__girasoles');
  const colinas = valle.querySelector('.valle__capa--colinas');
  const moverGirasoles = gsap.quickTo(girasoles, 'x', { duration: 0.9, ease: 'power3' });
  const moverColinas = gsap.quickTo(colinas, 'x', { duration: 1.2, ease: 'power3' });

  const mover = (evento) => {
    const desvio = evento.clientX / window.innerWidth - 0.5;   // de -0,5 a 0,5
    moverGirasoles(desvio * 28);
    moverColinas(desvio * -10);
  };
  const soltar = () => { moverGirasoles(0); moverColinas(0); };
  valle.addEventListener('pointermove', mover);
  valle.addEventListener('pointerleave', soltar);
  return () => {
    valle.removeEventListener('pointermove', mover);
    valle.removeEventListener('pointerleave', soltar);
  };
});
