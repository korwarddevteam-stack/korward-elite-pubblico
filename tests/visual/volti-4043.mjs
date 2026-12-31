#!/usr/bin/env node
/* [giro 4043 · PO-4270, dal lavoro sulla pre-partita nuova: «nelle formazioni l'avversario abbia lo stesso volto che ha in campo e nel prepartita»]
   GUARDIANO `npm run volti-4043`. Una partita di club in trasferta e una della Nazionale, coi corpi 3D accesi, telefono 412x915. Per ogni giocatore si
   legge il volto dove nasce, in tre schermate della STESSA partita: la foto del volto grande (pre-partita), la foto di ogni figurina (formazioni, le
   due squadre), il numero della testa montata sul corpo (campo, testa470). Verde: ogni nome ha un volto solo. Rosso __CPM_NO_G4043: gli avversari
   delle formazioni tornano a pescare dall'altra meta' dei volti; compagni ed eroe restano identici fra i due bracci. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
const FOTO = process.env.CPM_FOTO, PARTE = process.env.CPM_PARTE || 'tutto';
const monta = k => { const s = window.__CPM_CAREER.snapshot(), d = NAT_CLUB_DATA.Giappone, opp = k === 'NAZ' ? { id: d.id, n: 'Giappone', a: d.a, p: d.p, c: d.c, c2: d.c2, nat: d.nat } : CLUBS.filter(c => !c.isU18 && c.lg === s.club.lg && c.id !== s.club.id)[3];
  const e = document.createElement('div'); e.id = 'sopraV'; e.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(e);
  ReactDOM.createRoot(e).render(React.createElement(LiveMatch, { player: { ...s, nationalCaps: 12, nationalGoals: 5 }, opponent: opp, context: k === 'NAZ' ? 'national' : 'career', isMatchHome: k === 'NAZ', onMatchEnd: () => {}, onQuit: () => {}, onSimulateNat: () => {} })); return opp.n; };
const num = u => { const m = /volto-(\d+)\./.exec(u || ''); return m ? +m[1] : null; };
async function uno(k, rosso) { const no = [], A = await apriCarriera166({ init: { __CPM_G2794: 1, __CPM_PRESENT: 1, ...(rosso ? { __CPM_NO_G4043: 1 } : {}) }, nome: 'Marco Collaudini', reseed: 4027, vp: { width: 412, height: 915 }, glb: true }), P = A.page;
  const V = {}, segna = (nf, dove, n) => { (V[nf] = V[nf] || {})[dove] = [...new Set([...((V[nf] || {})[dove] || []), n])]; }; let opp = '', eroe = 'Marco Collaudini', mio = '', AVV = [];
  const figurine = async () => { for (const x of await P.evaluate(() => [...document.querySelectorAll('#sopraV [data-nf]')].map(e => ({ nf: e.dataset.nf, t: e.getAttribute('data-cpm-figurina') || '', u: (e.querySelector('img') || {}).src || '' })))) if (num(x.u) != null) segna(x.nf, 'formazioni', num(x.u)); };
  try { opp = await P.evaluate(monta, k); await P.waitForFunction(() => document.querySelectorAll('#sopraV [data-cpm="volto2797"][data-ok="1"]').length >= 2, null, { timeout: 60000 }); await sleep(1500);
    const g = await P.evaluate(() => { const c = document.querySelector('#sopraV [data-cpm="loro4037"]'); return { cog: c.firstChild.innerText.trim(), sotto: c.innerText, foto: [...document.querySelectorAll('#sopraV [data-cpm="volto2797"]')].map(x => x.dataset.foto) }; });
    if (FOTO) await P.screenshot({ path: `${FOTO}/${rosso ? 'r-' : ''}${k}-1pre.png` });
    await P.evaluate(() => document.querySelector('#sopraV [data-cpm="gioca-336"]').click());
    await P.waitForFunction(() => document.querySelectorAll('#sopraV [data-nf]').length >= 11, null, { timeout: 60000 }); await sleep(5000); await figurine();
    await P.evaluate(() => { const b = [...document.querySelectorAll('#sopraV button')].find(x => /Avversari/.test(x.innerText)); if (b) b.click(); }); await sleep(3000); await figurine(); if (FOTO) await P.screenshot({ path: `${FOTO}/${rosso ? 'r-' : ''}${k}-2form.png` });
    let C = []; for (let i = 0; i < 200; i++) { await P.evaluate(() => { const b = [...document.querySelectorAll('#sopraV button')].find(x => x.offsetParent && /Ingresso in campo|^Salta|Diplomatico|Siamo pronti|^Continua|^Avanti/i.test(x.innerText.trim())); if (b) b.click(); }).catch(() => {}); await sleep(1000);
      C = await P.evaluate(() => { const s = window.__CPM3D && window.__CPM3D.scene, L = []; if (s) s.traverse(o => { const u = o.userData; if (u && u.chi240 && u.chi240.nome && !u.chi240.tipo && u.testa470 && u.testa470.pronta) L.push([u.chi240.nome, u.testa470.n, u.chi240.ruolo]); }); return L; }).catch(() => []); if (new Set(C.map(x => x[0])).size >= 20) break; }
    C.forEach(([n, v]) => segna(n, 'campo', v)); if (FOTO) await P.screenshot({ path: `${FOTO}/${rosso ? 'r-' : ''}${k}-3campo.png` });
    const F = Object.keys(V).filter(n => V[n].formazioni), T = F.filter(n => V[n].campo), div = T.filter(n => new Set([...V[n].formazioni, ...V[n].campo]).size > 1), grande = F.filter(n => n.split(' ').pop().toUpperCase() === g.cog.toUpperCase() && g.foto.some(u => V[n].formazioni.includes(num(u))));
    AVV = await P.evaluate(() => { const L = []; window.__CPM3D.scene.traverse(o => { const c = o.userData && o.userData.chi240; if (c && c.nome) L.push([c.nome, c.ruolo]); }); return L; }); 
    console.log(`  ${rosso ? 'rosso' : 'verde'} ${k} ${opp}: ${F.length} nomi nelle formazioni, ${T.length} anche in campo, ${div.length} con due volti${div.length ? ' (' + div.slice(0, 3).map(n => n + ' ' + V[n].formazioni + '/' + V[n].campo).join(', ') + ')' : ''} · volto grande ${g.cog} ${g.foto.map(num)} ${grande.length ? 'uguale' : 'DIVERSO'} · ruoli ${[...new Set(AVV.map(x => x[1]))]}`);
    if (T.length < 20) no.push('troppo pochi confronti: ' + T.length); if (!rosso) { if (div.length) no.push('due volti'); if (!grande.length) no.push('volto grande diverso'); } else { if (div.length < 9 || div.length > 11) no.push('col rosso attesi solo gli avversari: ' + div.length); if (div.includes(eroe)) no.push('eroe toccato'); if (grande.length) no.push('volto grande uguale anche col rosso'); }
    if (A.errs.length) no.push('errori di pagina ' + A.errs.join()); if (no.length) console.log('    NO: ' + no.join(' | '));
  } catch (e) { no.push('errore'); console.log(`  ${k} errore`, String(e.message).slice(0, 300), A.errs.join('|')); } finally { await A.b.close(); A.srv.close(); } return { ok: !no.length, V }; }
let v = true, r = true; const G = {}; if (PARTE !== 'rosso') for (const k of ['NAZ', 'CLUB']) { G[k] = await uno(k); v = v && G[k].ok; }
if (PARTE !== 'verde') { const R = await uno('NAZ', true); r = R.ok; if (G.NAZ) { const c = Object.keys(R.V).filter(n => G.NAZ.V[n] && String(R.V[n].campo) !== String(G.NAZ.V[n].campo)); if (c.length) { r = false; console.log('    NO: in campo i volti cambiano fra i due bracci: ' + c.join()); } } }
console.log(`VERDE: ${v ? 'PASSA' : 'NON PASSA'}`); console.log(`ROSSO: ${r ? 'CADE come deve' : 'NON CADE'}`); process.exit(v && r ? 0 : 1);
