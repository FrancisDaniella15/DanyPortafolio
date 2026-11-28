import { conMovimiento } from '../movimiento.js';

// El mundo es el paisaje fijo detrás de la página (ver css/secciones/mundo.css).
// Aquí se decide qué se ve en cada punto del scroll:
//
//   arriba del todo        el valle «respira» en bucle (inicio-bucle)
//   valle → proyectos      tramo 1: la cámara avanza por el sendero
//   proyectos              la cámara espera quieta, detrás del velo
//   proyectos → cumbre     tramo 2 (vuelo al tepuy) y tramo 3 (subida a la cima)
//   cumbre                 la cámara queda quieta en la vista del amanecer
//
// Los videos no se reproducen: el scroll fija en qué segundo va cada uno. Por eso al subir
// la página, la cámara retrocede. Los clips salen de referencias/sendero/preparar-video.sh.
//
// Sin movimiento («reducir movimiento», ahorro de datos o sin GSAP) no se carga ningún
// video: solo cambia el póster según la sección que se está leyendo.

const mundo = document.querySelector('[data-mundo]');
const raiz = document.documentElement;

// Cada tramo: su clip, y qué parte horizontal del cuadro se sigue en el teléfono
// (0 = borde izquierdo, 1 = borde derecho) al empezar y al terminar.
const TRAMOS = [
  { clip: 'tramo-1', foco: [0.68, 0.72] },
  { clip: 'tramo-2', foco: [0.74, 0.52] },
  { clip: 'tramo-3', foco: [0.52, 0.6] },
];

// Cambiar este número cuando se reemplace algún video: obliga al navegador a bajarlo de nuevo.
const VERSION_VIDEO = 3;

const suave = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

