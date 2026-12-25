#!/usr/bin/env node
/* GUARDIANO [giro 2055 · PO-2282] LA SCENA DURA IL SUO TEMPO ANCHE SU UN DISPOSITIVO LENTO. Infermeria aperta coi modelli in ritardo (velo di attesa) e la
   pagina occupata per 1,2 s appena la scena si apre: il tempo senza velo dal montaggio alla chiusura deve essere quello dichiarato (6,8 s); col rosso
   (__CPM_NO_G2055) il velo passato prima della prima lettura viene tolto alla scena.   npm run attesa-2055 */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { ritmo } from './ritmo-2051.mjs';
const srv = await startServer(), b = await launchBrowser(), p = srv.address().port, D = 6800, o = { lento: 3500, blocco: 1200 }, g = [];
const V = await ritmo(b, p, 'infermeria', o), R = await ritmo(b, p, 'infermeria', { ...o, flag: ['__CPM_NO_G2055'] }); g.push(...V.pe, ...R.pe);
if (!V.st || !R.st || V.st.velo < 1000 || R.st.velo < 1000) g.push('non giudicato: il velo non si e\' visto');
else { if (Math.abs(V.st.vista - D) > 300) g.push(`senza velo dura ${V.st.vista} ms, attesi ${D}`); if (!(R.st.vista <= D - 600)) g.push(`il rosso non cade (${R.st.vista} ms)`); }
console.log(`infermeria: senza velo ${V.st && V.st.vista} ms (velo ${V.st && V.st.velo}) · prima ${R.st && R.st.vista} ms (velo ${R.st && R.st.velo})${g.length ? ' · ' + g.join(' · ') : ''}`);
console.log(g.length ? 'attesa-2055: ROSSO' : 'attesa-2055: VERDE'); await b.close(); srv.close(); process.exit(g.length ? 1 : 0);
