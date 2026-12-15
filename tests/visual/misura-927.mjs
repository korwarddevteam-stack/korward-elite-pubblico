#!/usr/bin/env node
/* [giro 962 PO-927] sonda: i lettori di matchPlayersRef rimasti fuori dal 813/830 (base23, pal84, sc868) leggono lo specchio
   uguale all'ultimo disegno confermato (_mpC699) e al motore? Una partita per pagina, motore acceso.
   CPM_NOME927, CPM_VEL927 (1|1.5|2), CPM_MIN927 (90 = intera), CPM_PROMPT927=starter|default. Stampa per sito n · dc (diverso dal confermato) · dm (diverso dal motore). */
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const D = path.dirname(new URL(import.meta.url).pathname);
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { apriCarriera166, apriPrompt166, gioca166 } = await import(pathToFileURL(path.join(D, 'lib/partita-166.mjs')).href);
const NOME = process.env.CPM_NOME927 || 'Marco Bellandi', VEL = process.env.CPM_VEL927 || '1', MIN = +(process.env.CPM_MIN927 || 90), PR = process.env.CPM_PROMPT927 || 'starter';
const init = { __CPM_MP927ON: 1 };
const o = await apriCarriera166({ init, nome: NOME, vel: VEL });
try {
  if (PR === 'default') await apriPrompt166(o.page); else await apriPrompt166(o.page, null, 'starter');
  const g = await gioca166(o.page, 'intera', { fermaAlMinuto: MIN >= 90 ? 0 : MIN, tetto: 500000 });
  const W = await o.page.evaluate(() => window.__CPM_MP927 || null);
  const out = { nome: NOME, vel: VEL, prompt: PR, minMax: g.minMax, errori: o.errs.length, siti: W && W.siti };
  console.log(JSON.stringify(out));
  fs.mkdirSync(path.join(D, 'out'), { recursive: true });
  fs.writeFileSync(path.join(D, 'out', `misura-927-${NOME.replace(/\W+/g, '_')}-${VEL}-${PR}.json`), JSON.stringify(out));
} finally { await o.b.close().catch(() => {}); o.srv.close(); }
