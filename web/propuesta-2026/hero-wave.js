(() => {
  const canvas = document.querySelector(".hero-wave");
  const context = canvas.getContext("2d");
  if (!context) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const portrait = window.matchMedia("(max-width: 700px), (max-aspect-ratio: 4/5)");
  const glass = new Image();
  let visible = false;
  let frame = 0;
  let lastPaint = null;
  let seconds = 0;

  function paint() {
    const width = canvas.width;
    const height = canvas.height;
    const scale = portrait.matches
      ? height / glass.naturalHeight
      : Math.max(width / glass.naturalWidth, height / glass.naturalHeight);
    const imageWidth = glass.naturalWidth * scale;
    const imageHeight = glass.naturalHeight * scale;
    const left = (width - imageWidth) * (portrait.matches ? 0.62 : 0.5);
    const top = (height - imageHeight) / 2;
    const sourceTop = -top / scale;
    const half = height / 2;
    const sourceHalf = half / scale;
    const phase = seconds * Math.PI * 2 / 5.6;
    const strip = Math.max(2, Math.ceil(width / 320));

    // Bend the color vertically in thin slices. Each glass rib keeps its x position.
    for (let x = 0; x < width; x += strip) {
      const sliceWidth = Math.min(strip, width - x);
      const position = (x + sliceWidth / 2) / width;
      const angle = position * Math.PI * 2;
      const wave = 0.88 * Math.sin(angle - phase)
        + 0.12 * Math.sin(angle * 2 - phase * 2 + 0.6);
      const amplitude = height * (0.19 + 0.095 * Math.sin(position * Math.PI));
      const crest = Math.round(half + amplitude * wave);
      const sourceX = (x - left) / scale;
      const sourceWidth = sliceWidth / scale;
      context.drawImage(glass, sourceX, sourceTop, sourceWidth, sourceHalf,
        x, 0, sliceWidth, crest);
      context.drawImage(glass, sourceX, sourceTop + sourceHalf, sourceWidth, sourceHalf,
        x, crest, sliceWidth, height - crest);
    }
  }

  function animate(now) {
    if (lastPaint === null || now - lastPaint >= 1000 / 32) {
      if (lastPaint !== null) seconds += Math.min(now - lastPaint, 100) / 1000;
      lastPaint = now;
      paint();
    }
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frame);
    lastPaint = null;
    if (!visible || document.hidden || reducedMotion.matches || !glass.naturalWidth) return;
    const density = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * density));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * density));
    frame = requestAnimationFrame(animate);
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas.parentElement);
  new ResizeObserver(sync).observe(canvas);
  reducedMotion.addEventListener("change", sync);
  portrait.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  glass.onload = sync;
  glass.src = canvas.dataset.image;
})();
