// [giro 3375] Provini delle FINTE DA FERMO sul corpo del gioco, in pagina vuota: funzioni e tabelle lette DA src/12, stessa sorgente del gioco.
// Una riga per finta, otto fotogrammi visti di tre quarti da davanti col pallone a CPM_PALLA u (0,62). Stampa per ogni finta quanto stanno per aria tutti e due i piedi.
// Uso: CPM_CHROME=... node provini-finte-3375.mjs <foglio.jpg>   (CPM_SOLO=velo,hocus · CPM_VECCHIE=1 = le stesse tabelle sopra la conduzione, com'erano)
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const REPO = path.resolve(import.meta.dirname, '../..'), S = fs.readFileSync(path.join(REPO, 'src/12-three-match-view.jsx'), 'utf8');
const tra = (a, b) => { const i = S.indexOf(a), j = S.indexOf(b); if (i < 0 || j < i) throw new Error('marcatore assente ' + a); return S.slice(i, j); };
const FN = "\nfunction _sterzata570(base,root,lato,nome,K){return _sterzata570v(base,root,lato,nome,K);}\n" + tra('/* STERZATA570-INIZIO */', '/* RIENTROFINTA575-FINE */') + tra('/* VELO578-INIZIO */', '/* VELO578-FINE */') + tra('/* DIFESA582-INIZIO */', '/* DIFESA582-FINE */') + '\nwindow._fin3375=(n,base,idle,root,l,v)=>v?({doppio:_doppio572,velo:_velo578,hocus:_hocus588,finta:_finta575})[n](base,root,l):_daFermo3375(n,idle,root,l);';
const br = await chromium.launch(conPrivacy542({ executablePath: process.env.CPM_CHROME || undefined, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }));
const page = await br.newPage(); page.on('pageerror', e => console.log('ERRORE', e.message));
await page.route('http://cpm.local/**', r => { const p = decodeURIComponent(new URL(r.request().url()).pathname); return p === '/' ? r.fulfill({ contentType: 'text/html', body: '<!doctype html><body></body>' }) : r.fulfill({ body: fs.readFileSync(p.slice(3)), contentType: 'application/octet-stream' }); });
await page.goto('http://cpm.local/');
for (const f of ['three/build/three.min.js', 'three/examples/js/loaders/GLTFLoader.js']) await page.addScriptTag({ path: path.join(import.meta.dirname, 'node_modules', f) });
await page.addScriptTag({ content: FN });
const { url, mis } = await page.evaluate(async ({ corpo, solo, vecchie, dp }) => {
  const g = await new Promise((ok, ko) => new THREE.GLTFLoader().load('http://cpm.local/f/' + corpo, ok, null, ko)), m = g.scene, W = 250, H = 330, N = 8;
  const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H); R.outputEncoding = THREE.sRGBEncoding;
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x8a8f96); sc.add(new THREE.HemisphereLight(0xffffff, 0x555555, 0.9)); const dl = new THREE.DirectionalLight(0xffffff, 0.8); dl.position.set(2, 4, 3); sc.add(dl);
  const su = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshLambertMaterial({ color: 0x4f7a42 })); su.rotation.x = -Math.PI / 2; sc.add(su);
  const pa = new THREE.Mesh(new THREE.SphereGeometry(.11, 16, 12), new THREE.MeshLambertMaterial({ color: 0xffffff })); sc.add(pa, m);
  m.traverse(o => { if (o.isSkinnedMesh) o.frustumCulled = false; });
  const cam = new THREE.PerspectiveCamera(30, W / H, .05, 80), mix = new THREE.AnimationMixer(m), B = {}; m.traverse(o => { if (o.isBone && !B[o.name]) B[o.name] = o; });
  const pos = n => { const v = new THREE.Vector3(); B[n].getWorldPosition(v); return v; }, clip = n => g.animations.find(c => c.name === n);
  const i = mix.clipAction(clip('idle')); i.play(); mix.setTime(.05); m.updateMatrixWorld(true); const y0 = Math.min(pos('foot_l').y, pos('foot_r').y);
  const Rv = pos('thigh_r').sub(pos('thigh_l')); Rv.y = 0; Rv.normalize(); const F = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), Rv).normalize(), P0 = pos('pelvis'); i.stop();
  const fo = document.createElement('canvas'); fo.width = W * N; fo.height = H * solo.length; const c = fo.getContext('2d'), mis = [];
  solo.forEach((n, r) => { const [k, l] = n.split('~'), cl = window._fin3375(k, clip('dribble'), clip('idle'), m, l ? -1 : 1, vecchie); if (!cl) { mis.push(n + ': nessuna clip'); return; }
    mix.stopAllAction(); const a = mix.clipAction(cl); a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; let su = 0, tot = 0, av = { l: 0, r: 0 };
    const vai = u => { a.reset().play(); mix.setTime(Math.min(u * cl.duration, cl.duration - 1e-3)); m.updateMatrixWorld(true); };
    for (let q = 0; q <= 30; q++) { vai(q / 30); tot++; const h = ['l', 'r'].map(x => pos('foot_' + x).y - y0); if (Math.min(...h) > .06) su++; ['l', 'r'].forEach((x, j) => { if (h[1 - j] < .06) av[x] = Math.max(av[x], pos('foot_' + x).sub(P0).dot(F)); }); }
    mis.push(`${n}: durata ${cl.duration.toFixed(2)} · tutti e due per aria ${Math.round(100 * su / tot)}% · avanti con l'altro a terra sin ${av.l.toFixed(2)} des ${av.r.toFixed(2)}`);
    for (let q = 0; q < N; q++) { vai(q / (N - 1)); const p = pos('pelvis'); pa.position.set(P0.x + F.x * dp, .11, P0.z + F.z * dp); cam.position.set(p.x + F.x * 3.4 + Rv.x * 3.2, 1.5, p.z + F.z * 3.4 + Rv.z * 3.2); cam.lookAt(p.x + F.x * .2, .75, p.z + F.z * .2); R.render(sc, cam); c.drawImage(R.domElement, q * W, r * H); c.fillStyle = '#fff'; c.font = '16px sans-serif'; c.fillText(n + ' ' + (q / (N - 1)).toFixed(2), q * W + 6, r * H + 18); }
    a.stop(); mix.uncacheClip(cl); });
  return { url: fo.toDataURL('image/jpeg', .85), mis };
}, { corpo: path.join(REPO, 'assets/cgtrader-review-lod1-kit-adapter.glb'), solo: (process.env.CPM_SOLO || 'doppio,velo,hocus,finta').split(','), vecchie: !!process.env.CPM_VECCHIE, dp: +(process.env.CPM_PALLA || .62) });
console.log(mis.join('\n')); if (process.argv[2]) fs.writeFileSync(process.argv[2], Buffer.from(url.split(',')[1], 'base64')); await br.close();
