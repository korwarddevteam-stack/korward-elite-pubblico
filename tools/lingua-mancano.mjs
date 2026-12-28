#!/usr/bin/env node
/* COSA MANCA IN INGLESE: scritte italiane di src/ (tools/lingua-estrai.mjs) che il motore lascia, anche in parte, in italiano.
   Uso: node tools/lingua-mancano.mjs [elenco.json]   — poi si traducono in tools/lingua/diz/zz-correzioni.json e si rifa' tools/lingua-build.mjs.
   Nell'elenco restano nomi propri, cori di curva e chiavi interne: non vanno tradotti. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let elenco = process.argv[2];
if (!elenco) { elenco = path.join(os.tmpdir(), 'lingua-elenco.json'); execFileSync('node', [path.join(ROOT, 'tools/lingua-estrai.mjs'), elenco], { stdio: 'ignore' }); }
/* il motore gira fuori dal browser con un documento finto */
const w = { document: { documentElement: {} }, Node: function () {}, HTMLElement: function () {}, Element: function () {}, CanvasRenderingContext2D: function () {}, alert() {}, confirm() {} };
w.window = w; vm.createContext(w); vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/lingua/en.js'), 'utf8'), w);
const M = w.__LINGUA, D = w.__CPM_EN; let n = 0;
for (const m of JSON.parse(fs.readFileSync(elenco, 'utf8'))) { if (m.s in D || m.s.trim() in D || !M.resti(M.tr(m.s))) continue; n++; console.log(m.dove + '\t' + JSON.stringify(m.s).slice(0, 200)); }
console.log(n, 'scritte da guardare');
