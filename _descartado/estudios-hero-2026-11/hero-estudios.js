const canvas = document.querySelector('.artboard canvas');
const ctx = canvas.getContext('2d');
const choices = [...document.querySelectorAll('.studies a')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const tau = 2 * Math.PI;
let frame;
let last = -100;

// Draw fine radial folds in overlapping, cupped petals. The back petals are drawn first.
function flower(t) {
  const petals = [];
  const tilt = .63;
  for (let layer = 0; layer < 3; layer++) {
    const count = 9 - layer;
    for (let petal = 0; petal < count; petal++) {
      const angle = tau * petal / count + layer * .51 + .09 * Math.sin(t * .27);
      petals.push({angle, layer, depth: Math.sin(angle) * .5 + layer * .65});
    }
  }
  petals.sort((a,b) => a.depth - b.depth);
  ctx.lineWidth = .006;
  for (const {angle, layer} of petals) {
    for (let j = 0; j <= 106; j++) {
      const v = j / 53 - 1;
      const a = angle + v * .41;
      const gleam = .5 + .5 * Math.cos(a * 2.2 - 1.7 + v * 2.2 + .12 * Math.sin(t*.6));
      const light = 27 + 46*gleam + 8*Math.cos(j * 1.8);
      ctx.strokeStyle = 'hsl(' + (16 + 21*gleam) + ' 62% ' + light + '%)';
      ctx.beginPath();
      for (let k = 0; k <= 20; k++) {
        const u = k / 20;
        const r = (.075 + u * (.88 - layer*.18)) * (1 - .22 * v*v*u);
        const theta = angle + v*(.12+.35*Math.sin(u*2.25)) + .13*u*u;
        const z = .43*u*u + layer*.11 + .19*v*v*u - .16*Math.sin(Math.PI*u);
        const x = r*Math.cos(theta), y = r*Math.sin(theta);
        const sy = y*Math.cos(tilt) - z*Math.sin(tilt);
        const px=x*.97+sy*.22, py=sy*.97-x*.22;
        if (k === 0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
      }
      ctx.stroke();
    }
  }
}
function relief(t) {
  for (let row = 0; row < 94; row++) {
    const d = row / 93;
    ctx.beginPath();
    for (let col = 0; col <= 150; col++) {
      const x = col/75 - 1;
      const swell = Math.exp(-4*(x*x + (d-.50)**2));
      const wave = Math.sin(x*5.6 + d*7 + t*.48)*.15 + Math.cos(x*2.9-d*5+t*.18)*.23;
      const y = (d-.5)*.88 + x*.20 + swell*(wave-.17);
      if (!col) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.lineWidth = .0027;
    ctx.strokeStyle = 'hsl('+(174+d*91)+' 76% '+(69+d*10)+'%)';
    ctx.stroke();
  }
}
function render(t=0) {
  cancelAnimationFrame(frame);
  if (document.body.dataset.study === 'valle' || document.hidden) return;
  const w=canvas.clientWidth, h=canvas.clientHeight, ratio=Math.min(devicePixelRatio,2);
  if (!w || !h) return;
  if(canvas.width !== Math.round(w*ratio) || canvas.height !== Math.round(h*ratio)){
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  }
  if(t-last>60 || t===0){
    ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);
    const scale=Math.min(canvas.width*.49,canvas.height*.60);
    ctx.setTransform(scale,0,0,scale,canvas.width*.5,canvas.height*.52);
    (document.body.dataset.study==='flor'?flower:relief)(reduced.matches?0:t/1000);
    last=t;
  }
  if (!reduced.matches) frame=requestAnimationFrame(render);
}
function selectStudy(){
  const chosen=choices.find(a=>a.hash===location.hash)||choices[0];
  document.body.dataset.study=chosen.hash.slice(1);
  choices.forEach(a=>a.setAttribute('aria-current',String(a===chosen)));
  render();
}
window.addEventListener('hashchange',selectStudy);
new ResizeObserver(()=>render()).observe(document.querySelector('.artboard'));
document.addEventListener('visibilitychange',()=>render());
reduced.addEventListener('change',()=>render());
selectStudy();

const valleyStage = document.querySelector('.valley');
const scene = valleyStage.closest('.hero');
function settleValley() {
  valleyStage.style.removeProperty('--yaw');
  valleyStage.style.removeProperty('--pitch');
}
scene.addEventListener('pointermove', event => {
  if (document.body.dataset.study !== 'valle' || reduced.matches || event.pointerType !== 'mouse') return;
  const rect = scene.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  valleyStage.style.setProperty('--yaw', (x * 16) + 'deg');
  valleyStage.style.setProperty('--pitch', (-y * 9) + 'deg');
});
scene.addEventListener('pointerleave', settleValley);
reduced.addEventListener('change', settleValley);
