/* [giro 1528 · PO-1755] Gira una sonda qualsiasi sul percorso vero senza toccarla: accende __CPM_COMEVERO703 in ogni pagina.
   Uso: cd tests/visual && node --import ./comevero-1528.mjs <sonda>.mjs */
import { chromium } from 'playwright';
const L = chromium.launch.bind(chromium);
const add = async (x) => { try { await x.addInitScript(() => { window.__CPM_COMEVERO703 = 1; }); } catch (e) {} return x; };
chromium.launch = async (...a) => { const b = await L(...a); const NC = b.newContext.bind(b), NP = b.newPage.bind(b);
  b.newContext = async (...o) => { const c = await NC(...o); await add(c); return c; };
  b.newPage = async (...o) => { const p = await NP(...o); await add(p); return p; }; return b; };
