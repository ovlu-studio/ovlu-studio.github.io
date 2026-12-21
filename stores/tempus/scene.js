/* TEMPUS 3D journey: a real time WebGL watch that the page scrolls through.
   Built with three.js (MIT). Dial, movement and strap colours come from the real photographs in img/. */
import * as THREE from './vendor/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => x * x * x * (x * (x * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;
const RM = matchMedia('(prefers-reduced-motion: reduce)');

/* dials you can choose: photo number, id, name, price, metal */
export const DIALS = [
  ['02', 'verdant', 'Verdant', 460, 'steel'], ['03', 'atlas', 'Atlas', 440, 'steel'], ['04', 'meridian', 'Meridian', 520, 'steel'],
  ['10', 'reef', 'Reef', 640, 'steel'], ['08', 'laurel', 'Laurel', 440, 'steel'], ['06', 'regent', 'Regent', 1040, 'gold'], ['11', 'dawn', 'Dawn', 620, 'rose']
];
const METAL = { steel: 0xd3d8dc, gold: 0xd9b46a, rose: 0xdba78c };

/* camera path. p = scroll progress of the journey, 0 to 1 */
const K = [
  { p: 0, cam: [0, .25, 8.6], look: [0, .05, 0], ry: -.42, rx: .06, e: 0, wy: .12, beam: 1, ped: 0 },
  { p: .07, cam: [0, .25, 8.6], look: [0, .05, 0], ry: -.42, rx: .06, e: 0, wy: .12, beam: 1, ped: 0 },
  { p: .2, cam: [1.45, .72, 3.35], look: [.12, .12, 0], ry: -.08, rx: 0, e: 0, wy: 0, beam: .8, ped: 0 },
  { p: .28, cam: [1.1, .5, 3.5], look: [.1, .08, 0], ry: .06, rx: 0, e: 0, wy: 0, beam: .8, ped: 0 },
  { p: .4, cam: [3.4, 2.5, 6.6], look: [-.2, .1, .5], ry: -.55, rx: .22, e: 1, wy: 0, beam: .7, ped: 0 },
  { p: .49, cam: [3.1, 2.2, 7], look: [-.2, .1, .5], ry: -.68, rx: .2, e: 1, wy: 0, beam: .7, ped: 0 },
  { p: .58, cam: [.6, .4, 4.4], look: [0, 0, 0], ry: 3.02, rx: 0, e: 0, wy: 0, beam: .9, ped: 0, bo: 1 },
  { p: .65, cam: [.35, .3, 4.1], look: [0, 0, 0], ry: 3.22, rx: 0, e: 0, wy: 0, beam: .9, ped: 0, bo: 1 },
  { p: .73, cam: [0, .1, 7.4], look: [0, 0, 0], ry: 6.28, rx: 0, e: 0, wy: .05, beam: 1, ped: 0 },
  { p: .84, cam: [0, .1, 7.4], look: [0, 0, 0], ry: 6.28, rx: 0, e: 0, wy: .05, beam: 1, ped: 0 },
  { p: .93, cam: [0, .9, 12.4], look: [0, -1.5, 0], ry: 5.95, rx: -.05, e: 0, wy: -.1, beam: 1.7, ped: 1 },
  { p: 1, cam: [0, .9, 12.4], look: [0, -1.5, 0], ry: 5.95, rx: -.05, e: 0, wy: -.1, beam: 1.7, ped: 1 }
];
K.forEach((k) => { if (k.bo === undefined) k.bo = 0; });
const pose = (p) => { let i = 0; while (i < K.length - 2 && p > K[i + 1].p) i++; const a = K[i], b = K[i + 1], t = ease(clamp((p - a.p) / (b.p - a.p || 1)));
  const o = {}; for (const k of Object.keys(a)) o[k] = Array.isArray(a[k]) ? a[k].map((v, j) => lerp(v, b[k][j], t)) : lerp(a[k], b[k], t); return o; };

/* which backdrop each chapter sits in: 0 atelier, 1 bench, 2 Amman at night */
const BGOF = [0, 0, 1, 1, 0, 2];
/* chapters: [from, to] of p */
export const CH = [[0, .1], [.13, .3], [.33, .5], [.53, .67], [.7, .86], [.89, 1.01]];

