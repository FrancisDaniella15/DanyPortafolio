import { conMovimiento, tactil } from '../movimiento.js';

// Los girasoles se inclinan hacia el cursor; al salir vuelven a mirar al sol.
const limitar = (v, min, max) => Math.min(max, Math.max(min, v));

conMovimiento(() => {
  const valle = document.querySelector('.valle');
  if (!valle || tactil.matches) return;
  const flores = [...valle.querySelectorAll('.valle__girasol')].map((flor) => ({
    flor,
    girar: gsap.quickTo(flor, 'rotation', { duration: 0.6, ease: 'power3' }),
  }));
  const mover = (evento) => {
    flores.forEach(({ flor, girar }) => {
      const caja = flor.getBoundingClientRect();
      girar(limitar((evento.clientX - (caja.left + caja.width / 2)) / 18, -12, 12));
    });
  };
  const salir = () => flores.forEach(({ girar }) => girar(0));
  valle.addEventListener('pointermove', mover);
  valle.addEventListener('pointerleave', salir);
  return () => {
    valle.removeEventListener('pointermove', mover);
    valle.removeEventListener('pointerleave', salir);
    flores.forEach(({ flor }) => gsap.set(flor, { clearProps: 'rotation' }));
  };
});
