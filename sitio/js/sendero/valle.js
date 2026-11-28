import { conMovimiento } from '../movimiento.js';

// El texto del inicio. El paisaje lo mueve mundo.js; aquí van tres cosas:
//  1. Entrada: el paisaje se asienta y el titular sube palabra por palabra.
//  2. Al bajar, el texto se va hacia arriba y deja el cielo libre.
//  3. Mientras la cámara avanza por el sendero, la frase de cierre aparece fija sobre el
//     cielo y se enciende palabra por palabra.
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
  const lema = document.querySelector('.lema');
  const original = { titulo: titulo.innerHTML, lema: lema.innerHTML };

  conMovimiento(() => {
    const texto = valle.querySelector('.valle__texto');
    const proyectos = document.querySelector('.paradas');
    const palabrasTitulo = partirEnPalabras(titulo, true);
    const palabrasLema = partirEnPalabras(lema, false);

    // 1 · Entrada
    const entrada = gsap.timeline({ defaults: { ease: 'expo.out' } });
    entrada
      .from('.mundo', { scale: 1.08, transformOrigin: '50% 70%', duration: 2.2 }, 0)
      .from('.topbar', { autoAlpha: 0, y: -14, duration: 1 }, 0.35)
      .from(valle.querySelector('.valle__presentacion'), { autoAlpha: 0, y: 14, duration: 1 }, 0.2)
      .from(palabrasTitulo, { yPercent: 115, duration: 1.15, stagger: 0.035 }, 0.28)
      .from([valle.querySelector('.valle__descripcion'), valle.querySelector('.valle__datos'), valle.querySelector('.valle__boton')],
        { autoAlpha: 0, y: 18, duration: 1, stagger: 0.09 }, 0.75);
    raiz.classList.remove('preparando');

    // 2 · El texto deja el cielo en el primer tercio de pantalla de scroll.
    const salida = gsap.to(texto, {
      autoAlpha: 0,
      y: -36,
      ease: 'none',
      scrollTrigger: { trigger: valle, start: 'top top', end: () => `+=${Math.round(window.innerHeight * 0.36)}`, scrub: 0.4, invalidateOnRefresh: true },
    });

    // 3 · La frase, al ritmo del primer tramo (el mismo recorrido de scroll que usa mundo.js).
    gsap.set(lema, { autoAlpha: 0 });
    gsap.set(palabrasLema, { opacity: 0.16 });
    const frase = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: valle, start: 'top top', endTrigger: proyectos, end: 'top 75%', scrub: 0.6 },
    });
    frase
      .to(lema, { autoAlpha: 1, duration: 0.1 }, 0.3)
      .to(palabrasLema, { opacity: 1, duration: 0.07, stagger: 0.05 }, 0.42)
      .to({}, { duration: 0.05 }, 0.95);

    return () => {
      salida.kill();
      frase.kill();
      gsap.set([texto, lema], { clearProps: 'all' });
      titulo.innerHTML = original.titulo;
      lema.innerHTML = original.lema;
    };
  });

  // Si no hubo movimiento (preferencia del sistema o GSAP ausente), nada queda oculto.
  raiz.classList.remove('preparando');
}