let S = null;

function build(root) {
  const canvas = root.querySelector('.jr__c');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  const small = matchMedia('(max-width: 734px)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  const scene = new THREE.Scene();
  /* a dark photo studio: black walls, a softbox above, two tall strip lights and a green rim, so steel reads like a product photograph */
  const studio = new THREE.Scene(); studio.background = new THREE.Color(0x15181a);
  const soft = (w, h, pos, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 0, 0); studio.add(m); };
  soft(8, 3.5, [0, 7, 1], 0xfff3e2, 3.4); soft(.9, 8, [-5.5, .5, 2], 0xffffff, 6.5); soft(.9, 8, [5.5, .5, 1.5], 0xfff1dc, 5.2); soft(9, 2.5, [0, -6, 1], 0x3a4440, 1.2); soft(5, .8, [0, 1.5, -6], 0x8fe0bf, 2.4); soft(6, 1, [0, -4, 5], 0xbfcfd8, .5); soft(1.6, 1.6, [3, 3, 5], 0xffffff, 1.4);
  const pm = new THREE.PMREMGenerator(renderer); const envTex = pm.fromScene(studio, .015).texture; scene.environment = envTex; pm.dispose(); studio.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 80);
  const tl = new THREE.TextureLoader(), maxA = renderer.capabilities.getMaxAnisotropy();
  const tex = (u) => { const t = tl.load(u, () => { S && (S.dirty = true); }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxA; return t; };

  /* materials */
  const polished = new THREE.MeshPhysicalMaterial({ color: METAL.steel, metalness: 1, roughness: .16, envMapIntensity: 1.05, clearcoat: .25 });
  const brushed = new THREE.MeshPhysicalMaterial({ color: METAL.steel, metalness: 1, roughness: .5, envMapIntensity: .95, anisotropy: .45 });
  const lume = new THREE.MeshStandardMaterial({ color: 0xe9f1ea, roughness: .5, emissive: 0x4fbf8f, emissiveIntensity: .08 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transparent: true, opacity: .14, envMapIntensity: 2.4, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });

  const watch = new THREE.Group(); scene.add(watch);
  const parts = { crystal: new THREE.Group(), hands: new THREE.Group(), dial: new THREE.Group(), cas: new THREE.Group(), mov: new THREE.Group(), band: new THREE.Group() };
  Object.values(parts).forEach((g) => watch.add(g));

  /* case: one turned profile, like a real case on a lathe */
  const prof = [[.8, -.22], [.86, -.27], [.93, -.285], [.99, -.23], [1.02, -.11], [1.035, .02], [1.015, .13], [.99, .17], [.98, .21], [.945, .245], [.895, .257], [.866, .238], [.86, .2], [.86, .12], [.8, .12], [.8, -.22]].map(([x, y]) => new THREE.Vector2(x, y));
  const caseG = new THREE.LatheGeometry(prof, 128); caseG.rotateX(Math.PI / 2);
  parts.cas.add(new THREE.Mesh(caseG, polished));
  /* lugs */
  const lugShape = (d) => { const sh = new THREE.Shape(); const pts = [[.82, .13], [1.02, .12], [1.17, .06], [1.27, -.04], [1.29, -.12], [1.24, -.18], [1.1, -.17], [.95, -.2], [.82, -.22]]; sh.moveTo(pts[0][0] * d, pts[0][1]); pts.slice(1).forEach(([u, v]) => sh.lineTo(u * d, v)); sh.closePath(); return sh; };
  const lugBasis = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0));
  [1, -1].forEach((d) => { const g = new THREE.ExtrudeGeometry(lugShape(d), { depth: .15, bevelEnabled: true, bevelThickness: .025, bevelSize: .025, bevelSegments: 3, curveSegments: 12 }); g.applyMatrix4(lugBasis);
    [-1, 1].forEach((sx) => { const m = new THREE.Mesh(g, polished); m.position.x = sx * .43 - .075; parts.cas.add(m); }); });
  /* crown, faceted for grip */
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(.115, .115, .16, 36, 1), new THREE.MeshPhysicalMaterial({ color: METAL.steel, metalness: 1, roughness: .2, flatShading: true }));
  crown.rotation.z = Math.PI / 2; crown.position.set(1.1, 0, -.02); parts.cas.add(crown);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .1, 16), polished); stem.rotation.z = Math.PI / 2; stem.position.set(1.02, 0, -.02); parts.cas.add(stem);

  /* dial */
  const rgh = tl.load('img/g/TX-BRUSHED.webp'); rgh.wrapS = rgh.wrapT = THREE.RepeatWrapping; rgh.anisotropy = maxA; brushed.roughnessMap = rgh;
  const crop = (t, k = .78) => { t.repeat.set(k, k); t.offset.set((1 - k) / 2, (1 - k) / 2); return t; };
  const dialMap = crop(tex('img/g/D-verdant.webp'), .985); const dialMat = new THREE.MeshStandardMaterial({ map: dialMap, emissiveMap: dialMap, emissive: 0xffffff, emissiveIntensity: .24, roughness: .34, metalness: .18, envMapIntensity: .6 });
  const rehaut = new THREE.Mesh(new THREE.LatheGeometry([[.79, .121], [.866, .19]].map(([x, y]) => new THREE.Vector2(x, y)), 128), polished); rehaut.geometry.rotateX(Math.PI / 2);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(.8, 96), dialMat); dial.position.z = .12; parts.dial.add(dial, rehaut);

  /* hands: real geometry, set to the visitor's time */
  const sword = (len, w, tail) => { const s = new THREE.Shape(); s.moveTo(-w / 2, -tail); s.lineTo(-w / 2, len * .72); s.lineTo(0, len); s.lineTo(w / 2, len * .72); s.lineTo(w / 2, -tail); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: .008, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2 }); };
  const hand = (len, w, tail, z, withLume) => { const g = new THREE.Group(); const m = new THREE.Mesh(sword(len, w, tail), polished); g.add(m);
    if (withLume) { const l = new THREE.Mesh(new THREE.PlaneGeometry(w * .36, len * .5), lume); l.position.set(0, len * .45, .017); g.add(l); } g.position.z = z; parts.hands.add(g); return g; };
  const hH = hand(.46, .06, .07, .14, true), hM = hand(.7, .046, .08, .158, true);
  const hS = new THREE.Group(); const sMesh = new THREE.Mesh(new THREE.BoxGeometry(.012, .92, .006), polished); sMesh.position.y = .3; hS.add(sMesh);
  const cw = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .008, 24), polished); cw.rotation.x = Math.PI / 2; cw.position.y = -.12; hS.add(cw); hS.position.z = .176; parts.hands.add(hS);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.04, .045, .05, 32), polished); cap.rotation.x = Math.PI / 2; cap.position.z = .17; parts.hands.add(cap);
  const tip = new THREE.Object3D(); tip.position.y = .62; hM.add(tip);

  /* domed sapphire */
  const dome = [[0, .27], [.3, .267], [.55, .258], [.75, .244], [.88, .226]].map(([x, y]) => new THREE.Vector2(x, y));
  const crys = new THREE.Mesh(new THREE.LatheGeometry(dome, 96), glass); crys.geometry.rotateX(Math.PI / 2); crys.position.z = -.0; parts.crystal.add(crys);

  /* movement behind a display back */
  const movMap = crop(tex('img/g/MV-BACK.webp'), .985); const movMat = new THREE.MeshStandardMaterial({ map: movMap, emissiveMap: movMap, emissive: 0xffffff, emissiveIntensity: .2, roughness: .35, metalness: .4, envMapIntensity: .8 });
  const mov = new THREE.Mesh(new THREE.CircleGeometry(.6, 96), movMat); mov.rotation.y = Math.PI; mov.position.z = -.2; parts.mov.add(mov);
  const rotorMat = new THREE.MeshPhysicalMaterial({ map: movMap, emissiveMap: movMap, emissive: 0xffffff, emissiveIntensity: .16, metalness: .7, roughness: .28, envMapIntensity: 1.1, clearcoat: .4, polygonOffset: true, polygonOffsetFactor: -2 });
  const rotor = new THREE.Mesh(new THREE.RingGeometry(.1, .6, 64, 1, Math.PI * 1.02, Math.PI * .96), rotorMat); rotor.position.z = .006; mov.add(rotor);
  const cbMap = tex('img/g/CASEBACK.webp'); const cbMat = new THREE.MeshPhysicalMaterial({ map: cbMap, alphaTest: .5, metalness: .85, roughness: .32, envMapIntensity: 1, clearcoat: .3 });
  const cb = new THREE.Mesh(new THREE.CircleGeometry(.88, 128), cbMat); cb.rotation.y = Math.PI; cb.position.z = -.222; parts.mov.add(cb);
  const back = new THREE.Mesh(new THREE.LatheGeometry([[.8, -.0], [.8, -.01]].map(([x, y]) => new THREE.Vector2(x, y)), 64), polished); back.geometry.rotateX(Math.PI / 2); back.position.z = -.215; parts.mov.add(back);

  /* bracelet: three link, brushed outer links and polished centre links, laid along a loop */
  const arms = [1, -1].map((d) => new THREE.CatmullRomCurve3([[0, 1.24, -.1], [0, 1.75, -.2], [0, 2.2, -.45], [0, 2.5, -.95], [0, 2.6, -1.55]].map(([x, y, z]) => new THREE.Vector3(x, y * d, z)), false, 'catmullrom', .5));
  const pitch = .165, per = Math.floor(arms[0].getLength() / pitch), n = per * 2;
  const outG = new RoundedBoxGeometry(.215, .158, .085, 3, .028), midG = new RoundedBoxGeometry(.25, .17, .105, 3, .04);
  const outM = new THREE.InstancedMesh(outG, brushed, n * 2), midM = new THREE.InstancedMesh(midG, polished, n);
  const X = new THREE.Vector3(1, 0, 0), M = new THREE.Matrix4(), T = new THREE.Matrix4(), Sc = new THREE.Matrix4();
  let k = 0; arms.forEach((cv) => { for (let i = 0; i < per; i++) { const u = (i + .5) / per, p = cv.getPointAt(u), t = cv.getTangentAt(u), nr = X.clone().cross(t).normalize(), tp = 1 - u * .16;
    M.makeBasis(X, t, nr).setPosition(p).multiply(Sc.makeScale(tp, 1, 1)); midM.setMatrixAt(k, M.clone().multiply(T.makeTranslation(0, 0, .012)));
    outM.setMatrixAt(k * 2, M.clone().multiply(T.makeTranslation(-.24, 0, 0))); outM.setMatrixAt(k * 2 + 1, M.clone().multiply(T.makeTranslation(.24, 0, 0))); k++; } });
  /* solid end links that close the gap to the case */
  const endG = new RoundedBoxGeometry(.72, .16, .13, 3, .045);
  [1, -1].forEach((d) => { const e = new THREE.Mesh(endG, brushed); e.position.set(0, 1.12 * d, -.1); parts.band.add(e); });
  /* tiny link screws on the outer links */
  const scrG = new THREE.CylinderGeometry(.018, .018, .02, 12); scrG.rotateZ(Math.PI / 2); const scrM = new THREE.InstancedMesh(scrG, polished, n * 2);
  k = 0; arms.forEach((cv) => { for (let i = 0; i < per; i++) { const u = (i + .5) / per, p = cv.getPointAt(u), t = cv.getTangentAt(u), nr = X.clone().cross(t).normalize(), tp = 1 - u * .16;
    M.makeBasis(X, t, nr).setPosition(p).multiply(Sc.makeScale(tp, 1, 1)); scrM.setMatrixAt(k * 2, M.clone().multiply(T.makeTranslation(-.355, 0, 0))); scrM.setMatrixAt(k * 2 + 1, M.clone().multiply(T.makeTranslation(.355, 0, 0))); k++; } });
  parts.band.add(outM, midM, scrM);

  /* light: a warm key, a green rim and a soft fill */
  const key = new THREE.DirectionalLight(0xfff1dc, 2.2); key.position.set(3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fe0bf, 2.4); rim.position.set(-4, 2, -4); scene.add(rim);
  const fill = new THREE.DirectionalLight(0xbcd4ff, .45); fill.position.set(-3, -2, 5); scene.add(fill);

  /* a beam of light from above */
  const beamMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uI: { value: 1 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv=uv; vec4 w=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-w.xyz); gl_Position=projectionMatrix*w; }',
    fragmentShader: 'uniform float uI; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float f=pow(abs(dot(vN,vV)),2.5); float a=pow(vUv.y,1.6)*f*.11*uI; gl_FragColor=vec4(1.,.93,.8,a); }' });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(3.2, 11, 64, 1, true), beamMat); beam.position.y = 3.4; scene.add(beam);

  /* dust in the light */
  const ND = small ? 220 : 480, pos = new Float32Array(ND * 3), spd = new Float32Array(ND);
  for (let i = 0; i < ND; i++) { pos[i * 3] = (Math.random() - .5) * 9; pos[i * 3 + 1] = (Math.random() - .5) * 9; pos[i * 3 + 2] = (Math.random() - .5) * 7 - .5; spd[i] = .03 + Math.random() * .08; }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dc = document.createElement('canvas'); dc.width = dc.height = 64; const dx = dc.getContext('2d'), gr = dx.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,245,225,1)'); gr.addColorStop(.35, 'rgba(255,240,215,.35)'); gr.addColorStop(1, 'rgba(255,240,215,0)'); dx.fillStyle = gr; dx.fillRect(0, 0, 64, 64);
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: small ? .07 : .055, map: new THREE.CanvasTexture(dc), transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(dust);

  /* stone pedestal and its soft contact shadow */
  const ped = new THREE.Group(); scene.add(ped);
  const stTex = tex('img/g/TX-STONE.webp'); stTex.wrapS = stTex.wrapT = THREE.RepeatWrapping; stTex.repeat.set(5, 1);
  const stone = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.4, .55, 128), new THREE.MeshPhysicalMaterial({ map: stTex, color: 0x9fb8ac, roughness: .32, metalness: .05, clearcoat: .7, clearcoatRoughness: .25, envMapIntensity: .6 }));
  ped.add(stone);
  const sc = document.createElement('canvas'); sc.width = sc.height = 128; const sx = sc.getContext('2d'), sg = sx.createRadialGradient(64, 64, 0, 64, 64, 64); sg.addColorStop(0, 'rgba(0,0,0,.75)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = .281; ped.add(shadow);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, .012, 8, 160), new THREE.MeshPhysicalMaterial({ color: 0xd6b871, metalness: 1, roughness: .25 })); ring.rotation.x = Math.PI / 2; ring.position.y = .27; ped.add(ring);

  return { rotor, key, renderer, scene, camera, canvas, watch, parts, hH, hM, hS, tip, dialMat, movMat, polished, brushed, crown, beam, beamMat, dust, spd, ped, shadow, envTex, tex, small };
}

