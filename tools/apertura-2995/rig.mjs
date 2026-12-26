export const OROLOGIO = () => { /* orologio della pagina guidato dalla sonda */
  const rNow = performance.now.bind(performance), rST = window.setTimeout.bind(window), rDate = Date.now(), r0 = rNow();
  let off = 0, film = false, V = 0, id = 1; const T = new Map(), R = new Map(); const now = () => film ? V : rNow() + off;
  performance.now = now; const _D = Date; window.Date = class extends _D { constructor(...a) { if (a.length) super(...a); else super(rDate + now() - r0); } static now() { return rDate + now() - r0; } };
  window.setTimeout = (f, d, ...a) => { const i = id++; T.set(i, { t: now() + Math.max(0, +d || 0), f, a }); return i; };
  window.setInterval = (f, d, ...a) => { const i = id++; T.set(i, { t: now() + Math.max(1, +d || 0), f, a, p: Math.max(1, +d || 0) }); return i; };
  window.clearTimeout = window.clearInterval = i => { T.delete(i); };
  window.requestAnimationFrame = f => { const i = id++; R.set(i, f); return i; }; window.cancelAnimationFrame = i => { R.delete(i); };
  const chiama = (f, a) => { try { typeof f === 'function' ? f(...a) : (0, eval)(f); } catch (e) { rST(() => { throw e; }, 0); } };
  const timer = () => { const n = now(); let g = 0; for (;;) { let k = null, kt = n; for (const [i, q] of T) if (q.t <= kt) { kt = q.t; k = i; } if (k == null || ++g > 200) break; const q = T.get(k); if (q.p) q.t = Math.max(q.t + q.p, n - q.p); else T.delete(k); chiama(q.f, q.a); } };
  const raf = () => { const L = [...R.values()]; R.clear(); const n = now(); for (const f of L) chiama(f, [n]); };
  const P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype, P1 = window.WebGLRenderingContext && WebGLRenderingContext.prototype;
  for (const p of [P, P1]) if (p) for (const m of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) if (p[m]) { const o = p[m]; p[m] = function (...a) { if (window.__SALTA) return; return o.apply(this, a); }; }
  const ciclo = () => { if (!film) { timer(); raf(); } rST(ciclo, 8); }; rST(ciclo, 8);
  window.__FILM = { on() { V = now(); film = true; }, off() { off = V - rNow(); film = false; window.__SALTA = false; },
    async passo(ms, salta) { window.__SALTA = !!salta; V += ms; for (const a of document.getAnimations()) { try { if (!a.__f) { a.__f = 1; a.pause(); } a.currentTime = (+a.currentTime || 0) + ms; } catch (e) {} } timer(); raf(); await new Promise(r => rST(r, 0)); } }; };
export const GRABI = () => { const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const O=T.WebGLRenderer;const N=function(o){const rr=new O(Object.assign({},o,{preserveDrawingBuffer:true}));const r0=rr.render.bind(rr);rr.render=(s,c)=>{if(s&&s.isScene&&c&&c.isPerspectiveCamera)window.__R={rr,sc:s,cam:c,r0};return r0(s,c);};return rr;};N.prototype=O.prototype;T.WebGLRenderer=N;},5);
 window.__EROE=()=>{const R=window.__R;if(!R)return null;let best=null;R.sc.traverse(o=>{if(o.userData&&o.userData.chi240&&o.userData.chi240.ruolo==='eroe'){const v=new window.THREE.Vector3();o.getWorldPosition(v);if(!best||v.y>best.y)best=v;}});return best&&[best.x,best.y,best.z];};
 window.__GRAB=(W,H,q,F)=>{const R=window.__R;if(!R)return null;const sv=window.__SALTA;window.__SALTA=false;let cam=R.cam.clone();
 if(F){const T=window.THREE;const c2=new T.PerspectiveCamera(F.fov||40,1,0.1,900);let b=F.base||window.__EROE()||[0,0,0];if(F.fix)b=F.fix;c2.position.set(b[0]+F.off[0],b[1]+F.off[1],b[2]+F.off[2]);c2.lookAt(b[0]+F.lt[0],b[1]+F.lt[1],b[2]+F.lt[2]);cam=c2;}cam.aspect=W/H;cam.updateProjectionMatrix();const sz=new window.THREE.Vector2();R.rr.getSize(sz);const pr=R.rr.getPixelRatio();R.rr.setPixelRatio(1);R.rr.setSize(W,H,false);R.r0(R.sc,cam);const u=R.rr.domElement.toDataURL('image/jpeg',q||0.9);R.rr.setPixelRatio(pr);R.rr.setSize(sz.x,sz.y,false);window.__SALTA=sv;return u;}; };
export const RND=(s)=>{let a=s>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
