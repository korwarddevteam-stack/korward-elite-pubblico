#!/usr/bin/env node
/* [giro 2040 · PO-2267] GUARDIANO — LA FILA DELLA FOTO DEGLI AUTOGRAFI STA TUTTA NEL QUADRO IN VERTICALE. Gira la sonda inquadra-1914 sulla
   scena degli autografi (corpi accesi, tempo fermo: numeri e foto nello stesso istante) a 384x758, 360x640, 412x915, 820x1180 e 915x412 e conta
   i protagonisti (alti almeno meta' del piu' grande) con testa, mano o spalla fuori dal quadro.
   verde: 0 a ogni misura. rosso (__CPM_NO_G2040, il campo di prima): almeno 2 a 384x758. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const VPS = '384x758,360x640,412x915,820x1180,915x412';
const giro = (suf, flags) => { const env = { ...process.env, CPM_FERMO: '1', CPM_SUF: suf, CPM_VPS: VPS }; if (flags) env.CPM_FLAGS = JSON.stringify(flags); else delete env.CPM_FLAGS;
  fs.rmSync(new URL(`./out/inquadra-1914${suf}/`, import.meta.url), { recursive: true, force: true });
  execFileSync(process.execPath, ['inquadra-1914.mjs', 'autografi'], { cwd: new URL('.', import.meta.url).pathname, env, stdio: ['ignore', 'ignore', 'inherit'], timeout: 400000 });
  const R = JSON.parse(fs.readFileSync(new URL(`./out/inquadra-1914${suf}/esito.json`, import.meta.url))).autografi; const o = {};
  for (const [k, v] of Object.entries((R && R.ist) || {})) if (!k.includes('+')) o[k] = (v.protTesta | 0) + (v.protMani | 0) + (v.protSpalle | 0) ? Math.max(v.protTesta | 0, v.protMani | 0, v.protSpalle | 0) : 0; return o; };
const V = giro('-2040v'), Rr = giro('-2040r', { __CPM_NO_G2040: 1 });
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(Rr));
const ok = Object.keys(V).length === 5 && Object.values(V).every(x => x === 0) && (Rr['384x758'] | 0) >= 2;
console.log(ok ? '✅ autografi-2040: la fila sta nel quadro, e il rosso si vede' : '❌ autografi-2040'); process.exit(ok ? 0 : 1);