function size() { const r = S.root.querySelector('.jr__stage').getBoundingClientRect(); S.w = r.width; S.h = r.height; S.renderer.setSize(r.width, r.height, false); S.camera.aspect = r.width / r.height; S.camera.updateProjectionMatrix(); S.k = Math.pow(clamp(1.25 / S.camera.aspect, 1, 2.3), .9); S.dirty = true; }

const V = new THREE.Vector3();
function frame(now) {
  S.raf = 0; if (!S.on) return;
  const dt = Math.min(.05, (now - (S.t || now)) / 1000); S.t = now; const still = RM.matches;
  S.sp += (S.p - S.sp) * (still ? 1 : Math.min(1, dt * 6)); /* smooth scroll follow */
  const o = pose(S.sp), k = S.k;
  S.camera.position.set(o.cam[0] * k + S.px * .35, o.cam[1] + S.py * -.25, o.cam[2] * k); S.camera.lookAt(o.look[0], o.look[1], o.look[2]);
  const w = S.watch, tt = now / 1000;
  w.rotation.y = o.ry + (still ? 0 : Math.sin(tt * .5) * .05) + S.px * .28 + S.spin; w.rotation.x = o.rx + (still ? 0 : Math.sin(tt * .7) * .02) + S.py * .14;
  w.position.y = o.wy + (still ? 0 : Math.sin(tt * .9) * .035 * (1 - o.ped));
  S.spin *= .9;
  if (!still) { S.rotor.rotation.z = Math.sin(tt * .8) * .32 + Math.sin(tt * 2.1) * .06; S.key.position.set(3 + Math.sin(tt * .22) * 2.2, 5, 4 + Math.cos(tt * .22) * 1.2); }
  /* exploded layers along the case axis */
  const e = o.e, P = S.parts; P.crystal.position.z = e * 1.9; P.hands.position.z = e * 1.3; P.dial.position.z = e * .68; P.mov.position.z = -e * .85;
  const out = Math.max(e, o.bo); P.band.position.z = -out * 3.2; P.band.scale.setScalar(1 - out * .35); P.band.visible = out < .98;
  /* time */
  const d = new Date(), s = d.getSeconds() + Math.floor(d.getMilliseconds() / 125) / 8, m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
  S.hS.rotation.z = -s / 60 * Math.PI * 2; S.hM.rotation.z = -m / 60 * Math.PI * 2; S.hH.rotation.z = -h / 12 * Math.PI * 2;
  /* light, dust, pedestal */
  S.beamMat.uniforms.uI.value = o.beam; S.ped.position.y = lerp(-7, -2.92, o.ped); S.ped.visible = o.ped > .01;
  if (!still) { const a = S.dust.geometry.attributes.position; for (let i = 0; i < S.spd.length; i++) { let y = a.array[i * 3 + 1] + S.spd[i] * dt; if (y > 4.5) y = -4.5; a.array[i * 3 + 1] = y; a.array[i * 3] += Math.sin(tt * .3 + i) * dt * .02; } a.needsUpdate = true; }
  S.renderer.render(S.scene, S.camera);
  place(o);
  if (S.on) S.raf = requestAnimationFrame(frame);
}

