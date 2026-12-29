// The 3D miniature world behind the page. If 3D is unavailable the page still works on plain blue.
{
const canvas = document.getElementById('world');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const C = { blue: '#004aad', deep: '#0c1c57', mid: '#2f7be0', sky: '#9cc4f7', pink: '#ffcbd8', rose: '#ff9db4', red: '#ff5338', white: '#ffffff', skin: ['#8d5a3b', '#c68a5e', '#e0ac82'] };
let R;
try { R = new THREE.WebGLRenderer({ canvas, antialias: true }); } catch { canvas.remove(); }
if (R) {
const scene = new THREE.Scene(); scene.background = new THREE.Color(C.blue);
const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 220);
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
scene.add(new THREE.HemisphereLight('#ffffff', '#8aa0ff', 2));
const sun = new THREE.DirectionalLight('#fff3ea', 2.3); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04;
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 100 });
scene.add(sun, sun.target);

const mats = {}, mat = c => mats[c] ??= new THREE.MeshLambertMaterial({ color: c });
const put = (g, c, x, y, z, p = scene) => { const m = new THREE.Mesh(g, typeof c === 'string' ? mat(c) : c); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
// y is the underside of the shape
const box = (w, h, d, c, x, y, z, p) => put(new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, p);
const cyl = (r, h, c, x, y, z, p, r2 = r, n = 28) => put(new THREE.CylinderGeometry(r2, r, h, n), c, x, y + h / 2, z, p);
const ball = (r, c, x, y, z, p) => put(new THREE.SphereGeometry(r, 20, 14), c, x, y, z, p);
const group = (x, y = 0, z = 0, p = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const shape = (pts, depth, c, x, y, z, p) => { const s = new THREE.Shape(pts.map(a => new THREE.Vector2(...a))); return put(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }), c, x, y, z, p); };
function sign(text, w, h, bg, fg, x, y, z, p) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const paint = () => { const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('\n'); let s = c.height / lines.length * .95; g.font = `700 ${s}px Calibri, Carlito, sans-serif`;
    s *= Math.min(1, 900 / Math.max(...lines.map(l => g.measureText(l).width))); g.font = `700 ${s}px Calibri, Carlito, sans-serif`;
    lines.forEach((l, i) => g.fillText(l, 512, c.height * (i + .54) / lines.length)); t.needsUpdate = true; };
  paint(); document.fonts?.load('700 40px Carlito').then(paint).catch(() => {});
  return put(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: t }), x, y, z, p);
}
const tree = (x, z, s = 1, p) => { const g = group(x, 0, z, p); cyl(.13, 1, C.deep, 0, 0, 0, g); ball(.85, C.rose, 0, 1.6, 0, g); ball(.6, C.pink, .45, 2.2, .1, g); g.scale.setScalar(s); };
function container(x, y, z, c, w, p) { const g = group(x, y, z, p); box(w, 2.2, 2.2, c, 0, 0, 0, g); for (let i = -w / 2 + .3; i < w / 2 - .1; i += .45) box(.14, 1.9, .08, c, i, .15, 1.12, g); box(w + .06, .14, 2.28, C.deep, 0, 0, 0, g); return g; }
const person = (x, y, z, shirt, p, skin = 0) => { const g = group(x, y, z, p); cyl(.27, .85, shirt, 0, 0, 0, g, .2, 14); ball(.23, C.skin[skin % 3], 0, 1.05, 0, g); const h = ball(.25, C.deep, 0, 1.12, -.05, g); h.scale.set(1, .85, 1); return g; };

