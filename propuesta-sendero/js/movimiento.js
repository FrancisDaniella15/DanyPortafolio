// Ajustes de movimiento compartidos. Todo estado inicial oculto lo pone JavaScript aquí
// dentro, nunca el CSS: sin JavaScript o con «reducir movimiento» el contenido se ve completo.
export const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
export const tactil = window.matchMedia('(pointer: coarse)');
export const CURVA = 'cubic-bezier(.22, 1, .36, 1)';

let registrado = false;

export function conMovimiento(fn) {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (!registrado) {
    gsap.registerPlugin(ScrollTrigger);
    registrado = true;
  }
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', fn);
}