/* callouts follow points on the 3D watch */
function place() {
  const p = S.sp, show = (a, b) => clamp(Math.min((p - a) / .03, (b - p) / .03));
  S.callouts.forEach((c) => { const op = show(c.a, c.b); c.el.style.opacity = op.toFixed(3); if (op <= 0) return;
    c.obj.getWorldPosition(V); V.project(S.camera); const x = (V.x * .5 + .5) * S.w, y = (-V.y * .5 + .5) * S.h; c.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; c.el.classList.toggle('l', x < S.w * .5); });
  /* chapter copy and the big words behind the watch */
  S.chapters.forEach((el, i) => { const [a, b] = CH[i], op = clamp(Math.min((p - a) / .03, (b - p) / .03)); el.style.opacity = op.toFixed(3); el.style.translate = `0 ${((1 - op) * 18).toFixed(1)}px`; el.classList.toggle('on', op > .5); });
  /* opening frame: a real photograph that dissolves into the 3D watch */
  if (S.hero) { const h = clamp(1 - (p - .035) / .075); S.hero.style.opacity = h.toFixed(3); S.hero.style.transform = `scale(${(1 + (1 - h) * .35).toFixed(3)})`; S.hero.style.visibility = h > 0 ? 'visible' : 'hidden'; S.watch.visible = h < .5; }
  S.bgs.forEach((el, j) => { let op = 0; BGOF.forEach((b, i) => { if (b !== j) return; const [a, z] = CH[i]; op = Math.max(op, clamp(Math.min((p - a + .05) / .06, (z - p + .05) / .06))); }); el.style.opacity = (op * .55).toFixed(3); el.style.transform = `scale(${(1.06 + p * .08).toFixed(3)}) translateY(${(p * -2).toFixed(2)}%)`; });
  S.words.forEach((el, i) => { const [a, b] = CH[i], c = (a + b) / 2, d = (p - c) / ((b - a) * .5 + .04), op = clamp(1.3 - Math.abs(d)); el.style.opacity = (op * .9).toFixed(3); el.style.transform = `translate(-50%, -50%) translateX(${(d * -6).toFixed(2)}vw) scale(${(1 + Math.abs(d) * .06).toFixed(3)})`; });
  S.dots.forEach((b, i) => b.setAttribute('aria-current', p >= CH[i][0] - .02 && p < CH[i][1] ? 'step' : 'false'));
}