if (mundo) {
  const posters = [...mundo.querySelectorAll('.mundo__poster')];
  const mostrarPoster = (indice) => posters.forEach((poster, i) => poster.classList.toggle('is-shown', i === indice));
  const ahorro = navigator.connection && navigator.connection.saveData;
  let conEscena = false;

  conMovimiento(() => {
    const valle = document.querySelector('.valle');
    const proyectos = document.querySelector('.paradas');
    const vuelo = document.querySelector('.tramo--2');
    const cumbre = document.querySelector('.cumbre');
    if (!valle || !proyectos || !vuelo || !cumbre) return undefined;
    conEscena = true;
    raiz.classList.add('cine');   // los tramos pasan a ocupar su espacio de scroll

    const ancho = window.matchMedia('(max-width: 800px)').matches ? 1280 : 1920;
    const clip = (nombre) => ({ el: mundo.querySelector(`[data-clip="${nombre}"]`), src: `video/${nombre}-${ancho}.mp4?v=${VERSION_VIDEO}`, listo: false, destino: 0 });
    const bucle = clip('inicio-bucle');
    const clips = TRAMOS.map((tramo) => clip(tramo.clip));

    // p1 va de 0 a 1 durante el tramo 1; p2 va de 0 a 2 durante los tramos 2 y 3.
    const avance = { p1: 0, p2: 0 };
    let pasoProyectos = false;   // pasada la mitad de los proyectos ya espera el tramo 2
    let visible = null;

    // Lleva un clip al punto t (0 a 1). Si el navegador aún está buscando el fotograma
    // anterior, espera: al terminar («seeked») vuelve a mirar si hay un destino más nuevo.
    const buscar = (c, t) => {
      const fin = (c.el.duration || 8) - 0.05;
      c.destino = Math.min(fin, Math.max(0, t * fin));
      if (!c.el.seeking && Math.abs(c.el.currentTime - c.destino) > 0.015) c.el.currentTime = c.destino;
    };
    clips.forEach((c) => c.el.addEventListener('seeked', () => {
      if (Math.abs(c.el.currentTime - c.destino) > 0.03) c.el.currentTime = c.destino;
    }));

    const pintar = () => {
      let indice = 0;
      let t = avance.p1;
      if (avance.p2 > 0 || pasoProyectos) {
        indice = avance.p2 < 1 ? 1 : 2;
        t = avance.p2 < 1 ? avance.p2 : avance.p2 - 1;
      }
      const quieto = indice === 0 && t < 0.004;

      // Encuadre: en el inicio el lienzo va bajado; al avanzar sube a su sitio.
      mundo.style.setProperty('--baja', (indice === 0 ? 1 - suave(t / 0.45) : 0).toFixed(3));
      const [desde, hasta] = TRAMOS[indice].foco;
      mundo.style.setProperty('--foco', (desde + (hasta - desde) * t).toFixed(3));

      // Póster de respaldo: el del fotograma más cercano.
      mostrarPoster(Math.min(posters.length - 1, indice + (t > 0.5 ? 1 : 0)));

      // Clip del tramo.
      const actual = clips[indice];
      if (actual.listo) buscar(actual, t);
      const mostrar = actual.listo ? actual : null;
      if (mostrar !== visible) {
        if (visible) visible.el.classList.remove('is-shown');
        if (mostrar) mostrar.el.classList.add('is-shown');
        visible = mostrar;
      }

      // Bucle del inicio: solo arriba del todo.
      if (bucle.listo) {
        const activo = bucle.el.classList.contains('is-shown');
        if (quieto && !activo) { bucle.el.classList.add('is-shown'); bucle.el.play().catch(() => {}); }
        if (!quieto && activo) { bucle.el.classList.remove('is-shown'); setTimeout(() => { if (!bucle.el.classList.contains('is-shown')) bucle.el.pause(); }, 750); }
      }
    };

    // Cada clip se baja entero antes de usarse, para que moverlo no dependa de la red.
    // Safari en iOS no dibuja un fotograma buscado hasta que el video se reprodujo una vez.
    let vivo = true;
    const cargar = async (c, calentar) => {
      try {
        const respuesta = await fetch(c.src);
        if (!respuesta.ok) throw new Error(String(respuesta.status));
        c.el.src = URL.createObjectURL(await respuesta.blob());
      } catch { c.el.src = c.src; }
      if (c.el.readyState < 2) await new Promise((listo) => c.el.addEventListener('loadeddata', listo, { once: true }));
      if (calentar) { try { await c.el.play(); c.el.pause(); } catch { /* sin permiso para reproducir: se ve el póster */ } }
      if (!vivo) return;
      c.listo = true;
      pintar();
    };
    if (!ahorro) {
      (async () => {
        await Promise.all([cargar(bucle, false), cargar(clips[0], true)]);
        await cargar(clips[1], true);
        await cargar(clips[2], true);
      })();
    }

    const tramo1 = gsap.to(avance, {
      p1: 1, ease: 'none', onUpdate: pintar,
      scrollTrigger: { trigger: valle, start: 'top top', endTrigger: proyectos, end: 'top 75%', scrub: 0.6 },
    });
    const tramo2 = gsap.to(avance, {
      p2: 2, ease: 'none', onUpdate: pintar,
      scrollTrigger: { trigger: vuelo, start: 'top 85%', endTrigger: cumbre, end: 'top 14%', scrub: 0.6 },
    });
    const mitad = ScrollTrigger.create({
      trigger: proyectos,
      start: 'center center',
      onEnter: () => { pasoProyectos = true; pintar(); },
      onLeaveBack: () => { pasoProyectos = false; pintar(); },
    });
    pintar();

    const refrescar = () => ScrollTrigger.refresh();
    window.addEventListener('load', refrescar, { once: true });

    return () => {
      vivo = false;
      conEscena = false;
      window.removeEventListener('load', refrescar);
      tramo1.kill(); tramo2.kill(); mitad.kill();
      [bucle, ...clips].forEach((c) => { c.el.pause(); c.el.classList.remove('is-shown'); });
      raiz.classList.remove('cine');
      quieta();
    };
  });

  // Sin escena: el póster acompaña a la sección que se lee. Nada se mueve con el scroll.
  const secciones = [['.valle', 0], ['.paradas', 1], ['.cumbre', 3]]
    .map(([selector, poster]) => ({ el: document.querySelector(selector), poster }))
    .filter((seccion) => seccion.el);
  function quieta() {
    const medio = window.innerHeight / 2;
    let actual = secciones[0];
    secciones.forEach((seccion) => { if (seccion.el.getBoundingClientRect().top <= medio) actual = seccion; });
    if (!actual) return;
    mostrarPoster(actual.poster);
    mundo.style.setProperty('--baja', actual.poster === 0 ? 1 : 0);
  }
  window.addEventListener('scroll', () => { if (!conEscena) quieta(); }, { passive: true });
  if (!conEscena) quieta();
}
