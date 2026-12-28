#!/usr/bin/env node
/* [giro 2040 · PO-2267] GUARDIANO — LA FILA DELLA FOTO DEGLI AUTOGRAFI STA TUTTA NEL QUADRO IN VERTICALE. Gira la sonda inquadra-1914 sulla
   scena degli autografi (corpi accesi, tempo fermo: numeri e foto nello stesso istante) a 384x758, 360x640, 412x915, 820x1180 e 915x412 e conta
   chi e' tagliato dal bordo o fuori, nello stesso istante della foto. [giro 3395] prima si leggeva l'istante d'apertura (`ist`), con la fila non ancora composta.
   verde: 0 a ogni misura. rosso (__CPM_NO_G2040, il campo di prima): almeno 2 a 384x758. */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
const VPS = '384x758,360x640,412x915,820x1180,915x412';
const giro = async (suf, flags) => { const env = { ...process.env, CPM_FERMO: '1', CPM_SUF: suf, CPM_VPS: VPS }; if (flags) env.CPM_FLAGS = JSON.stringify(flags); else delete env.CPM_FLAGS;
  fs.rmSync(new URL(`./out/inquadra-1914${suf}/`, import.meta.url), { recursive: true, force: true });
  await new Promise((si, no) => execFile(process.execPath, ['inquadra-1914.mjs', 'autografi'], { cwd: new URL('.', import.meta.url).pathname, env, timeout: 400000, maxBuffer: 1e8 }, e => e ? no(e) : si()));
  const R = JSON.parse(fs.readFileSync(new URL(`./out/inquadra-1914${suf}/esito.json`, import.meta.url))).autografi; const o = {};
  for (const [k, v] of Object.entries((R && R.vp) || {})) o[k] = v && v.persone >= 9 ? v.tagliate + v.fuori : 99; return o; };
const [V, Rr] = await Promise.all([giro('-2040v'), giro('-2040r', { __CPM_NO_G2040: 1 })]);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(Rr));
const ok = Object.keys(V).length === 5 && Object.values(V).every(x => x === 0) && (Rr['384x758'] | 0) >= 2;
console.log(ok ? '✅ autografi-2040: la fila sta nel quadro, e il rosso si vede' : '❌ autografi-2040'); process.exit(ok ? 0 : 1);
