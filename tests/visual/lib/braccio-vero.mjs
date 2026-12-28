/* IL METRO DEL BRACCIO VERO (giro 3197). Installa in pagina window.BV: misura le braccia di un corpo CGTrader sulle ossa, dopo clip, IK e regola delle spalle.
   Tutto e' in gradi e rispetto al CORPO, non alla telecamera. Zero e segni, uguali ai due lati:
   ele   elevazione dell'omero dal braccio lungo il fianco (0 giu', 180 in alto)
   gom   flessione del gomito attorno alla sua cerniera (0 disteso, negativo = piegato al contrario)
   piano quanto l'avambraccio esce di lato dalla cerniera
   pron  torsione dell'avambraccio: 0 = pollice dalla parte verso cui il gomito piega; + supinazione, - pronazione
   pol   polso: + verso il dorso, - verso il palmo; dev = verso il pollice (+) o verso il mignolo (-)
   piega dove guarda la piega del gomito, nel corpo: [fuori, su, avanti]; pollice e palmo idem.
   rot   rotazione dell'omero su se stesso (+ esterna), solo sotto i 120 gradi di elevazione. */
export const installaBV = () => { const T = THREE, G = 180 / Math.PI, V = () => new T.Vector3();
  const ossa = av => { const B = {}; av.traverse(o => { if (o.isBone && !B[o.name]) B[o.name] = o; }); return B; };
  const cal = { l: { a: new T.Vector3(-0.131, -0.020, -0.991) }, r: { a: new T.Vector3(-0.131, -0.021, -0.991) } };/* cerniera del gomito nello spazio dell'omero: dalla clip di corsa del pacchetto, una volta */
  const BV = window.BV = { ossa, taratura: pkg => { for (const k of ['l', 'r']) { const c = _gomito225(pkg, k); cal[k] = { a: c.asse.clone(), ref: c.ref.clone() }; } return cal; },
    /* misura il corpo COME VIENE DISEGNATO: dentro l'aggiornamento dello scheletro, dopo la regola unica (giro 3198) */
    disegnato: (av, B) => { let sk = null, x = null; av.traverse(o => { if (!sk && o.isSkinnedMesh) sk = o.skeleton; }); av.updateMatrixWorld(true); const v0 = window.__CPM_VEDI3198; window.__CPM_VEDI3198 = s => { if (s === sk) x = BV.misura(av, B, 1); }; sk.update(); window.__CPM_VEDI3198 = v0; return x || BV.misura(av, B); },
    misura: (av, B, fermo) => { B = B || ossa(av); if (!fermo) av.updateMatrixWorld(true); /* corpo specchiato: si misura il suo riflesso */ const RF = B.upperarm_l.matrixWorld.determinant() < 0 ? new T.Matrix4().makeScale(-1, 1, 1) : new T.Matrix4(), MW = n => new T.Matrix4().multiplyMatrices(RF, B[n].matrixWorld), P = n => V().setFromMatrixPosition(MW(n)), q = n => new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(MW(n)));
      const su = P('neck_01').sub(P('pelvis')).normalize(), dx = P('upperarm_r').sub(P('upperarm_l')); dx.addScaledVector(su, -dx.dot(su)).normalize(); const av1 = V().crossVectors(su, dx).normalize();
      const out = {};
      for (const k of ['l', 'r']) { const s = k === 'r' ? 1 : -1, S = P('upperarm_' + k), E = P('lowerarm_' + k), H = P('hand_' + k), m = P('middle_01_' + k), ix = P('index_01_' + k), pk = P('pinky_01_' + k), th = P('thumb_02_' + k);
        const u = E.clone().sub(S).normalize(), f = H.clone().sub(E).normalize(), h = m.clone().sub(H).normalize(), loc = v => [v.dot(dx) * s, v.dot(su), v.dot(av1)];
        const a = cal[k].a.clone().applyQuaternion(q('upperarm_' + k)).normalize();
        const w = ix.clone().sub(pk); const n = V().crossVectors(h, w).multiplyScalar(-s).normalize();/* palmo: il pollice sta dalla sua parte (verificato: pdot positivo su tutte le clip) */
        w.addScaledVector(h, -w.dot(h)).normalize(); const palmo = n;
        const pp = V().crossVectors(u, V().crossVectors(a, u)).normalize();/* a perpendicolare a u */
        const piega = V().crossVectors(pp, u).normalize();/* direzione verso cui l'avambraccio va flettendo */
        const gom = Math.atan2(f.dot(piega), f.dot(u)) * G, piano = Math.asin(Math.max(-1, Math.min(1, f.dot(pp)))) * G;
        /* piega riportata attorno all'avambraccio (rotazione della cerniera) */ const d = V().crossVectors(pp, f).normalize(), lat = V().crossVectors(f, d).normalize();
        const t = w.clone().addScaledVector(f, -w.dot(f)).normalize(); let pron = Math.atan2(t.dot(lat), t.dot(d)) * G * s;
       
        const pn = palmo.clone().addScaledVector(f, -palmo.dot(f)).normalize(), tn = t; const vh = [h.dot(f), h.dot(pn), h.dot(tn)];
        /* rotazione dell'omero: piega attesa portando il braccio dal fianco a u per la via piu' corta */
        const giu = su.clone().negate(), sw = new T.Quaternion().setFromUnitVectors(giu, u), p0 = av1.clone().applyQuaternion(sw), p1 = V().crossVectors(u, p0); let rot = Math.atan2(piega.dot(p1), piega.dot(p0)) * G * s;
        const pv = th.clone().sub(H); out[k] = { ele: u.angleTo(giu) * G, gom, piano, pron, rot, u: loc(u), f: loc(f), piega: loc(piega), pollice: loc(w), palmo: loc(palmo), mano: loc(h), vh, pdot: pv.dot(palmo) };
        /* polso: angolo della mano verso il dorso (-palmo) e verso il pollice */ out[k].pol = Math.atan2(-vh[1], vh[0]) * G; out[k].dev = Math.asin(Math.max(-1, Math.min(1, vh[2]))) * G; }
      return out; } }; };
