const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// Small event/DOM model for navigation logic, not a browser or visual test.
class Element {
  constructor(tag = 'div', id = '') {
    this.tagName = tag; this.id = id; this.attrs = {}; this.dataset = {};
    this.children = []; this.events = {}; this.hidden = false; this._text = '';
  }
  set textContent(value) { this._text = value; this.children = []; }
  get textContent() { return this._text + this.children.map(c => c.textContent).join(''); }
  setAttribute(key, value) { this.attrs[key] = value; }
  getAttribute(key) { return this.attrs[key] ?? null; }
  removeAttribute(key) { delete this.attrs[key]; }
  hasAttribute(key) { return key in this.attrs; }
  append(...nodes) { this.children.push(...nodes); }
  replaceChildren(...nodes) { this._text = ''; this.children = nodes; }
  querySelector(selector) {
    for (const child of this.children) {
      if (selector === '.roll-track' && child.className === 'roll-track') return child;
      const nested = child.querySelector(selector); if (nested) return nested;
    }
    return null;
  }
  addEventListener(type, fn) { (this.events[type] ||= []).push(fn); }
  async click(extra = {}) {
    const event = { currentTarget: this, preventDefault() { this.prevented = true; }, ...extra };
    for (const fn of this.events.click || []) await fn(event);
    return event;
  }
  focus() { this.focused = true; }
  scrollIntoView() { this.scrolled = true; }
}
function accessibleText(node) {
  return node.getAttribute('aria-hidden') === 'true' ? '' : node._text + node.children.map(accessibleText).join('');
}
function setup(url = 'https://local.test/?v=brass', clipboardFails = false) {
  const ids = {};
  ['home','case-view','inicio','proyectos','sobre-mi','apps','herramientas','contacto',
    'case-title','case-description','case-summary','case-contributions','case-stages',
    'case-delivery-title','case-delivery','next-project','career-toggle','more-career',
    'copy-email','copy-status'].forEach(id => ids[id] = new Element('div', id));
  ids['case-view'].hidden = true; ids['more-career'].hidden = true;
  ids['career-toggle'].setAttribute('aria-expanded','false');
  ids['career-toggle'].textContent = 'Ver toda mi trayectoria';
  ids['next-project'].textContent = 'Siguiente proyecto';
  ids['copy-email'].textContent = 'Copiar correo';
  const homeIds = new Set(['inicio','proyectos','sobre-mi','apps','herramientas','contacto']);
  ids.home.contains = node => homeIds.has(node.id);
  const projectLinks = ['carbon','sozialens','portalfi'].map(id => {
    const el = new Element('a'); el.dataset.project = id;
    el.setAttribute('data-project', id); el.setAttribute('href','#proyecto-'+id); return el;
  });
  const homeLinks = [...homeIds].map(id => { const el = new Element('a'); el.setAttribute('href','#'+id); return el; });
  const variantLinks = ['brass','noir'].map(id => { const el = new Element('a'); el.dataset.variantLink = id; return el; });
  const back = new Element('button');
  const time = new Element('time');
  const document = {
    documentElement: new Element('html'),
    getElementById: id => ids[id], createElement: tag => new Element(tag),
    querySelectorAll: selector => ({
      '[data-variant-link]': variantLinks, '[data-roll]': [ids['career-toggle'],ids['next-project'],ids['copy-email']],
      '[data-project]': projectLinks, 'a[href^="#"]': [...projectLinks,...homeLinks], '[data-back]': [back]
    })[selector] || [],
    querySelector: selector => selector === '[data-caracas-time]' ? time : projectLinks.find(e => selector === '[data-project="'+e.dataset.project+'"]')
  };
  const location = {};
  function navigate(value) { const target = new URL(value, location.href || url); location.href = target.href; location.search = target.search; location.hash = target.hash; }
  navigate(url);
  const events = {}, copies = [];
  const window = { setInterval: () => 1, history: { pushState: (_,__,value)=>navigate(value), replaceState: (_,__,value)=>navigate(value) }, addEventListener: (name,fn)=>events[name]=fn };
  const navigator = { clipboard: { writeText: async text => { if (clipboardFails) throw new Error('unavailable'); copies.push(text); } } };
  const context = vm.createContext({ window, document, location, navigator, URL, URLSearchParams, Intl, Date });
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../content.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(__dirname,'prototipo.js'),'utf8'),context);
  return { ids, document, window, location, projectLinks, homeLinks, variantLinks, back, copies, events };
}

test('each card opens its actual case, next works and return focuses its card', async () => {
  const env = setup();
  for (const link of env.projectLinks) {
    await link.click(); const data = env.window.DanyProjects[link.dataset.project];
    assert.equal(env.ids.home.hidden,true); assert.equal(env.ids['case-view'].hidden,false);
    assert.equal(env.ids['case-title'].textContent,data.name);
    assert.equal(env.ids['case-contributions'].children.length,data.contributions.length);
    assert.equal(env.ids['case-stages'].children.length,data.stages.length);
    assert.equal(env.location.hash,'#proyecto-'+link.dataset.project);
    assert.equal(env.ids['case-title'].focused,true);
    await env.back.click();
    assert.equal(env.ids.home.hidden,false); assert.equal(env.ids['case-view'].hidden,true);
    assert.equal(env.location.hash,'#proyectos'); assert.equal(link.focused,true);
  }
  await env.projectLinks[0].click(); await env.ids['next-project'].click();
  assert.equal(env.ids['case-title'].textContent,'Sozialens');
});
test('career toggle exposes and collapses five additional experiences without duplicate labels', async () => {
  const {ids} = setup(); const toggle = ids['career-toggle'];
  await toggle.click(); assert.equal(ids['more-career'].hidden,false);
  assert.equal(toggle.getAttribute('aria-expanded'),'true'); assert.equal(accessibleText(toggle),'Mostrar menos');
  await toggle.click(); assert.equal(ids['more-career'].hidden,true);
  assert.equal(accessibleText(toggle),'Ver toda mi trayectoria');
});
test('variant switching preserves the open case and direct links open the correct case', async () => {
  const env = setup('https://local.test/?v=noir#proyecto-portalfi');
  assert.equal(env.document.documentElement.dataset.variant,'noir');
  assert.equal(env.ids['case-title'].textContent,'PortalFi');
  await env.variantLinks[0].click();
  assert.equal(env.document.documentElement.dataset.variant,'brass');
  assert.equal(env.location.hash,'#proyecto-portalfi'); assert.equal(env.location.search,'?v=brass');
  assert.equal(env.ids['case-view'].hidden,false);
  await env.homeLinks.find(e=>e.getAttribute('href')==='#contacto').click();
  assert.equal(env.ids.home.hidden,false); assert.equal(env.ids.contacto.focused,true);
});
test('email copy gives success and a usable fallback', async () => {
  const success=setup(); await success.ids['copy-email'].click();
  assert.deepEqual(success.copies,['cova.francis15@gmail.com']);
  assert.equal(success.ids['copy-status'].textContent,'Correo copiado');
  const fallback=setup('https://local.test/',true); await fallback.ids['copy-email'].click();
  assert.equal(fallback.ids['copy-status'].textContent,'Puedes seleccionar el correo y copiarlo.');
});
test('modified clicks retain the native link behavior', async()=>{
  const env=setup(); const event=await env.projectLinks[0].click({ctrlKey:true});
  assert.equal(event.prevented,undefined); assert.equal(env.ids.home.hidden,false);
});