// Ground and road
const GAP = 26, END = GAP * 9, ROAD = 5.4;
const ground = put(new THREE.PlaneGeometry(420, 200), C.blue, 90, 0, 0); ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
// The light brightens the ground slightly, so darken it to land on the exact base colour
ground.material = new THREE.MeshLambertMaterial({ color: C.blue }); ground.material.color.r *= .885; ground.material.color.g *= .885; ground.material.color.b *= .915;
const flat = (w, d, c, x, z, y = .02) => { const m = put(new THREE.BoxGeometry(w, .04, d), c, x, y, z); m.castShadow = false; return m; };
flat(END + 13, 4.4, C.deep, END / 2 - .5, ROAD);
for (let x = -5; x < END + 5; x += 3) flat(1.4, .16, C.pink, x, ROAD, .06);
const pad = (i, c, w = 17, d = 13) => { flat(w, d, c, i * GAP, -4.2, .05); return group(i * GAP, .08, -4); };
for (let i = 0; i < 9; i++) { const x = i * GAP + GAP / 2; tree(x, -1, 1.1); tree(x + 1.8, -4.5, .85); tree(x - 1.4, -8, 1.25); tree(x + .6, 10.5, .9); }

const tick = []; // idle animations

{ // 0 Factory gate
  const g = pad(0, C.mid);
  box(11, 5, 6, C.pink, -1.5, 0, -2.5, g);
  for (let i = 0; i < 4; i++) { shape([[0, 0], [2.75, 0], [0, 1.9]], 6, C.white, -7 + i * 2.75, 5, -5.5, g); box(.06, 1.4, 5.2, C.sky, -7.03 + i * 2.75, 5.2, -2.5, g); }
  for (let i = 0; i < 2; i++) { box(2.6, 3.2, .2, C.deep, -4.8 + i * 3.4, 0, .5, g); for (let k = 0; k < 5; k++) box(2.3, .06, .08, C.mid, -4.8 + i * 3.4, .5 + k * .55, .64, g); }
  box(3, 1.2, .1, C.sky, 2.1, 2.2, .52, g); box(.1, 1.2, .16, C.white, 2.1, 2.2, .52, g);
  box(10, .22, 1.5, C.red, -1.7, 3.9, 1.1, g);
  cyl(.7, 9, C.white, 5.2, 0, -4, g, .5); cyl(.62, 1, C.red, 5.2, 7, -4, g, .56);
  container(5.6, 0, 1.6, C.red, 6.4, g); container(5.2, 2.2, 1.6, C.white, 6.4, g);
  sign('SRABONTI', 5.2, 1.3, C.white, C.deep, 5.2, 3.32, 2.8, g); sign('AKTER', 5.2, 1.3, C.red, C.white, 5.6, 1.12, 2.8, g);
  const puffs = [0, 1, 2].map(i => ball(.8, C.white, 5.2, 10, -4, g));
  tick.push(t => puffs.forEach((p, i) => { const f = (t * .12 + i / 3) % 1; p.position.set(5.2 + f * 3, 9.3 + f * 4, -4); p.scale.setScalar(Math.sin(f * Math.PI) * 1.2 + .01); }));
}
{ // 1 Campus
  const g = pad(1, C.sky);
  box(13, .5, 7, C.white, 0, 0, -2, g); box(12, .4, 6.4, C.white, 0, .5, -2.2, g);
  box(11, 5, 4.4, C.pink, 0, .9, -2.9, g);
  for (let i = 0; i < 6; i++) cyl(.32, 4.4, C.white, -4.6 + i * 1.84, .9, .3, g);
  box(11.6, .7, 6, C.white, 0, 5.3, -2, g); shape([[-6, 0], [6, 0], [0, 2.4]], 5.8, C.red, 0, 6, -4.8, g);
  const face = put(new THREE.CylinderGeometry(.75, .75, .14, 32), C.white, 0, 6.95, 1.05, g); face.rotation.x = Math.PI / 2;
  const hand = box(.1, .55, .06, C.deep, 0, 0, 0, group(0, 6.95, 1.18, g)); tick.push(t => hand.parent.rotation.z = -t * .4);
  box(1.8, 3, .1, C.deep, 0, .9, -.66, g); for (const x of [-3.7, 3.7]) box(1.4, 2, .1, C.sky, x, 1.8, -.66, g);
  person(-3.2, 0, 3, C.red, g, 1); person(-2.4, 0, 3.4, C.white, g, 2); person(4, 0, 3, C.deep, g);
  for (let i = 0; i < 4; i++) box(2 - i * .2, .35, 1.4, [C.red, C.white, C.mid, C.rose][i], 6.6, i * .35, 2.6, g).rotation.y = i * .25;
}
{ // 2 Production line
  const g = pad(2, C.pink);
  for (const [x, h] of [[-6, 6], [-3.4, 7.4]]) { cyl(1.15, h, C.white, x, 0, -4, g); cyl(1.2, 1.1, C.red, x, h, -4, g, .25); cyl(1.18, .3, C.mid, x, h * .55, -4, g); }
  box(3.4, 3.6, 3, C.mid, -5, 0, .4, g); box(2, 1.2, .1, C.sky, -5, 1.9, 1.92, g); box(.4, .4, .12, C.red, -6, .8, 1.94, g); cyl(.35, 2, C.white, -5.6, 3.6, 0, g);
  box(12, .3, 1.7, C.deep, 2.2, 1.1, .6, g); for (let i = 0; i < 6; i++) box(.22, 1.1, 1.4, C.white, -3 + i * 2.1, 0, .6, g);
  const items = [0, 1, 2, 3].map(() => { const b = group(0, 1.4, .6, g); box(1.1, .95, 1.1, C.red, 0, 0, 0, b); box(1.12, .97, .22, C.white, 0, 0, 0, b); return b; });
  tick.push(t => items.forEach((b, i) => b.position.x = -3.2 + ((t * .9 + i * 2.75) % 11)));
  const arm = group(3, 0, -2.6, g); cyl(1, .7, C.deep, 0, 0, 0, arm); cyl(.6, .9, C.red, 0, .7, 0, arm);
  const a1 = group(0, 1.5, 0, arm); box(.65, 3.3, .65, C.red, 0, 0, 0, a1); ball(.55, C.deep, 0, 3.3, 0, a1);
  const a2 = group(0, 3.3, 0, a1); box(.5, .5, 3, C.red, 0, -.25, 1.5, a2); box(.8, .3, .8, C.deep, 0, -.7, 2.9, a2); box(.12, .5, .5, C.white, -.35, -1.15, 2.9, a2); box(.12, .5, .5, C.white, .35, -1.15, 2.9, a2);
  tick.push(t => { arm.rotation.y = Math.sin(t * .8) * .55; a1.rotation.x = .12 + Math.sin(t * 1.6) * .1; a2.rotation.x = .25 + Math.sin(t * 1.6) * .16; });
  person(6.6, 0, -1.6, C.white, g, 1); person(-1.2, 0, 3.2, C.mid, g, 2);
}
// 3 Medical workstation on a turntable
const cart = (() => {
  const g = pad(3, C.sky); cyl(5.2, .5, C.white, 0, 0, -.6, g, 5.2, 64); cyl(4.7, .16, C.red, 0, .5, -.6, g, 4.7, 64);
  const c = group(0, .7, -.6, g);
  for (const [x, z] of [[-1.7, -1.2], [1.7, -1.2], [-1.7, 1.2], [1.7, 1.2]]) { const w = cyl(.36, .26, C.deep, x, .24, z, c); w.rotation.z = Math.PI / 2; box(.34, .3, .34, C.mid, x, .62, z, c); }
  box(4.2, .35, 3.1, C.white, 0, .85, 0, c); box(.8, 3.2, .8, C.mid, 0, 1.2, -.7, c);
  box(3.6, 1.9, 2.4, C.white, 0, 2.2, 0, c);
  for (let i = 0; i < 3; i++) { box(3.3, .5, .1, C.pink, 0, 2.3 + i * .6, 1.22, c); box(.9, .1, .12, C.deep, 0, 2.5 + i * .6, 1.32, c); }
  box(4.4, .22, 3.1, C.mid, 0, 4.1, .1, c); box(1.7, .1, .7, C.deep, -.6, 4.32, .9, c); box(.35, .08, .5, C.white, .8, 4.32, .9, c);
  box(.24, 2, .24, C.deep, 0, 4.3, -1, c); box(3.2, 2, .16, C.deep, 0, 5.3, -.8, c);
  const s = document.createElement('canvas'); s.width = 512; s.height = 320; const q = s.getContext('2d'); const tx = new THREE.CanvasTexture(s); tx.colorSpace = THREE.SRGBColorSpace;
  put(new THREE.PlaneGeometry(2.95, 1.75), new THREE.MeshBasicMaterial({ map: tx }), 0, 6.3, -.71, c);
  const beat = f => { q.fillStyle = C.white; q.fillRect(0, 0, 512, 320); q.fillStyle = C.sky; for (let i = 0; i < 3; i++) q.fillRect(30 + i * 156, 230, 140, 58); q.strokeStyle = C.red; q.lineWidth = 9; q.lineJoin = 'round'; q.beginPath();
    for (let x = 20; x < 492; x += 4) { const u = ((x / 236 - f) % 1 + 1) % 1; const y = u > .4 && u < .46 ? -30 : u >= .46 && u < .53 ? 95 : u >= .53 && u < .58 ? -50 : 0; q.lineTo(x, 135 - y); } q.stroke(); tx.needsUpdate = true; };
  beat(0); let last = 0; tick.push((t, near) => { if (near === 3 && t - last > .05) { last = t; beat(t * .35); } });
  box(.5, .9, .5, C.red, 2.6, 3.3, .3, c); box(.2, .2, 1.1, C.deep, -2.3, 3.8, .2, c); cyl(.05, 2.6, C.white, 1.9, 4.3, -1.2, c); box(.6, .9, .25, C.pink, 1.9, 6, -1.2, c);
  box(.9, .28, .06, C.red, -1, 2.9, -1.24, c).castShadow = false; box(.28, .9, .06, C.red, -1, 2.59, -1.24, c).castShadow = false;
  person(-6.8, 0, 1.6, C.white, g, 1).scale.setScalar(1.9); 
  return c;
})();
{ // 4 Cement plant
  const g = pad(4, C.sky);
  for (let i = 0; i < 4; i++) { box(3.4, 2.1, 3.4, i % 2 ? C.white : C.pink, -5.4, i * 2.3, -3, g); box(3.8, .2, 3.8, C.red, -5.4, i * 2.3 + 2.1, -3, g); box(1.6, .8, .08, C.mid, -5.4, i * 2.3 + .6, -1.28, g); }
  shape([[-1.9, 0], [1.9, 0], [0, 1.3]], 3.8, C.red, -5.4, 9.2, -4.9, g);
  for (const x of [3.4, 6.4]) { cyl(1.4, 5.6, C.white, x, 0, -3.6, g); cyl(1.45, .9, C.mid, x, 5.6, -3.6, g, .5); cyl(1.43, .3, C.red, x, 3.6, -3.6, g); }
  const belt = group(-3.6, 7.2, -3, g); belt.rotation.z = -.13; box(9, .5, .9, C.deep, 4.4, 0, 0, belt); box(9, .1, 1.1, C.red, 4.4, .5, 0, belt); box(.4, 6, .4, C.white, .2, 0, -3, g);
  const kiln = group(-.2, 1.9, .4, g); kiln.rotation.z = -.06; const drum = group(0, 0, 0, kiln);
  const d = cyl(.95, 7.4, C.pink, 0, 0, 0, drum); d.position.y = 0; d.rotation.z = Math.PI / 2;
  for (const x of [-2.5, 0, 2.5]) { const r = cyl(1.1, .4, C.red, 0, 0, 0, drum); r.position.set(x, 0, 0); r.rotation.z = Math.PI / 2; for (let k = 0; k < 4; k++) { const b = box(.42, .3, .3, C.white, 0, 0, 0, drum); b.position.set(x, Math.cos(k * 1.571) * 1.02, Math.sin(k * 1.571) * 1.02); b.rotation.x = k * 1.571; } }
  tick.push(t => drum.rotation.x = t * .9);
  for (const x of [-2.6, 2.2]) box(.7, .9, 1.7, C.deep, x, 0, .4, g);
  for (let k = 0; k < 3; k++) for (let i = 0; i < 4 - k; i++) { box(1.2, .42, .8, C.white, 4 + i * 1.3 + k * .65, k * .44, 2.6, g); box(.3, .44, .82, C.red, 4 + i * 1.3 + k * .65, k * .44, 2.6, g); }
  [[-5.6, 2.2, C.red], [-4.6, 2.7, C.white], [-3.6, 2.3, C.deep]].forEach(([x, z, c], i) => { const p = person(x, 0, z, c, g, i); p.scale.setScalar(1.25); ball(.28, C.red, 0, 1.17, 0, p).scale.y = .8; cyl(.31, .04, C.red, 0, 1.12, 0, p); });
}
{ // 5 Stage
  const g = pad(5, C.pink);
  box(12, 1, 5, C.deep, 0, 0, -3, g); box(12.2, .16, 5.2, C.red, 0, 1, -3, g);
  for (const x of [-5.6, 5.6]) box(.35, 7, .35, C.white, x, 1, -4.9, g); box(11.6, .35, .35, C.white, 0, 7.8, -4.9, g);
  box(9, 4.6, .2, C.white, 0, 2.6, -5, g); sign('Leadership', 8.6, 4.2, C.blue, C.white, 0, 4.9, -4.86, g);
  for (let i = 0; i < 5; i++) { const l = cyl(.32, .6, C.red, -4.4 + i * 2.2, 7.1, -4.6, g, .2); tick.push(t => l.rotation.x = -.4 + Math.sin(t * 1.4 + i) * .25); }
  box(.9, 1.3, .6, C.white, -3, 1.16, -1.7, g); person(-3, 1.16, -2.5, C.red, g, 1).scale.setScalar(1.35); person(1.4, 1.16, -2.4, C.white, g, 2).scale.setScalar(1.25); person(3, 1.16, -2.4, C.sky, g).scale.setScalar(1.25);
  const fans = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) fans.push(person(-5.6 + i * 1.4 + (r % 2) * .5, 0, .8 + r * 1.2, [C.white, C.red, C.mid, C.deep, C.sky][(i * 3 + r * 2) % 5], g, i + r));
  tick.push((t, near) => { if (near === 5) fans.forEach((p, i) => p.position.y = Math.max(0, Math.sin(t * 4 + i * 1.9)) * .22); });
}
{ // 6 Craft shop
  const g = pad(6, C.pink);
  box(8, 4.6, 4, C.white, -2.4, 0, -3, g); box(7.4, .3, 1.5, C.deep, -2.4, 1.5, -.5, g); box(7.2, 1.5, 1.1, C.mid, -2.4, 0, -.5, g);
  box(6.8, 2, .1, C.sky, -2.4, 2.1, -.98, g);
  for (let i = 0; i < 8; i++) { const a = box(1, .16, 2.4, i % 2 ? C.white : C.red, -5.9 + i, 4.1, .1, g); a.rotation.x = .38; }
  box(8.2, 1.7, .4, C.deep, -2.4, 4.9, -1.2, g); sign('Srabon’s Craft', 7.8, 1.4, C.deep, C.white, -2.4, 5.75, -.98, g);
  [[-5, C.red], [-3.6, C.pink], [-.6, C.sky]].forEach(([x, c], i) => { cyl(.3, .7, c, x, 1.8, -.4, g, .4); ball(.32, [C.white, C.rose, C.red][i], x, 2.75, -.4, g); });
  box(.8, .8, .8, C.rose, -2.2, 1.8, -.4, g); box(.82, .82, .18, C.white, -2.2, 1.8, -.4, g);
  // Easel with a painting
  const e = group(4.4, 0, -1, g); e.rotation.y = .25;
  for (const k of [-1, 1]) { const l = box(.18, 5.4, .18, C.deep, k * .9, 0, 0, e); l.rotation.z = k * .14; } const b = box(.18, 5.2, .18, C.deep, 0, 0, -1.1, e); b.rotation.x = .2;
  box(3.2, .2, .6, C.deep, 0, 1.7, .25, e); box(3.2, 2.7, .16, C.white, 0, 1.9, .25, e);
  ball(.5, C.red, .8, 3.8, .3, e).scale.z = .15; shape([[-1.4, 0], [1.4, 0], [.5, 1.2], [-.1, .6], [-.7, 1.5]], .06, C.mid, 0, 2.05, .34, e);
  // Palette and brushes, as in the logo
  const p = cyl(1.7, .22, C.white, 4.8, .1, 3, g, 1.7, 40); p.scale.z = .72; [[-.9, .1, C.red], [-.4, -.6, C.mid], [.4, -.65, C.rose], [1, -.1, C.sky], [-.4, .6, C.deep]].forEach(([x, z, c]) => cyl(.28, .14, c, 4.8 + x, .32, 3 + z, g));
  cyl(.75, 1.4, C.mid, -5.6, 0, 2.6, g, .85); const brushes = [-.3, 0, .3].map((x, i) => { const q = group(-5.6 + x, .9, 2.6, g); cyl(.09, 2.2, C.white, 0, 0, 0, q); cyl(.17, .3, C.deep, 0, 2.2, 0, q); cyl(.17, .6, [C.red, C.rose, C.red][i], 0, 2.5, 0, q, .03); q.rotation.z = -x * .8; return q; });
  tick.push(t => brushes.forEach((q, i) => q.rotation.x = Math.sin(t * 1.5 + i) * .07));
  person(1.9, 0, 1.2, C.red, g, 1).scale.setScalar(1.35); person(-1.6, 0, 2.6, C.white, g, 2).scale.setScalar(1.25); person(-2.8, 0, 3, C.deep, g).scale.setScalar(1.25);
}
{ // 7 Podium
  const g = pad(7, C.mid);
  box(3.6, 2.2, 3.4, C.white, -3.7, 0, -1, g); box(3.6, 3.6, 3.4, C.red, 0, 0, -1, g); box(3.6, 1.4, 3.4, C.pink, 3.7, 0, -1, g);
  const cup = (x, y, c, s) => { const t = group(x, y, -1, g); cyl(.75, .4, C.deep, 0, 0, 0, t); cyl(.18, .8, c, 0, .4, 0, t); cyl(.35, 1.5, c, 0, 1.1, 0, t, 1); for (const k of [-1, 1]) put(new THREE.TorusGeometry(.45, .11, 10, 24), c, k * .95, 1.95, 0, t); t.scale.setScalar(s); return t; };
  const cups = [cup(-3.7, 2.2, C.sky, 1.15), cup(0, 3.6, C.white, 1.45), cup(3.7, 1.4, C.rose, 1)];
  tick.push(t => cups.forEach((c, i) => c.rotation.y = t * .5 + i));
  for (let i = 0; i < 3; i++) for (let k = 0; k < 4 + i * 3; k++) { const m = cyl(.75, .2, k % 2 ? C.pink : C.white, -6.6 + i * 1.2, k * .21, 3 - i * .3, g); m.rotation.y = k; }
  for (let i = 0; i < 4; i++) { cyl(.07, 7, C.white, -6.6 + i * 4.4, 0, -4.6, g); const f = shape([[0, 0], [1.9, .55], [0, 1.1]], .06, [C.red, C.pink, C.sky, C.red][i], -6.5 + i * 4.4, 5.7, -4.6, g); tick.push(t => f.rotation.y = Math.sin(t * 2 + i) * .3); }
}
{ // 8 The line from the puzzle: tower height is the time each station takes
  const g = pad(8, C.sky), red = mat(C.red), blue = mat(C.mid);
  const bars = [0, 1, 2, 3].map(i => { const x = -5.4 + i * 3.6; box(3, .4, 3.4, C.white, x, 0, -1.6, g); sign(String(i + 1), 1.7, 1.7, C.deep, C.white, x - .3, 1.15, 1.9, g); box(1.9, 2, .3, C.deep, x - .3, .1, 1.7, g); person(x + 1.25, .08, 2.6, [C.red, C.white, C.pink, C.deep][i], g, i).scale.setScalar(1.2); const b = box(2.2, 1, 2.2, C.mid, x, 0, 0, g); b.position.set(x, .4, -1.6); b.geometry.translate(0, .5, 0); b.scale.y = 1; return b; });
  let want = window.lineLoad; addEventListener('lineload', e => want = e.detail);
  tick.push((t, near, dt) => { const m = Math.max(...want); bars.forEach((b, i) => { b.scale.y += (Math.max(.1, want[i] / 9) - b.scale.y) * (calm ? 1 : Math.min(1, dt * 5)); b.material = want[i] === m && m > 40 ? red : blue; }); });
}
{ // 9 Port
  const x0 = 9 * GAP; flat(120, 200, C.sky, x0 + 68.5, 0, .03); flat(1, 200, C.white, x0 + 8.4, 0, .1);
  const sea = group(x0 + 16, 0, -3), ship = group(0, 0, 0, sea);
  const hull = shape([[-3, 0], [3, 0], [3.6, 2.6], [-3.6, 2.6]], 17, C.deep, 0, 0, -9, ship); box(7.4, .4, 17, C.red, 0, 2.4, -.5, ship);
  const cs = [C.red, C.white, C.pink, C.mid, C.rose]; for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) for (let y = 0; y < 2 + (k + i) % 2; y++) { const c = container(-2.3 + i * 2.35, 2.8 + y * 2.2, 5 - k * 4.4, cs[(k + i * 2 + y) % 5], 4, ship); c.rotation.y = Math.PI / 2; }
  box(6, 5.5, 2.4, C.white, 0, 2.8, -7.6, ship); box(6.1, .8, 2.5, C.deep, 0, 6.8, -7.6, ship); cyl(.6, 2, C.red, 1.6, 8.3, -7.8, ship);
  tick.push(t => { ship.position.y = Math.sin(t) * .12; ship.rotation.z = Math.sin(t * .8) * .012; });
  const g = pad(9, C.pink, 14, 12);
  for (const z of [-5.5, -.5]) for (const x of [1, 5.6]) box(.5, 9, .5, C.red, x, 0, z, g); for (const z of [-5.5, -.5]) box(5.1, .5, .5, C.red, 3.3, 5, z, g);
  box(17, .7, .7, C.red, 7, 9, -4.2, g); box(17, .7, .7, C.red, 7, 9, -1.8, g); box(2.4, 1.8, 2.6, C.white, 3, 9.6, -3, g);
  const hook = group(6, 0, -3, g); cyl(.05, 3, C.deep, 0, 6.2, 0, hook); container(0, 4, 0, C.white, 3, hook); tick.push(t => hook.position.x = 8 + Math.sin(t * .4) * 3);
  container(-3.6, 0, -3.4, C.mid, 5.4, g); container(-3.2, 2.2, -3.4, C.red, 5.4, g); container(-3.6, 0, .2, C.white, 4.4, g);
}