/* I LIMITI. Persone vere: CDC, Normal Joint Range of Motion Study, uomini 20-44 anni (gomito 0,8 di estensione e 144,6 di flessione, pronazione 76,9, supinazione 85) e valori AAOS riportati da
   Physiopedia (polso 60-80 in flessione e 60-70 in estensione, 20 verso il pollice, 30 verso il mignolo; spalla 70 di rotazione interna e 90 esterna). Tolleranza di circa 10-15 gradi per le lunghezze del
   modello. Oltre i 125 gradi di elevazione la rotazione dell'omero non si misura bene (il braccio punta in alto): li' si chiede che la piega del gomito non guardi in fuori (movimento vero registrato: al piu' 0,26). */
export const LIMITI = { gom: [-10, 155], piano: [-20, 20], pron: [-95, 95], pol: [-85, 75], dev: [-42, 32], rot: [-80, 100], eleRot: 125, piegaFuori: 0.3 };
export const NOMI = { gom: 'gomito al contrario o troppo piegato', piano: 'gomito che piega di lato', pron: 'avambraccio troppo girato', pol: 'polso spezzato', dev: 'polso storto di lato', rot: 'braccio girato nella spalla', piega: 'piega del gomito in fuori a braccio alzato' };
/* x = misura di un braccio → elenco [causa, gradi oltre il limite] */
export const fuori = x => { const e = [], L = LIMITI, d = (v, l) => Math.max(l[0] - v, v - l[1]); for (const k of ['gom', 'piano', 'pron', 'pol', 'dev']) { const z = d(x[k], L[k]); if (z > 0) e.push([k, z]); }
  /* col gomito quasi disteso la direzione della piega non si vede e non si giudica */ if (Math.abs(x.gom) > 12) { if (x.ele < L.eleRot) { const z = d(x.rot, L.rot); if (z > 0) e.push(['rot', z]); } else if (x.piega[0] > L.piegaFuori) e.push(['piega', (x.piega[0] - L.piegaFuori) * 57]); } return e; };
