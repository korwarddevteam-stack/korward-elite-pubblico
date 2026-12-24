/* [giro 1991 · PO-2218] SONDA: i punti di pali e traversa sulla camera del gioco. A = disegnati sempre davanti (prima del giro), B = con la profondita' vera,
   C = con la profondita' vera e senza corpi. A-C = coperti dallo stadio (la porta che «spariva»), C-B = punti di porta stampati sopra ai corpi. */
export function misura1991(foto, da) { /* da = [x,y,z, mx,my,mz]: camera di prova al posto di quella del gioco */
  const T = THREE, rr = window.__RR, s = window.__SC, cam = da ? new T.PerspectiveCamera(40, rr.domElement.width / rr.domElement.height, .1, 420) : window.__CAM, W = rr.domElement.width, H = rr.domElement.height, P = [], S = [], vc = window.__CAM; if (da === 'testa') { /* a 1,4 u da un corpo, sulla retta che passa per un palo della porta piu' vicina */ const E = window.__CPM_AV1029().find(a => a && a._isHero && a.root), q = E.root.getWorldPosition(new T.Vector3()), g = q.x < 0 ? -48.6 : 48.6, d = Math.hypot(q.x - g, q.z - 3.66) || 1; da = [q.x + (q.x - g) / d * 1.4, 1.75, q.z + (q.z - 3.66) / d * 1.4, g, 1.3, 3.66]; }
  if (da) { cam.position.set(da[0], da[1], da[2]); cam.lookAt(da[3], da[4], da[5]); cam.updateMatrixWorld(); }
  s.traverse(o => { if (!o.isMesh || !o.material) return; if (!Array.isArray(o.material) && o.material.userData && o.material.userData.porta1705) P.push(o); else if (o.isSkinnedMesh && o.visible) S.push(o); });
  if (!P.length || !cam) return null;
  const vera = P[0].material.depthTest, m = new T.MeshBasicMaterial({ color: 0xff00ff, fog: false, transparent: true, toneMapped: false }), rt = new T.WebGLRenderTarget(W, H), px = new Uint8Array(W * H * 4), mt = P.map(o => o.material);
  const conta = prova => { m.depthTest = prova; P.forEach(o => o.material = m); const r0 = rr.getRenderTarget(); rr.setRenderTarget(rt); rr.clear(); rr.render(s, cam); rr.readRenderTargetPixels(rt, 0, 0, W, H, px); rr.setRenderTarget(r0); window.__CAM = vc; let n = 0; for (let i = 0; i < px.length; i += 4) if (px[i] > 235 && px[i + 1] < 25 && px[i + 2] > 235) n++; P.forEach((o, i) => o.material = mt[i]); return n; };
  const A = conta(false), B = conta(true), V = conta(vera); S.forEach(o => o.visible = false); const A2 = conta(false), C = conta(true); S.forEach(o => o.visible = true); rt.dispose(); m.dispose();
  let f = null; if (foto) { rr.render(s, cam); f = rr.domElement.toDataURL('image/jpeg', .9); window.__CAM = vc; }
  return { A, A2, B, C, stampati: V - B, vera, f, tpl: (window.__CPM_STADI246 || {}).tpl, cam: cam.position.toArray().map(v => +v.toFixed(1)) };
}
