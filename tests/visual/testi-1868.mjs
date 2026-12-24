#!/usr/bin/env node
/* [giri 1868-1873] GUARDIANO testi-1868 — pannello Nazione e Coppe contro i fatti, su due carriere VERE salvate alla 5ª stagione da
   misura-racconti-1480 (fixtures/italia-s5-1868.json: Italia, da FC Felsineo a FC Islington, Europeo fuori ai gironi, Mondiale mancato;
   fixtures/argentina-s5-1868.json: Argentina, da FC Amsterdam ad AT Manzanares, campione del mondo nella S.4).
   (1868) badge «Titolare» solo se il CT ti mette primo: l'Italia ti ha «primo nome dietro al titolare» → «Nel gruppo».
   (1869) «Momenti in Nazionale» mostra qualificazioni e uscite dal diario, e la Coppa delle Nazioni per nome (mai «nations_cup»).
   (1870) le giornate 5-8 della qualificazione si leggono «(ritorno)» (frase nel codice).
   (1871) una finale pari nell'albo delle coppe dice chi l'ha vinta ai rigori.
   (1872) a torneo giocato la card del girone di qualificazione parla al passato, e nel pannello non c'e' un tasto «Che festa!» che non fa niente.
   (1873) la finale della Coppa delle Nazioni si legge «Finale» nelle partite in Nazionale (frase nel codice).
   Rossi window.__CPM_NO_G1868..1873. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const IT = JSON.parse(fs.readFileSync(new URL('./fixtures/italia-s5-1868.json', import.meta.url)));
const AR = JSON.parse(fs.readFileSync(new URL('./fixtures/argentina-s5-1868.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function schede(P, rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; if (r) { for (let n = 1868; n <= 1873; n++) window['__CPM_NO_G' + n] = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, [P, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600);
  const out = {};
  for (const t of ['nazionale', 'coppe']) {
    await page.evaluate((t) => window.__CPM_CAREER.goTab(t), t); await sleep(1100);
    for (let k = 0; k < 3; k++) { await page.evaluate(() => { for (const b of [...document.querySelectorAll('button,[role=button]')]) if (/›\s*$/.test((b.textContent || '').trim()) && b.getAttribute('aria-expanded') !== 'true') b.click(); }); await sleep(500); }
    out[t] = await page.evaluate(() => document.body.innerText || '');
    if (t === 'nazionale') out.tasto = await page.evaluate(() => !!document.querySelector('[data-cpm="cammino440-ok"]'));
  }
  await page.close(); return { ...out, err };
}
const riga = (T, re) => { const m = T.split('\n').find(l => re.test(l)); return m ? m.trim().slice(0, 110) : null; };
const dif = []; const S = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8');
const R = {};
for (const [n, r] of [['verde', false], ['rosso', true]]) {
  const i = await schede(IT, r), a = await schede(AR, r);
  R[n] = {
    badgeIt: /Nel gruppo\s*\n\s*In Nazionale/.test(i.nazionale) ? 'Nel gruppo' : /Titolare\s*\n\s*In Nazionale/.test(i.nazionale) ? 'Titolare' : null,
    badgeAr: /Titolare\s*\n\s*In Nazionale/.test(a.nazionale) ? 'Titolare' : null,
    grezzo: /nations_cup/.test(i.nazionale), momentoUscita: /Europeo: fuori ai gironi/.test(i.nazionale), ncNome: /Coppa delle Nazioni: finale persa/.test(i.nazionale),
    rigori: riga(i.coppe, /ai rigori/), cardAr: riga(a.nazionale, /nel girone con 12 punti:/), tasto: a.tasto,
    err: [...i.err, ...a.err],
  };
  console.log(`${n}: ${JSON.stringify(R[n])}`);
}
const V = R.verde, X = R.rosso;
if (V.badgeIt !== 'Nel gruppo' || V.badgeAr !== 'Titolare') dif.push(`verde 1868: badge Italia ${V.badgeIt} · Argentina ${V.badgeAr}`); if (X.badgeIt !== 'Titolare') dif.push('rosso 1868: il guardiano non vede');
if (V.grezzo || !V.momentoUscita || !V.ncNome) dif.push(`verde 1869: grezzo ${V.grezzo} uscita ${V.momentoUscita} coppa ${V.ncNome}`); if (!X.grezzo) dif.push('rosso 1869: il guardiano non vede');
if (!/\(ritorno\)".*giro 1870/.test(S)) dif.push('1870: «(ritorno)» sulla qualificazione non c\'e\' piu\'');
if (!V.rigori || !/FC Islington ai rigori/.test(V.rigori)) dif.push(`verde 1871: ${V.rigori}`); if (X.rigori) dif.push('rosso 1871: il guardiano non vede');
if (!V.cardAr || !/qualificata al Mondiale della stagione 4/.test(V.cardAr) || V.tasto) dif.push(`verde 1872: ${V.cardAr} · tasto ${V.tasto}`);
if (!X.cardAr || !/si gioca in estate/.test(X.cardAr) || !X.tasto) dif.push('rosso 1872: il guardiano non vede');
if (!/" · Finale":""\)\/\* \[giro 1873/.test(S)) dif.push('1873: la finale della Coppa delle Nazioni non si legge piu\' «Finale»');
if (V.err.length) dif.push('errori di pagina: ' + V.err[0]);
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO testi-1868:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE testi-1868 (1868-1873, due carriere vere alla 5ª stagione)'); process.exit(0);