// The truck
const truck = group(0, 0, ROAD), body = group(0, 0, 0, truck), wheels = [];
box(6.6, .4, 2.1, C.white, -.3, .75, 0, body); box(4.5, .22, 2.4, C.pink, -1.4, 1.15, 0, body);
box(1.8, 2.3, 2.3, C.red, 2.2, .85, 0, body); box(.7, 1.1, 2.3, C.red, 3.4, .85, 0, body); box(.08, .95, 1.9, C.sky, 3.13, 2, 0, body); box(1, .8, 2.34, C.sky, 2.45, 2.1, 0, body); box(.1, .25, .4, C.white, 3.78, 1.2, .7, body); box(.1, .25, .4, C.white, 3.78, 1.2, -.7, body);
for (const x of [-2.6, -1.3, 2.7]) for (const z of [-1.05, 1.05]) { const w = group(x, .55, z, truck), m = cyl(.55, .42, C.deep, 0, 0, 0, w); m.position.y = 0; m.rotation.x = Math.PI / 2; const h = box(.5, .12, .46, C.pink, 0, 0, 0, w); h.position.y = 0; wheels.push(w); }
const crates = [...Array(8)].map((_, i) => { const c = group([-2.9, -1.45, 0, -2.9, -1.45, 0, -2.2, -.75][i], 1.37 + (i > 5 ? 2.4 : i > 2 ? 1.2 : 0), 0, body); const col = [C.white, C.sky, C.red, C.pink, C.white, C.mid, C.red, C.sky][i]; box(1.35, 1.15, 2, col, 0, 0, 0, c); box(.3, 1.17, 2.02, C.deep, 0, 0, 0, c); c.scale.setScalar(.001); return c; });

