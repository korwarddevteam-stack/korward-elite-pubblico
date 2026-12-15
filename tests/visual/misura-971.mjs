#!/usr/bin/env node
/* SONDA del giro 971 (PO-932 «stretching del ritiro»): apre il racconto del ritiro coi corpi accesi, forza la scena `stretching`
   sulla prima pagina (__CPM_R518_FORZA, solo banco) e misura sui corpi veri, per ~4 s di scena:
     · esercizio di ciascun corpo (testimone __CPM_ST971, solo nel verde)
     · ginocchio: angolo coscia-polpaccio massimo (quadricipite = gamba piegata dietro)
     · mano al petto: distanza minima polso opposto-spalla (braccio al petto)
     · suola: quota del piede piu' basso di ogni corpo fermo (deve restare a terra: |y| <= 0,05 u)
     · spalle: la regola _spalle146 resta attiva (testimone di ritiro: nessun corpo con spalle fuori dalla fascia, misura grezza)
   CPM_FOTO=<file.png> salva il quadro a 412 px (primo piano del cerchio). CPM_ROSSO=1 arma __CPM_NO_G971. */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta } from './misura-489.mjs';
import { INIETTA146 } from './spalle-146-misura.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';

export async function misura971(b, port, rosso, foto) {
  const init = { __CPM_GLB: true, ...(process.env.CPM_SOLO971 ? { __CPM_SOLO971: 1 } : {}), ...(process.env.CPM_FRONTE971 ? { __CPM_LATO971: 0.35, __CPM_AV971: 3.3 } : {}), __CPM_TOD: process.env.CPM_TOD || 'day', __CPM_R518_FORZA: ['stretching', 'stretching', 'stretching'], ...(rosso ? { __CPM_NO_G971: true } : {}) };
  const { ctx, page, err } = await apriRitiro(b, port, init, { viewport: { width: 412, height: 838 }, deviceScaleFactor: 2 });
  try {
    await attendiPronta(page);
    await page.waitForFunction(() => { const D = window.__CPM_R481_DBG; return D && D.S && D.S.sc && D.S.sc.id === 'stretching' && D.uomini.length; }, null, { timeout: 60000 }).catch(() => {});
    await sleep(3000);
    const m = await page.evaluate(() => new Promise(res => {
      const D = window.__CPM_R481_DBG; if (!D || !D.S.sc || D.S.sc.id !== 'stretching') return res(null); const T = THREE; const v = new T.Vector3(), w = new T.Vector3();
      const vis = D.uomini.filter(u => u.av.visible);
      const ossa = vis.map(u => { const o = {}; u.av.traverse(b => { if (b.isBone) o[b.name] = b; }); return o; });
      const acc = vis.map(() => ({ gin: 0, mano: 9, suolaMin: 9, suolaMax: -9, es: {} }));
      let n = 0; const N = 60;
      const ang = (a, b, c) => { const x = a.clone().sub(b).normalize(), y = c.clone().sub(b).normalize(); return Math.acos(Math.max(-1, Math.min(1, x.dot(y)))) * 180 / Math.PI; };
      const passo = () => {
        vis.forEach((u, i) => { const B = ossa[i]; u.av.updateMatrixWorld(true); const a = acc[i];
          for (const s of ['l', 'r']) { if (!B['thigh_' + s] || !B['calf_' + s] || !B['foot_' + s]) continue;
            const t = B['thigh_' + s].getWorldPosition(new T.Vector3()), c = B['calf_' + s].getWorldPosition(new T.Vector3()), f = B['foot_' + s].getWorldPosition(new T.Vector3());
            a.gin = Math.max(a.gin, 180 - ang(t, c, f)); }
          for (const s of ['l', 'r']) { const o = s === 'l' ? 'r' : 'l'; if (!B['hand_' + s] || !B['upperarm_' + o]) continue;
            const alt = u.av.userData.alt489 || 1.8; a.mano = Math.min(a.mano, B['hand_' + s].getWorldPosition(v).distanceTo(B['upperarm_' + o].getWorldPosition(w)) / alt); }
          const yl = B.foot_l ? B.foot_l.getWorldPosition(v).y : 9, yr = B.foot_r ? B.foot_r.getWorldPosition(w).y : 9; const ym = Math.min(yl, yr);
          a.suolaMin = Math.min(a.suolaMin, ym); a.suolaMax = Math.max(a.suolaMax, ym);
          const e = u.av.userData.es971; if (e) a.es[e] = 1; });
        if (++n < N) requestAnimationFrame(passo); else res({ scena: D.S.sc.id, corpi: vis.map((u, i) => ({ chi: (u.o && (u.o.nome || u.o.ruolo || ('n' + u.o.slot))) || '?', clip: u.cur && u.cur.getClip ? u.cur.getClip().name : '-',
          gin: +acc[i].gin.toFixed(0), mano: +acc[i].mano.toFixed(3), suola: [+acc[i].suolaMin.toFixed(3), +acc[i].suolaMax.toFixed(3)], es: Object.keys(acc[i].es) })), st: window.__CPM_ST971 || null });
      };
      requestAnimationFrame(passo); }));
    await page.evaluate(INIETTA146);
    const sp0 = await page.evaluate(() => { const D = window.__CPM_R481_DBG; if (!D || !window.__misura146) return [];
      return D.uomini.filter(u => u.av.visible && u.o && u.o.ruolo !== 'mister' && u.o.ruolo !== 'staff').map(u => { const m = window.__misura146(u.av); return m && !m.errore ? m.SjAj : null; }); });
    if (m) m.SjAj = sp0;
    if (foto) {
      /* la camera del gioco (orbita lenta attorno al cerchio): la foto e' quella che vede il giocatore */
      await sleep(1500);
      const tela = await page.$('[data-cpm=ritiro489]');
      if (tela) await tela.screenshot({ path: foto }); else await page.screenshot({ path: foto });
    }
    const spalle = {};
    if (process.env.CPM_SCATTI) {/* primo piano di lato di un corpo per ogni esercizio: CPM_SCATTI=<prefisso> → /tmp/<prefisso>-<esercizio>.png */
      for (const es of ['quad-r', 'petto-r', 'avanti-r', 'quad-l']) {
        await page.waitForFunction((es) => { const s = window.__CPM_ST971; return s && (s.es[es] || 0) >= s.corpi; }, es, { timeout: 150000, polling: 200 }).catch(() => {});
        /* a meta' della tenuta: il tempo di scena del banco e' lento, si aspetta sull'orologio della scena (t del testimone) */
        const t0 = await page.evaluate(() => window.__CPM_ST971.t);
        await page.waitForFunction((t0) => window.__CPM_ST971.t >= t0 + 1.6, t0, { timeout: 60000, polling: 200 }).catch(() => {});
        /* spalle (regola 146) misurate su TUTTI i corpi del cerchio nella tenuta dell'esercizio: Sj/Aj in [2,30 · 2,65], omero/H e avambraccio/H */
        const sp = await page.evaluate(() => { const D = window.__CPM_R481_DBG; (window.__NASC971 || []).forEach(v => { v.av.visible = true; v.om.visible = true; }); window.__NASC971 = [];
          return D.uomini.filter(u => u.av.visible && u.av.userData.es971).map(u => { const m = window.__misura146 ? window.__misura146(u.av) : null; return m && !m.errore ? { es: u.av.userData.es971, SjAj: m.SjAj, ua: m.ua, fa: m.fa } : { es: u.av.userData.es971, errore: m && m.errore }; }); });
        spalle[es] = sp;
        await page.evaluate(() => { const D = window.__CPM_R481_DBG; const L = D.uomini.filter(u => u.av.visible && u.av.userData.es971), u = L[Math.min(2, L.length - 1)]; if (!u) return; const p = u.av.position, ry = u.av.rotation.y;
          const f = [Math.sin(ry), Math.cos(ry)], sd = [f[1], -f[0]]; const k = +(window.__CPM_LATO971 || 1);
          if (window.__CPM_SOLO971) D.uomini.forEach(v => { if (v !== u && v.av.visible) { v.av.visible = false; v.om.visible = false; (window.__NASC971 = window.__NASC971 || []).push(v); } });
          D.S.sc.cam = { pos: [p.x + sd[0] * 3.4 * k + f[0] * +(window.__CPM_AV971 || 0.4), 1.1, p.z + sd[1] * 3.4 * k + f[1] * +(window.__CPM_AV971 || 0.4)], look: [p.x, 0.85, p.z] }; D.S.sc.snap = true; });
        await sleep(1200);
        const tela = await page.$('[data-cpm=ritiro489]');
        await (tela || page).screenshot({ path: `/tmp/${process.env.CPM_SCATTI}-${es}.png` });
      }
    }
    return { m, spalle, err };
  } finally { await ctx.close(); }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
  const R = await misura971(b, port, !!process.env.CPM_ROSSO, process.env.CPM_FOTO || null);
  console.log(JSON.stringify(R, null, 1));
  await b.close(); srv.close();
}
