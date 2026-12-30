#!/usr/bin/env node
/* [giro 3919 · PO-4146] LE MISURE DEL BANCO RESTANO SUL BANCO. Nel gioco vero (__CPM_GIOCO3919 lo imita dentro cpmtest) l'infermeria non misura
   la pelle delle mani contro la fascia (gap2607) e l'ufficio non la misura contro la scrivania (mani1026); sul banco tutte e due restano, o i
   guardiani polso-fisio-3363, dita-sf5 e spogliatoio-1026 resterebbero ciechi.
   G gioco: scena aperta, corpi presenti, nessuna misura    B banco: le due misure ci sono    E nessun errore di pagina
   CPM_ROSSO=1: __CPM_NO_G3919 (il gioco torna a misurare): deve cadere G. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser(), porta = srv.address().port, rosso = process.env.CPM_ROSSO === '1'; let ok = true;
const s = (p, t) => { ok = ok && !!p; console.log(`${p ? '✅' : '❌'} ${t}`); };
async function giro(nome, flag) {
  const conta = `let corpi=0,gap=0;window.__P1610.s.traverse(x=>{if(x.isSkinnedMesh&&x.visible)corpi++;if(x.userData&&x.userData.gap2607)gap++;});const u=window.__CPM_UFF862;window.__B80.m3919={corpi,gap,mani:!!(u&&u.mani1026&&u.mani1026.n>0)};`;
  const r = await apri(b, porta, nome, { flag, sec: 2.5, conta }), o = r.m3919 || { corpi: 0, gap: -1, mani: null };
  o.pe = r.pe || []; return o; }
const G = ['__CPM_GIOCO3919'].concat(rosso ? ['__CPM_NO_G3919'] : []);
try {
  const [gf, gu, bf, bu] = [await giro('fisio', G), await giro('ufficio', G), await giro('fisio', []), await giro('ufficio', [])];
  s(gf.corpi > 0 && !gf.gap, `G: infermeria nel gioco, corpi ${gf.corpi}, misure ${gf.gap}`);
  s(gu.corpi > 0 && !gu.mani, `G: ufficio nel gioco, corpi ${gu.corpi}, misura ${gu.mani}`);
  s(bf.gap > 0, `B: infermeria sul banco, misure ${bf.gap}`);
  s(bu.mani, `B: ufficio sul banco, misura ${bu.mani}`);
  s(![gf, gu, bf, bu].some(x => x.pe.length), `E: errori di pagina ${JSON.stringify([gf, gu, bf, bu].flatMap(x => x.pe))}`);
} catch (e) { s(false, 'caduto: ' + String(e && e.message || e).slice(0, 200)); }
await b.close(); srv.close(); console.log('ESITO misure-banco-3919' + (rosso ? ' (rosso)' : '') + ': ' + (ok ? 'VERDE' : 'ROSSO')); process.exit(ok ? 0 : 1);
