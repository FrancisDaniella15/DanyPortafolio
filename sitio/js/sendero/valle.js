import { conMovimiento } from '../movimiento.js';

// El valle tiene dos momentos de movimiento:
//  1. Entrada: la escena se asienta y el titular sube palabra por palabra.
//  2. Cámara: al bajar, la sección se fija un momento. El cielo y los tepuyes se disuelven
//     en el papel, las colinas y los girasoles pasan hacia abajo y la frase de cierre se
//     enciende palabra por palabra. De ahí se sigue a los proyectos.
// Sin movimiento (o sin JavaScript) nada de esto corre y la página se lee completa.

const valle = document.querySelector('.valle');
const raiz = document.documentElement;

// Envuelve cada palabra en un <span>. Con máscara, la palabra puede subir desde abajo.
function partirEnPalabras(elemento, conMascara) {
  const palabras = [];
  elemento.querySelectorAll('[data-locale]').forEach((bloque) => {
    const texto = bloque.textContent.trim().split(/\s+/);
    bloque.textContent = '';
    texto.forEach((palabra, indice) => {
      const caja = document.createElement('span');
      caja.className = 'pal';
      if (conMascara) {
        const interior = document.createElement('span');
        interior.className = 'pal__in';
        interior.textContent = palabra;
        caja.append(interior);
        palabras.push(interior);
      } else {
        caja.textContent = palabra;
        palabras.push(caja);
      }
      bloque.append(caja);
      if (indice < texto.length - 1) bloque.append(' ');
    });
  });
  return palabras;
}

if (valle) {
  const titulo = valle.querySelector('h1');
  const lema = valle.querySelector('.valle__lema');
  const original = { titulo: titulo.innerHTML, lema: lema.innerHTML };

  conMovimiento(() => {
    const escena = valle.querySelector('.valle__escena');
    const lejos = valle.querySelector('.valle__capa--lejos');
    const colinas = valle.querySelector('.valle__capa--colinas');
    const girasoles = valle.querySelector('.valle__girasoles');
    const texto = valle.querySelector('.valle__texto');
    const movil = window.matchMedia('(max-width: 700px) and (orientation: portrait)').matches;

    const palabrasTitulo = partirEnPalabras(titulo, true);
    const palabrasLema = partirEnPalabras(lema, false);
    valle.classList.add('valle--cine');
    raiz.classList.add('cine');

    // 1 · Entrada
    const entrada = gsap.timeline({ defaults: { ease: 'expo.out' } });
    entrada
      .from(escena, { scale: 1.09, duration: 2.2 }, 0)
      .from(girasoles, { y: 110, duration: 1.9 }, 0.05)
      .from('.topbar', { autoAlpha: 0, y: -14, duration: 1 }, 0.35)
      .from(valle.querySelector('.valle__presentacion'), { autoAlpha: 0, y: 14, duration: 1 }, 0.2)
      .from(palabrasTitulo, { yPercent: 115, duration: 1.15, stagger: 0.035 }, 0.28)
      .from([valle.querySelector('.valle__descripcion'), valle.querySelector('.valle__datos'), valle.querySelector('.valle__boton')],
        { autoAlpha: 0, y: 18, duration: 1, stagger: 0.09 }, 0.75);
    raiz.classList.remove('preparando');

    // 2 · Cámara
    gsap.set(lema, { autoAlpha: 0 });
    gsap.set(palabrasLema, { opacity: 0.14 });
    const camara = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: valle,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * (movil ? 1.25 : 1.5))}`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    camara
      .to(texto, { yPercent: -10, autoAlpha: 0, duration: 0.2 }, 0)
      .to(lejos, { scale: movil ? 1.12 : 1.07, duration: 0.6 }, 0)
      .to(colinas, { scale: 1.16, duration: 0.56 }, 0)
      .to(girasoles, { scale: 1.28, yPercent: 8, duration: 0.5 }, 0)
      .to(lejos, { autoAlpha: 0, duration: 0.26, ease: 'power1.inOut' }, 0.24)
      .to(lema, { autoAlpha: 1, duration: 0.1 }, 0.44)
      .to(colinas, { yPercent: 64, duration: 0.36, ease: 'power2.in' }, 0.5)
      .to(girasoles, { yPercent: 125, duration: 0.34, ease: 'power2.in' }, 0.5)
      .to(palabrasLema, { opacity: 1, duration: 0.07, stagger: 0.042 }, 0.56)
      .to({}, { duration: 0.1 }, 0.9);

    const refrescar = () => ScrollTrigger.refresh();
    window.addEventListener('load', refrescar, { once: true });

    return () => {
      window.removeEventListener('load', refrescar);
      valle.classList.remove('valle--cine');
      raiz.classList.remove('cine');
      titulo.innerHTML = original.titulo;
      lema.innerHTML = original.lema;
    };
  });

  // Si no hubo movimiento (preferencia del sistema o GSAP ausente), nada queda oculto.
  raiz.classList.remove('preparando');
}
