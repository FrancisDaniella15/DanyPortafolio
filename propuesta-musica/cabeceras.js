const previews = [...document.querySelectorAll('.picker a')];
const tiles = document.querySelector('.tiles');
for (let row = 0; row < 6; row++) {
  for (let col = 0; col < 8; col++) {
    const tile = document.createElement('i');
    tile.style.setProperty('--x', (100 * col / 7) + '%');
    tile.style.setProperty('--y', (100 * row / 5) + '%');
    tiles.append(tile);
  }
}

const glass = document.querySelector('#spectrum');
function paintGlass() {
  if (!glass.clientWidth || !glass.clientHeight) return;
  const width = glass.clientWidth;
  const height = glass.clientHeight;
  const density = Math.min(devicePixelRatio, 2);
  glass.width = Math.round(width * density);
  glass.height = Math.round(height * density);
  const ctx = glass.getContext('2d');
  if (!ctx) return;
  ctx.scale(density, density);
  const narrow = width <= 800;
  const count = narrow ? 40 : 96;
  const rib = width / count;
  for (let i = 0; i < count; i++) {
    const x = i / count;
    const wave = Math.sin(x * 8 + .7) * .11 + Math.sin(x * 15) * .035;
    const center = height * ((narrow ? .85 : .56) + wave);
    const spread = height * (.23 + .14 * Math.cos(x * 7));
    const hue = 233 + 49 * x;
    const strength = narrow ? .63 : .1 + .77 / (1 + Math.exp(-12 * (x - .48)));
    // Adjacent vertical slivers refract the same ribbon at slightly different heights.
    for (let j = 0; j < Math.ceil(rib); j++) {
      const phase = j / rib;
      const y = center - (1 - phase) ** 3 * spread * .55;
      const light = 76 + 12 * (1 - phase) ** 2;
      const glow = ctx.createLinearGradient(0, y-spread, 0, y+spread);
      glow.addColorStop(0, 'transparent');
      glow.addColorStop(.32, 'hsla('+hue+',58%,85%,'+strength*.52+')');
      glow.addColorStop(.56, 'hsla('+hue+',54%,'+light+'%,'+strength+')');
      glow.addColorStop(.74, 'hsla('+hue+',58%,84%,'+strength*.8+')');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(i*rib+j,y-spread,1.05,2*spread);
    }
  }
}

function selectConcept() {
  const selected = previews.find(link => link.hash === location.hash) || previews[0];
  document.body.dataset.concept = selected.hash.slice(1);
  previews.forEach(link => {
    if (link === selected) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', selectConcept);
selectConcept();
new ResizeObserver(paintGlass).observe(glass);