// Camera, dragging, loop
const stops = [...document.querySelectorAll('.stop')], side = stops.map(s => (s.dataset.side === 'left' ? 1 : -1) * (['top', 'leadership', 'contact'].includes(s.id) ? .47 : .56));
let W, H, small; const size = () => { W = innerWidth; H = canvas.clientHeight; small = W <= 760; R.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75)); R.setSize(W, H, false); }; size(); addEventListener('resize', size);
let pos = window.route, spin = -.45, spinTo = -.45, drag = null, mx = 0, my = 0, hop = 0;
addEventListener('pointerdown', e => { if (e.target.closest('a,button,.panel,.photos,header,footer')) return; drag = e.clientX; });
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / W - .5; my = e.clientY / H - .5; } if (drag !== null) { if (Math.round(pos) === 3) spinTo += (e.clientX - drag) * .012; drag = e.clientX; } });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => drag = null);
document.getElementById('turnL').onclick = () => spinTo -= .8; document.getElementById('turnR').onclick = () => spinTo += .8;
const dir = new THREE.Vector3(.62, .72, 1).normalize(), look = new THREE.Vector3(), lerp = (a, b, f) => a + (b - a) * f;
let zoom = 1, last = 0, clock = 0, fx = null, px = 0, py = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (!calm) clock += dt;
  const old = pos, to = window.route; pos = calm ? to : lerp(pos, to, 1 - Math.exp(-dt * 5));
  const near = Math.round(pos); tick.forEach(f => f(clock, near, dt));
  spin = calm ? spinTo : lerp(spin, spinTo, 1 - Math.exp(-dt * 8)); cart.rotation.y = spin;
  const x = pos * GAP; truck.position.x = Math.min(x, END - 0) - 1; wheels.forEach(w => w.rotation.z -= (pos - old) * GAP / .55);
  const speed = Math.abs(pos - old) / (dt || 1); body.position.y = calm ? 0 : Math.sin(clock * 22) * Math.min(.05, speed * .05);
  crates.forEach((c, i) => { const s = Math.min(1, Math.max(.001, (pos - i - .72) * 5)); c.scale.setScalar(s); });
  // Slide the view so the scene sits beside the text
  const i = Math.min(stops.length - 1, Math.floor(pos)), f = pos - i, want = small ? 0 : lerp(side[i], side[Math.min(i + 1, side.length - 1)], f * f * (3 - 2 * f)) * (W <= 1000 ? .85 : 1);
  fx = want; const fy = small ? .42 : 0, asp = W / H, closer = 1 + .32 * window.step * Math.max(0, 1 - Math.abs(pos - 2)), hh = (small ? Math.max(9.5 / asp, 15) : Math.max(11, 21 / asp)) / (zoom = calm ? closer : lerp(zoom, closer, .08)), hw = hh * asp;
  cam.left = -hw * (1 + fx); cam.right = hw * (1 - fx); cam.top = hh * (1 - fy); cam.bottom = -hh * (1 + fy); cam.updateProjectionMatrix();
  px = lerp(px, calm ? 0 : mx, .05); py = lerp(py, calm ? 0 : my, .05);
  look.set(x, 2.6, -.6); cam.position.set(x + dir.x * 90 + px * 14, 2.6 + dir.y * 90 - py * 8, dir.z * 90 - .6); cam.lookAt(look);
  sun.position.set(x - 22, 40, 26); sun.target.position.set(x, 0, 0);
  R.render(scene, cam);
}
requestAnimationFrame(frame);
}
}
