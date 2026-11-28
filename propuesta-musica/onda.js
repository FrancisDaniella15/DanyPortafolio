// La onda: un solo fondo de vidrio que acompaña toda la portada.
// Sin este script (o con «reducir movimiento») el inicio conserva su imagen fija.
(() => {
  const canvas = document.querySelector(".onda__lienzo");
  const context = canvas && canvas.getContext("2d");
  if (!context) return;

  // Lo que se afina mirando la pantalla.
  const TRAMO_SUBIDA = 0.78;   // parte del tramo fijo del inicio en la que la onda termina de subir
  const BAJA_ANTES = 0.1;      // la onda empieza a bajar este tramo (en pantallas) antes de que el aro quede fijo
  const BAJA_DESPUES = 0.07;   // y termina de bajar este tramo después, antes de que la frase del aro se lea
  const ESTIRAR = 2.7;         // cuánto se estira en vertical la franja de color al cubrir
  const ACERCAR = 0.4;         // cuánto se acerca en horizontal al cubrir
  const FOCO_X = 0.8;          // hacia dónde se acerca (0 izquierda, 1 derecha)
  const FOCO_Y = 0.56;         // altura de la imagen donde vive el color
  const OSCURECER = 0.92;      // cuánto se intensifica el color al cubrir
  const OPACIDAD_ARO = 0.72;   // la onda detrás del aro
  const OPACIDAD_RESTO = 0.1;  // la onda en el resto de la página, hasta que M2 la coreografíe
  const PULSO_ANCHO = 0.16;    // ancho del pulso, en fracción de pantalla
  const PULSO_FUERZA = 1.5;    // cuánto se hincha la franja de color en el centro
  const PULSO_COLOR = 0.9;     // cuánto se intensifica el color en el centro
  const PULSO_BRILLO = 0.8;    // cuánto recupera de opacidad toda la onda en el pulso

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const portrait = window.matchMedia("(max-width: 700px), (max-aspect-ratio: 4/5)");
  const scene = document.querySelector("[data-escena='inicio']");
  const hero = scene && scene.querySelector(".hero");
  const orbit = document.querySelector("[data-orbit]");
  const glass = new Image();
  // El aro decide al cargar si se anima; la onda sigue esa misma decisión.
  const startedCalm = reducedMotion.matches;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const smooth = (from, to, value) => {
    const t = clamp((value - from) / (to - from), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const mix = (from, to, t) => from + (to - from) * t;

  let active = false;
  let pinned = false;
  let frame = 0;
  let lastPaint = null;
  let seconds = 0;
  let moved = true;
  let shownOpacity = -1;
  let shownHero = -1;
  let heroVisible = 1;
  let painted = null;

  // Dónde va la canción según el scroll.
  function score() {
    const viewport = window.innerHeight;
    let rise = 0;
    let turn = 0;
    let junction = 0; // píxeles de scroll respecto al punto en que el aro queda fijo
    if (scene) {
      const box = scene.getBoundingClientRect();
      const travel = Math.max(1, pinned ? box.height - viewport : box.height);
      rise = clamp(-box.top / travel, 0, 1);
      junction = (rise - 1) * travel;
    }
    if (orbit) {
      const box = orbit.getBoundingClientRect();
      const travel = Math.max(1, box.height - viewport);
      turn = clamp(-box.top / travel, 0, 1);
      if (turn > 0) junction = turn * travel;
    }

    const up = pinned ? smooth(0, TRAMO_SUBIDA, rise) : smooth(0.08, 0.9, rise);
    const down = smooth(-BAJA_ANTES * viewport, BAJA_DESPUES * viewport, junction);
    const cover = up * (1 - down);
    const behindRing = mix(1, OPACIDAD_ARO, smooth(0, 0.12, turn));
    const calm = mix(behindRing, OPACIDAD_RESTO, smooth(0.88, 1, turn));
    heroVisible = pinned ? 1 - smooth(0.14, 0.5, rise) : 1 - smooth(0.35, 0.85, rise);

    let beat = 0;
    const ring = window.portfolioOrbit;
    if (ring && turn > 0 && turn < 1) {
      const front = Math.round(ring.journey);
      if (front >= 0 && front < ring.count) {
        beat = Math.exp(-Math.pow((ring.journey - front) / 0.22, 2)) * (1 - cover);
      }
    }
    const opacity = calm + (1 - calm) * beat * PULSO_BRILLO;
    return { cover, opacity, beat };
  }

  function paint(state) {
    const width = canvas.width;
    const height = canvas.height;
    const tall = portrait.matches;
    const { cover, beat } = state;

    context.globalCompositeOperation = "source-over";
    context.globalAlpha = 1;
    context.clearRect(0, 0, width, height);

    // En vertical el vidrio descansa en la parte baja, como siempre en el inicio,
    // y se abre a toda la pantalla cuando la onda sube.
    const bandTop = tall ? height * 0.42 * (1 - cover) : 0;
    const band = height - bandTop;
    const base = tall
      ? band / glass.naturalHeight
      : Math.max(width / glass.naturalWidth, band / glass.naturalHeight);
    const scaleX = base * (1 + (tall ? 0 : cover * ACERCAR));
    const left = (width - glass.naturalWidth * scaleX) * (tall ? 0.62 : mix(0.5, FOCO_X, cover));

    // Cubrir es estirar solo en vertical: las costillas del vidrio no se deforman.
    const rows = band / base / (1 + cover * ESTIRAR) / 2;
    const centre = mix(glass.naturalHeight / 2, glass.naturalHeight * FOCO_Y, cover);
    const half = band / 2;
    const phase = seconds * Math.PI * 2 / 5.6;
    const strip = Math.max(2, Math.ceil(width / 320));

    for (let x = 0; x < width; x += strip) {
      const sliceWidth = Math.min(strip, width - x);
      const position = (x + sliceWidth / 2) / width;
      const angle = position * Math.PI * 2;
      const wave = 0.88 * Math.sin(angle - phase)
        + 0.12 * Math.sin(angle * 2 - phase * 2 + 0.6);
      const swell = beat * Math.exp(-Math.pow((position - 0.5) / PULSO_ANCHO, 2));
      const amplitude = band * (0.19 + 0.095 * Math.sin(position * Math.PI)) * (1 + cover * 0.2 + beat * 0.18);
      const crest = Math.round(bandTop + half + amplitude * wave * (1 - swell * 0.35));
      const sourceX = (x - left) / scaleX;
      const sourceWidth = sliceWidth / scaleX;
      const sliceRows = rows / (1 + swell * PULSO_FUERZA);
      context.drawImage(glass, sourceX, centre - sliceRows, sourceWidth, sliceRows,
        x, bandTop, sliceWidth, crest - bandTop);
      context.drawImage(glass, sourceX, centre, sourceWidth, sliceRows,
        x, crest, sliceWidth, height - crest);
      if (swell > 0.02) {
        // El pulso: el color se intensifica solo detrás de la tarjeta del centro.
        context.globalCompositeOperation = "multiply";
        context.globalAlpha = Math.min(1, swell * PULSO_COLOR);
        context.drawImage(glass, sourceX, centre - sliceRows, sourceWidth, sliceRows,
          x, bandTop, sliceWidth, crest - bandTop);
        context.drawImage(glass, sourceX, centre, sourceWidth, sliceRows,
          x, crest, sliceWidth, height - crest);
        context.globalCompositeOperation = "source-over";
        context.globalAlpha = 1;
      }
    }

    // En vertical el borde de arriba del vidrio se desvanece en lugar de cortarse.
    if (bandTop > 1) {
      const fade = context.createLinearGradient(0, bandTop, 0, bandTop + band * 0.34);
      fade.addColorStop(0, "rgba(0, 0, 0, 1)");
      fade.addColorStop(1, "rgba(0, 0, 0, 0)");
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = fade;
      context.fillRect(0, bandTop - 1, width, band * 0.34 + 1);
      context.globalCompositeOperation = "source-over";
    }

    // El color se intensifica multiplicando el lienzo sobre sí mismo.
    if (cover > 0.01) {
      context.globalCompositeOperation = "multiply";
      context.globalAlpha = Math.min(1, cover * OSCURECER);
      context.drawImage(canvas, 0, 0);
    }
  }

  function apply(state) {
    if (Math.abs(state.opacity - shownOpacity) > 0.004) {
      shownOpacity = state.opacity;
      canvas.style.opacity = state.opacity.toFixed(3);
    }
    if (scene && Math.abs(heroVisible - shownHero) > 0.004) {
      shownHero = heroVisible;
      scene.style.setProperty("--inicio-visible", heroVisible.toFixed(3));
      scene.classList.toggle("is-oculta", heroVisible < 0.02);
    }
  }

  function animate(now) {
    // Con el scroll solo se repinta si la partitura cambió; en reposo, a ritmo lento.
    let state = null;
    let due = lastPaint === null;
    if (moved) {
      moved = false;
      state = score();
      due = due || !painted
        || Math.abs(state.cover - painted.cover) > 0.002
        || Math.abs(state.beat - painted.beat) > 0.004;
      apply(state);
    }
    const calm = painted && painted.opacity < 0.2 && painted.cover < 0.01;
    if (due || now - lastPaint >= 1000 / (calm ? 16 : 32)) {
      state = state || score();
      if (lastPaint !== null) seconds += Math.min(now - lastPaint, 100) / 1000;
      lastPaint = now;
      paint(state);
      apply(state);
      painted = state;
    }
    frame = requestAnimationFrame(animate);
  }

  // El inicio solo se queda fijo si cabe entero en la ventana.
  function arrange() {
    const fits = Boolean(hero) && hero.offsetHeight <= window.innerHeight + 1;
    if (fits !== pinned && scene) {
      pinned = fits;
      scene.classList.toggle("is-fija", pinned);
      const ring = window.portfolioOrbit;
      if (ring && ring.redraw) ring.redraw();
    }
    moved = true;
  }

  function fit() {
    const density = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * density));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * density));
    painted = null;
    arrange();
  }

  function sync() {
    cancelAnimationFrame(frame);
    lastPaint = null;
    const shouldRun = !startedCalm && !reducedMotion.matches && glass.naturalWidth > 0;
    if (shouldRun !== active) {
      active = shouldRun;
      root.classList.toggle("onda-activa", active);
      if (!active && scene) {
        pinned = false;
        scene.classList.remove("is-fija", "is-oculta");
        scene.style.removeProperty("--inicio-visible");
        shownHero = -1;
        shownOpacity = -1;
      }
    }
    if (!active) return;
    fit();
    // Un primer cuadro siempre, aunque la pestaña haya cargado en segundo plano.
    const state = score();
    paint(state);
    apply(state);
    painted = state;
    if (!document.hidden) frame = requestAnimationFrame(animate);
  }

  window.addEventListener("scroll", () => { moved = true; }, { passive: true });
  new ResizeObserver(() => { if (active) fit(); }).observe(canvas);
  // El alto del inicio cambia con el idioma y con la carga de las fuentes.
  if (hero) new ResizeObserver(() => { if (active) arrange(); }).observe(hero);
  reducedMotion.addEventListener("change", sync);
  portrait.addEventListener("change", () => { moved = true; });
  document.addEventListener("visibilitychange", sync);

  // Si el teclado llega a un inicio a medio apagar, la página vuelve arriba para mostrarlo.
  // (Ya apagado del todo no recibe foco: `is-oculta` lo saca del recorrido.)
  if (hero) {
    hero.addEventListener("focusin", (event) => {
      if (active && heroVisible < 0.9 && event.target.matches(":focus-visible")) {
        window.scrollTo({ top: 0 });
      }
    });
  }

  glass.onload = sync;
  glass.src = canvas.dataset.image;
})();
