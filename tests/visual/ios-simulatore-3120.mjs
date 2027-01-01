#!/usr/bin/env node
/* [giro 3120 · prova iPhone] SONDA su macOS: il gioco in Safari del SIMULATORE iOS vero (xcrun simctl). Un server locale serve il gioco con un pilota
   iniettato (ios-driver-3120.js) che riferisce a /__rep; per ogni evento con «shot» il server fa una foto del simulatore (tacca, bordi, barra di Safari).
   Il «secondo piano» e' vero: si apre Impostazioni sopra Safari e poi si torna a Safari. Audio: NON provato (serve un tocco vero).
   La velocita' (fps) del simulatore su un runner senza scheda grafica NON vale per un telefono vero.
   Uso: CPM_OUT=out/ios-sim-3120 node ios-simulatore-3120.mjs */
import fs from 'node:fs'; import http from 'node:http'; import { execFileSync, spawnSync } from 'node:child_process';
import { startServer } from './lib/harness.mjs';
const OUT = process.env.CPM_OUT || 'out/ios-sim-3120'; fs.mkdirSync(OUT, { recursive: true });
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const DRIVER = fs.readFileSync(new URL('./ios-driver-3120.js', import.meta.url), 'utf8');
const sh = (...a) => spawnSync('xcrun', a, { encoding: 'utf8' });
const lista = JSON.parse(execFileSync('xcrun', ['simctl', 'list', 'devices', 'available', '-j'], { encoding: 'utf8' }));
let scelto = null;
for (const [rt, ds] of Object.entries(lista.devices).sort()) for (const d of ds) if (/iPhone/.test(d.name) && /iOS/.test(rt)) { if (!scelto || /iPhone 1[5-9]( |$)/.test(d.name) && !/Pro|Plus|Max/.test(d.name)) scelto = { ...d, rt }; }
if (!scelto) { console.error('nessun iPhone nel simulatore'); process.exit(2); }
console.log('Simulatore:', scelto.name, scelto.rt, scelto.udid);
const R = { meta: { simulatore: scelto.name, runtime: scelto.rt, data: new Date().toISOString(), nota: 'Safari iOS vero in simulatore su runner senza GPU: la velocita\' non vale per un telefono vero' }, eventi: [] };
const gioco = await startServer(); const pg = gioco.address().port;
const INIEZ = Buffer.from(`<script>window.__DRV_SAVE=${JSON.stringify(SAVE)};</script><script>${DRIVER}</script>`);
let finito = false, shotN = 0;
const foto = (nome) => { const f = `${OUT}/ios-${String(++shotN).padStart(2, '0')}-${nome}.png`; const r = sh('simctl', 'io', scelto.udid, 'screenshot', f); if (r.status !== 0) console.log('foto fallita', nome, r.stderr.slice(0, 120)); };
const proxy = http.createServer((req, res) => {
  if (req.url === '/__rep' && req.method === 'POST') { let b = ''; req.on('data', c => b += c); req.on('end', () => { res.writeHead(204); res.end();
    try { const e = JSON.parse(b); R.eventi.push(e); console.log('EV', e.ev, JSON.stringify(e.d).slice(0, 220));
      if (e.shot) foto(e.shot);
      if (e.ev === 'chiedi-secondo-piano') { setTimeout(() => { sh('simctl', 'launch', scelto.udid, 'com.apple.Preferences'); setTimeout(() => { foto('impostazioni-sopra'); setTimeout(() => { sh('simctl', 'launch', scelto.udid, 'com.apple.mobilesafari'); setTimeout(() => foto('ritorno-safari'), 4000); }, 8000); }, 2500); }, 1500); }
      if (e.ev === 'fine' || e.ev === 'driver-ko') finito = true; } catch (x) {} }); return; }
  http.get({ host: '127.0.0.1', port: pg, path: req.url, headers: { 'accept': req.headers.accept || '*/*' } }, r => {
    const ch = []; r.on('data', c => ch.push(c)); r.on('end', () => { let body = Buffer.concat(ch); const h = { ...r.headers }; delete h['content-length'];
      if (/text\/html/.test(h['content-type'] || '')) { const i = body.indexOf('<head>'); if (i >= 0) body = Buffer.concat([body.subarray(0, i + 6), INIEZ, body.subarray(i + 6)]); }
      res.writeHead(r.statusCode, h); res.end(body); }); }).on('error', () => { res.writeHead(502); res.end(); });
});
await new Promise(r => proxy.listen(0, '0.0.0.0', r)); const pp = proxy.address().port;
sh('simctl', 'boot', scelto.udid); sh('simctl', 'bootstatus', scelto.udid, '-b');
await new Promise(r => setTimeout(r, 5000)); foto('simulatore-acceso');
sh('simctl', 'openurl', scelto.udid, `http://localhost:${pp}/CARRIER-MANAGER-AV.html`);
const fine = Date.now() + 14 * 60 * 1000;
while (!finito && Date.now() < fine) await new Promise(r => setTimeout(r, 2000));
foto(finito ? 'ultima' : 'ultima-timeout');
R.completato = finito; R.eventiRicevuti = R.eventi.length;
fs.writeFileSync(`${OUT}/ios-risultati.json`, JSON.stringify(R, null, 1));
console.log(finito ? 'COMPLETATO' : 'TIMEOUT (il pilota non e\' arrivato in fondo)', R.eventi.length, 'eventi');
sh('simctl', 'shutdown', scelto.udid); proxy.close(); gioco.close(); process.exit(0);
