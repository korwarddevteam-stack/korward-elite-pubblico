#!/usr/bin/env node
/* GUARDIANO: nella schermata d'avvio, a freddo, ogni scheda di salvataggio mostra il volto della SUA carriera.
     S · carriera col volto scelto alla creazione (voltoEroe 832): la scheda mostra quello;
     V · carriera di prima della scelta (senza voltoEroe): il primo volto dell'aspetto, lo stesso che la carriera usa (voltoEroeId23).
   Uso: npm run volto-salvataggio · CPM_ROSSO=1 deve far cadere S e V. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), p = await (await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' })).newPage();
await installCdnRoutes(p);
const base = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8')), uno = JSON.parse(JSON.stringify(base)), due = JSON.parse(JSON.stringify(base));
Object.assign(uno.player, { name: 'Marco Riva', avatarId: 2, voltoEroe: 832 }); Object.assign(due.player, { name: 'Luca Neri', avatarId: 5 }); delete due.player.voltoEroe;
await p.addInitScript(([a, c, r]) => { if (r) window.__CPM_NO_GVOLTOSALV = 1; localStorage.setItem('cpm-v3', a); localStorage.setItem('cpm-v3-s2', c); }, [JSON.stringify(uno), JSON.stringify(due), ROSSO]);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
/* si aspettano i due volti disegnati, non un tempo fisso */
await p.waitForFunction(() => VOLTI23.idx && document.querySelectorAll('[data-cpm=titolo3019] [data-cpm-figurina] img').length >= 2, null, { timeout: 90000 });
const r = await p.evaluate(() => { const nome = u => String(u || '').split('/').pop(), v = [...document.querySelectorAll('[data-cpm=titolo3019] [data-cpm-figurina] img')].map(i => nome(i.getAttribute('src')));
  const dalNome = n => nome(voltoUrl('giocatore', n)); return { v, attesi: [832, candidatiEroe23(5)[0]].map(n => nome(_fileVolto23(n))), nomi: ['Marco Riva', 'Luca Neri'].map(dalNome) }; });
await b.close(); srv.close();
let V = true; for (const [i, k, t] of [[0, 'S', 'volto scelto'], [1, 'V', 'carriera senza volto scelto']]) { const separa = r.attesi[i] !== r.nomi[i], ok = separa && r.v[i] === r.attesi[i]; V = V && ok; console.log(`  ${ok ? '✓' : '✗'} ${k} · ${t}: in scheda ${r.v[i]}, atteso ${r.attesi[i]} (dal nome uscirebbe ${r.nomi[i]}${separa ? '' : ', uguale: la prova non separa'})`); }
console.log(`${V ? '✅' : '❌'} volto-salvataggio [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(V ? 0 : 1);
