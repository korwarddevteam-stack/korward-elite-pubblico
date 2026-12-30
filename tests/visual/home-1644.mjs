#!/usr/bin/env node
/* [giro 1644 · PO-1871] GUARDIANO home-1644 — il primo giorno di stagione la Home mostra «Avvia Stagione» senza scorrere.
   Gioco vero (carriera appena firmata, S1 W1, apertura di stagione da fare; fixture primo-giorno-1644.json), 384x758 testo normale
   e 360x640 testo +30%. Verde: a 384x758 il tasto «Avvia Stagione» della card Prossima e' toccabile al suo centro senza scorrere (a
   360x640 col testo +30% la card Prossima da sola e' piu' alta dello spazio sopra la barra: lì si pretende che il tasto affiori sopra
   la barra, cioe' che il suo bordo alto sia toccabile, e non piu' 150 px sotto lo schermo come prima); la card
   «Corsa alla prima squadra» non c'e' finche' la stagione non parte. Rosso window.__CPM_NO_G1644 → DEVE essere bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node home-1644.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = path.join(ROOT, 'docs', 'sviluppo', 'giro1644'); fs.mkdirSync(FOTO, { recursive: true });
const INIT = JSON.parse(fs.readFileSync(new URL('./fixtures/primo-giorno-1644.json', import.meta.url), 'utf8'));
const SCHERMI = [{ id: '384x758', w: 384, h: 758, t: '', pieno: true }, { id: '360x640-130', w: 360, h: 640, t: '30', pieno: false }];
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const esito = {};
try {
  for (const braccio of ['verde', 'rosso']) {
    const mot = [];
    for (const sc of SCHERMI) {
      const page = await browser.newPage({ viewport: { width: sc.w, height: sc.h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
      await installCdnRoutes(page);
      await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1644 = 1;
        if (!sessionStorage.getItem('p1644')) { localStorage.clear(); for (const k in d) localStorage.setItem(k, d[k]); if (t) localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('p1644', '1'); } }, [INIT, sc.t, braccio === 'rosso']);
      await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 90000 });
      await page.waitForSelector('[data-cpm="prossima-v2"]', { timeout: 90000 }); await sleep(2500); await page.evaluate(()=>{const b=[...document.querySelectorAll('[data-cpm="bentornato-383"] button')].find(x=>/riprendi da qui/i.test(x.innerText));if(b)b.click();}).catch(()=>{}); await sleep(600); /* [giro 1325] il «Bentornato» del 383 copre la Home se il salvataggio e' vecchio: si chiude come fa il giocatore */
      const m = await page.evaluate(() => {
        const b = [...document.querySelectorAll('[data-cpm="prossima-v2"] button')].find(x => /avvia stagione/i.test(x.innerText)); if (!b) return null;
        const r = b.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const hit = cy > 0 && cy < innerHeight ? document.elementFromPoint(cx, cy) : null;
        const sopra = document.elementFromPoint(cx, Math.min(innerHeight - 1, r.top + 6));
        return { top: Math.round(r.top), bottom: Math.round(r.bottom), h: innerHeight, colpito: !!(hit && b.contains(hit)), affiora: !!(r.top + 6 < innerHeight && sopra && b.contains(sopra)), corsa: !!document.querySelector('[data-cpm="corsa163"]') };
      });
      await page.screenshot({ path: path.join(FOTO, `${braccio}-${sc.id}.png`) }); await page.close();
      if (!m) { mot.push(`${sc.id}: «Avvia Stagione» non trovato`); continue; }
      console.log(`  ${braccio} ${sc.id}: «Avvia Stagione» ${m.top}-${m.bottom} su ${m.h}, ${m.colpito ? 'toccabile' : 'NON toccabile'}, card corsa ${m.corsa ? 'si' : 'no'}`);
      if (sc.pieno ? !m.colpito : !m.affiora) mot.push(`${sc.id}: «Avvia Stagione» sotto il bordo o coperto (${m.top}-${m.bottom}/${m.h})`);
      if (m.corsa) mot.push(`${sc.id}: la card «Corsa alla prima squadra» c'e' prima che la stagione parta`);
    }
    esito[braccio] = mot; console.log(`[${braccio}] ${mot.length ? 'ROSSO — ' + mot.join(' · ') : 'VERDE'}`);
  }
} finally { await browser.close(); srv.close(); }
const ok = esito.verde.length === 0 && esito.rosso.length > 0;
console.log(ok ? 'home-1644: VERDE (verde passa, rosso bocciato)' : 'home-1644: ROSSO');
process.exit(ok ? 0 : 1);
