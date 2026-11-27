import { conMovimiento } from '../movimiento.js';

// El valle tiene dos momentos de movimiento:
//  1. Entrada: la escena se asienta y el titular sube palabra por palabra.
//  2. Cámara: al bajar, la sección se fija un momento y la cámara sube. Las colinas y los
//     tepuyes bajan a distinto ritmo hasta salir, queda el cielo abierto y la frase de
//     cierre se enciende palabra por palabra. El cielo es el mismo de toda la página, así
//     que de ahí se sigue a los proyectos y a la cumbre sin corte.
// Además mueve --altura: el cielo se aclara a media subida y vuelve al azul en la cumbre.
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
        end: () => `+=${Math.round(window.innerHeight * (movil ? 1.15 : 1.35))}`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    camara
      .to(texto, { yPercent: -10, autoAlpha: 0, duration: 0.2 }, 0)
      .to(colinas, { yPercent: 58, scale: 1.05, duration: 0.6, ease: 'power1.in' }, 0.05)
      .to(lejos, { yPercent: movil ? 62 : 58, duration: 0.8, ease: 'power1.inOut' }, 0.05)
      .to(lejos, { autoAlpha: 0, duration: 0.24 }, 0.58)   // lo último del horizonte se funde: queda solo cielo
      .to(lema, { autoAlpha: 1, duration: 0.1 }, 0.42)
      .to(palabrasLema, { opacity: 1, duration: 0.07, stagger: 0.045 }, 0.52)
      .to({}, { duration: 0.08 }, 0.92);

    // Altura del cielo: 0 = azul del valle y de la cumbre, 1 = cielo claro de los proyectos.
    const cumbre = document.querySelector('.cumbre');
    const suave = (t) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x); };
    let finEscena = 0, inicioCumbre = Infinity, ultima = -1;
    const medir = () => {
      finEscena = camara.scrollTrigger.end;
      inicioCumbre = cumbre ? cumbre.getBoundingClientRect().top + window.scrollY : Infinity;
    };
    const pintar = () => {
      const alto = window.innerHeight, y = window.scrollY;
      const sube = suave((y - (finEscena - alto * 0.1)) / (alto * 0.65));
      const baja = suave(((inicioCumbre - alto * 0.55) - y) / (alto * 0.8));
      const altura = Math.min(sube, baja);
      if (Math.abs(altura - ultima) < 0.004) return;
      ultima = altura;
      raiz.style.setProperty('--altura', altura.toFixed(3));
    };
    const cielo = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: pintar, onRefresh: () => { medir(); pintar(); } });
    medir(); pintar();

    const refrescar = () => ScrollTrigger.refresh();
    window.addEventListener('load', refrescar, { once: true });

    return () => {
      window.removeEventListener('load', refrescar);
      valle.classList.remove('valle--cine');
      raiz.classList.remove('cine');
      raiz.style.removeProperty('--altura');
      cielo.kill();
      titulo.innerHTML = original.titulo;
      lema.innerHTML = original.lema;
    };
  });

  // Si no hubo movimiento (preferencia del sistema o GSAP ausente), nada queda oculto.
  raiz.classList.remove('preparando');
}