function anchor(parent, x, y, z) { const o = new THREE.Object3D(); o.position.set(x, y, z); parent.add(o); return o; }

export function mount(root) {
  unmount();
  const b = build(root); if (!b) { root.classList.add('jr--fb'); return; }
  S = { ...b, root, p: 0, sp: 0, px: 0, py: 0, spin: 0, on: false, dirty: true, pick: 0 };
  root.classList.add('jr--live');
  S.chapters = [...root.querySelectorAll('.jr__ch > div')]; S.words = [...root.querySelectorAll('.jr__words b')]; S.bgs = [...root.querySelectorAll('.jr__bg i')]; S.hero = root.querySelector('.jr__hero'); S.dots = [...root.querySelectorAll('.jr__nav button')];
  const P = S.parts;
  const CL = [
    [P.dial, -.46, .34, .125, .13, .31, 'Sunray dial', 'Eight coats of green lacquer'], [S.tip, 0, 0, .02, .13, .31, 'Hands', 'Set to your time, right now'], [P.crystal, .5, -.52, .25, .13, .31, 'Sapphire crystal', 'Domed, anti reflective'],
    [P.crystal, -.62, .62, .24, .33, .5, 'Crystal', ''], [P.hands, .3, .3, .16, .33, .5, 'Hands', ''], [P.dial, -.7, -.3, .125, .33, .5, 'Dial', ''], [P.cas, .98, -.32, .1, .33, .5, 'Case', '316L steel'], [P.mov, -.5, -.4, -.22, .33, .5, 'Calibre T-01', ''],
    [P.mov, .32, .22, -.22, .53, .67, 'Calibre T-01', '28 jewels · 72 hours'], [S.crown, 0, 0, 0, .53, .67, 'Screw down crown', '']
  ];
  const box = root.querySelector('[data-cl]'); box.innerHTML = CL.map(([, , , , , , t, s]) => `<div class="cl"><i></i><span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></div>`).join('');
  S.callouts = CL.map(([par, x, y, z, a, bb], i) => ({ obj: anchor(par, x, y, z), a, b: bb, el: box.children[i] }));
  /* pointer parallax */
  S.onMove = (e) => { if (RM.matches) return; S.px = e.clientX / innerWidth - .5; S.py = e.clientY / innerHeight - .5; };
  addEventListener('pointermove', S.onMove, { passive: true });
  S.onResize = () => size(); addEventListener('resize', S.onResize);
  S.io = new IntersectionObserver(([en]) => { S.on = en.isIntersecting && !document.hidden; if (S.on && !S.raf) S.raf = requestAnimationFrame(frame); }); S.io.observe(root);
  S.onVis = () => { S.on = !document.hidden && root.getBoundingClientRect().bottom > 0; if (S.on && !S.raf) S.raf = requestAnimationFrame(frame); }; document.addEventListener('visibilitychange', S.onVis);
  size(); setP(S.p);
}

export function setP(p) { if (!S) return; S.p = p; }
export function pick(i) { if (!S) return; const [nn, , , , metal] = DIALS[i]; S.pick = i;
  const c = (t, k) => { t.repeat.set(k, k); t.offset.set((1 - k) / 2, (1 - k) / 2); return t; }; S.dialMat.map = S.dialMat.emissiveMap = c(S.tex(`img/g/D-${DIALS[i][1]}.webp`), .985); S.dialMat.needsUpdate = true;
  [S.polished, S.brushed, S.crown.material].forEach((m) => m.color.setHex(METAL[metal])); S.spin = RM.matches ? 0 : Math.PI * 2; }
export function unmount() { if (!S) return; cancelAnimationFrame(S.raf); S.on = false; S.io.disconnect(); removeEventListener('pointermove', S.onMove); removeEventListener('resize', S.onResize); document.removeEventListener('visibilitychange', S.onVis);
  S.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); }); }); S.envTex.dispose(); S.renderer.dispose(); S = null; }

window.TempusScene = { mount, setP, pick, unmount, DIALS, CH };
const j = document.getElementById('journey'); if (j) mount(j);
