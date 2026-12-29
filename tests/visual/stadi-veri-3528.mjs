#!/usr/bin/env node
/* [giro 3528 · PO-3755 — Antonio 28/12 «È corretto lo stadio?», «Tutti i 31 grandi club, adesso»] GUARDIANO: LO STADIO DEI GRANDI CLUB SEGUE QUELLO VERO.
   Senza partita. (1) capienza dei 31 club uguale alla fonte scritta qui (tabella separata da quella del gioco) e copertura dichiarata; (2) impianti condivisi:
   Inter/Milan e Roma/Lazio ricevono la stessa scheda; (3) l'ampliamento del club si somma ancora, la Primavera resta piccola; (4) costruzione vera di tutti e
   31: tetti giusti tribuna per tribuna, angoli alti dove sono chiusi, arena con la corona che segue l'angolo, nessun errore.
   VERDE: tutto. ROSSO (CPM_ROSSO=1, __CPM_NO_G3528): deve uscire 1. Uso: npm run stadi-veri-3528 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const POSTI = { juve: 41507, inter: 75817, milan: 75817, napoli: 54732, roma: 70634, lazio: 70634, mcy: 61470, liv: 61276, ars: 60704, che: 40173, mun: 74244, tot: 62850, new: 52264, whu: 62500,
  rma: 83186, bar: 62652, atm: 70813, sev: 42714, val: 49430, bay: 75024, bvb: 81365, bsc: 74475, psg: 47929, marse: 67394, ben: 68100, por: 50033, spo: 50095, ajax: 55865, feye: 51117, gal: 52280, fenk: 50530, bes: 42590, sal: 37180 };
const TETTI = { bar: '', sev: 'ovest', val: 'ovest', sal: '' }, TUTTI = 'ovest est sud nord', APERTI = ['liv', 'che', 'sal'];
/* [tutti gli altri, Antonio 28/12 «riesci a fare tutti gli stadi?»] id · posti · tribune coperte · angoli (c chiusi, o aperti, v curvi): tabella separata da quella del gioco */
const ALTRI = `
ata 23439 tutte o
fio 43118 o v
tor 28177 tutte v
bol 38279 o v
udi 25132 tutte c
sas 21515 oe o
cag 16416 o o
sam 33205 tutte c
gen 33205 tutte c
ver 39211 tutte v
mon2 17102 o o
lec 30354 tutte v
par 22352 oe c
cre 15191 oes o
mod 21151 oes v
pal 36365 o v
cat 14650 o o
spe 12037 oes o
bar2 58270 tutte v
ven 12048 o o
pis 12508 o v
fro 16227 tutte o
ces 20194 o c
samp 16284 o o
cit 7623 o o
sdt 5539 oe o
cos 20987 oe v
bres 19550 o o
lec2 13602 o v
avl 43205 tutte o
bha 32176 tutte c
eve 52769 tutte c
lei 32262 tutte c
wol 31750 tutte o
cry 25194 tutte o
ful 28107 tutte o
bre 17250 tutte c
nfo 31212 tutte o
bou 12357 tutte o
lut 12056 tutte o
mid 34742 tutte c
cov 32609 tutte c
swn 21088 tutte c
shu 32050 tutte c
ips 30056 tutte o
lee 37633 tutte c
bur 21990 tutte o
nor 27359 tutte c
wba 26850 tutte c
bri 26462 tutte o
milw 20146 tutte o
bla 31367 tutte o
pre 23404 tutte o
car 33280 tutte c
wat 22200 tutte o
sto 30089 tutte c
qpr 18439 tutte c
vill 23008 tutte c
rsoc 39313 tutte v
bet 60721 o c
osa 23576 tutte c
cel 24870 oes o
ath 53331 tutte c
ray 14708 oe v
gir 14624 o v
mall 23142 tutte c
get 16500 o c
las 32392 o v
alm 15000 o v
esp 37776 tutte c
dep 32660 tutte c
real2 22308 tutte c
lev 26354 tutte c
tene 22824 oe c
vld 27618 o c
hue 9100 oe c
bur2 12194 tutte c
zgz 20071 nessuna o
mir 5759 oe o
alb 17524 o c
elx 31388 o c
mal 30044 oe c
snd 29371 tutte c
ovi 30500 tutte c
cad 20724 o c
alm2 31179 o c
cor2 20989 o c
fer 12042 tutte v
rbl 47800 tutte c
b04 30210 tutte c
fra 59500 tutte c
fre 34700 tutte c
wob 30000 tutte c
mgb 54057 tutte c
stu 60058 tutte c
aug 30660 tutte c
mai 33305 tutte c
hof 30150 tutte c
kol 49698 tutte o
wer 42100 tutte c
dsc 17650 tutte o
boc 26000 tutte c
ber 22012 tutte o
hbu 57000 tutte c
han 49000 tutte c
nub 49923 tutte v
kar 34302 tutte c
kil 15034 tutte o
kaa 49327 tutte c
duf 54600 tutte c
fur 16626 tutte o
s04 62271 tutte c
mag 30098 tutte c
pad 15000 tutte c
ros 29000 tutte c
brn 23325 tutte v
sar 16003 tutte o
dre 32249 tutte c
stp 29546 tutte o
osn 15741 oen c
arm 27332 tutte c
mon 16360 tutte v
lyon 59186 tutte c
nice 36178 tutte c
lille 50186 tutte c
ren 29778 tutte c
len 38223 tutte o
str 32000 tutte c
nan 35322 tutte v
mtp 32900 esn c
rei 21029 tutte c
tou 33150 tutte v
lor 18110 tutte o
bre2 15220 oen o
cle 11980 oe o
hac 25181 tutte c
metz 28786 tutte o
gre 20068 tutte c
nic2 10886 o o
val2 24926 tutte c
pau 4031 o o
cae 21500 tutte c
lav 18607 oe o
ann 15660 o v
tro 21877 tutte c
ami 12999 tutte c
dun 4933 tutte o
gui 18378 tutte o
rod 5955 oe o
aja2 12096 oe o
bas2 16048 oes v
soch 20005 tutte c
aux 17897 tutte o
que 12018 oe o
con2 6500 o o
bra 30286 oe o
vsc 30029 oe c
rioave 5300 o o
bav 28263 tutte c
estoril 5094 o o
gviz 12046 tutte c
fama 5186 o o
morei 6150 o o
vize 6000 o o
chav 8400 o o
aroca 5000 o o
casa 7000 o o
scar 12500 o v
aves 6230 o o
farense 7000 o o
psv 35119 tutte c
az 19478 tutte c
utr 23750 tutte c
twe 30205 tutte c
vita 25000 tutte c
gron 22550 tutte c
heer 26100 tutte c
wil 15220 tutte c
nec 12650 tutte v
her 12080 tutte c
gor 10000 tutte o
spa 11026 tutte o
exc 4500 tutte o
cam 15000 tutte c
volen 7384 tutte o
emm 8600 tutte o
club 29042 tutte c
krc 29042 tutte c
and 21500 tutte c
genk 24956 tutte c
gent 20000 tutte c
std 30023 tutte c
usj 9400 o o
ant 21000 tutte o
ohl 10000 tutte o
cha 14000 tutte o
mec 16700 tutte c
kor 9399 tutte o
stu2 14600 tutte o
wes 8035 tutte o
ser 8207 oe o
zul 12500 tutte o
bch 12500 oe o
eup 8363 tutte o
tra 41061 tutte c
bas 17067 tutte c
ada 30960 tutte c
siv 27817 tutte c
kas 13797 oes o
ank 20672 tutte c
ant2 29307 tutte v
kon 41135 tutte c
kay 31856 tutte c
hat 25000 tutte c
riz 14879 tutte c
ala 9789 tutte o
kag 77563 oe v
pen 4105 o o
sam2 34346 tutte c
`.trim().split('\n').map(l => l.trim().split(' ')), INIZ = { o: 'ovest', e: 'est', s: 'sud', n: 'nord' }, FOTO = process.env.CPM_FOTO;
for (const [id, posti, t, ang] of ALTRI) { POSTI[id] = +posti; if (t !== 'tutte') TETTI[id] = t === 'nessuna' ? '' : [...'oesn'].filter(k => t.includes(k)).map(k => INIZ[k]).join(' '); if (ang !== 'c') APERTI.push(id); }
const srv = await startServer(), b = await launchBrowser(), no = process.env.CPM_ROSSO === '1', guai = [], FILE = 4;
if (process.env.CPM_SOLO) for (const k of Object.keys(POSTI)) if (!process.env.CPM_SOLO.split(',').includes(k)) delete POSTI[k];
const parte = async mie => { const page = await b.newPage({ viewport: { width: 412, height: 915 } });
await installCdnRoutes(page); page.on('pageerror', e => guai.push(String(e.message).slice(0, 160))); await page.addInitScript(no => { if (no) window.__CPM_NO_G3528 = 1; }, no);
await page.goto(`http://127.0.0.1:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { timeout: 90000 });
await page.waitForFunction(() => { try { return typeof buildStadium === 'function' && !!window.THREE; } catch (e) { return false; } }, null, { timeout: 60000 });
const r = await page.evaluate(({ ids, foto }) => { let R3 = null; if (foto) { R3 = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R3.setSize(560, 380); R3.outputEncoding = THREE.sRGBEncoding; }
  const di = id => CLUBS.find(c => c.id === id), out = {};
  for (const id of ids) { const c = di(id); if (!c) { out[id] = null; continue; }
    const t = stadiumConfigFor(c, {}), a = stadiumConfigFor(c, { stadiumTier: 1 }), y = stadiumConfigFor({ ...c, isU18: true }, {}); let e = '', x = {}, ang = {}, corona = 0;
    window.__CPM_X1239 = null; window.__CPM_ANGOLI2112_ERR = null;
    try { const s = new THREE.Scene(); buildStadium(s, c.c, '#2244aa', { prestige: t.prestige, style: t.style, capacity: t.capacity, isDesktop: false, tpl: t }); x = window.__CPM_X1239 || {}; ang = window.__CPM_ANGOLI2112 || {}; e = window.__CPM_ANGOLI2112_ERR || '';
      s.traverse(o => { if (o.name === 'coronamento46') corona = o.count; }); } catch (q) { e = String(q.message).slice(0, 120); }
    let img = null; if (R3) { const s = new THREE.Scene(); s.background = new THREE.Color(0x9fc4e6); buildStadium(s, c.c, '#2244aa', { prestige: t.prestige, style: t.style, capacity: t.capacity, isDesktop: false, tpl: t }); s.add(new THREE.HemisphereLight(0xffffff, 0x778866, 1.0)); const d = new THREE.DirectionalLight(0xffffff, .7); d.position.set(-40, 90, 60); s.add(d); const k = new THREE.PerspectiveCamera(46, 560 / 380, 1, 900); k.position.set(-88, 88, 98); k.lookAt(0, 0, 0); R3.render(s, k); img = R3.domElement.toDataURL('image/jpeg', .85); }
    out[id] = { img, nome: c.n, posti: t.capacity, ampliato: a.capacity, primavera: y.capacity, kind: t.kind, scheda: JSON.stringify({ ...t, name: 0, atmo: 0, prestige: 0, modernity: 0, screens: 0, seatCol: 0, seatCol2: 0 }), tetti: x.tetti, anelli: x.anelli, alti: ang.alti | 0, corona, e }; }
  return out; }, { ids: mie, foto: !!FOTO });
await page.close(); return r; };
/* quattro pagine insieme: 252 stadi in una sola ci mettono sei minuti */
const tutti = Object.keys(POSTI), r = Object.assign({}, ...await Promise.all(Array.from({ length: FILE }, (_, i) => parte(tutti.filter((_, j) => j % FILE === i)))));
if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); for (const [id, x] of Object.entries(r)) if (x && x.img) { fs.writeFileSync(`${FOTO}/${id}.jpg`, Buffer.from(x.img.split(',')[1], 'base64')); delete x.img; } }
await b.close(); srv.close();
for (const [id, posti] of Object.entries(POSTI)) { const x = r[id]; if (!x) { guai.push(`${id}: club non trovato`); continue; }
  if (x.e) guai.push(`${id}: ${x.e}`);
  if (x.posti !== posti) guai.push(`${id}: ${x.posti} posti, veri ${posti}`);
  if (!(x.ampliato > x.posti * 1.15)) guai.push(`${id}: l'ampliamento non si vede (${x.ampliato})`);
  if (x.primavera > 3000) guai.push(`${id}: la Primavera ha ${x.primavera} posti`);
  if (x.tetti !== (TETTI[id] ?? TUTTI)) guai.push(`${id}: coperte «${x.tetti}», attese «${TETTI[id] ?? TUTTI}»`);
  if (!APERTI.includes(id) && x.alti !== 4) guai.push(`${id}: ${x.alti} angoli alti su 4`);
  if (x.kind === 'arena' && x.corona !== 16) guai.push(`${id}: la corona non segue l'angolo (${x.corona})`); }
/* [seguito, l'Arechi di Salerno] l'anello alto molto piu' grande di quello basso, e solo li' */
if (r.sal && !(r.sal.anelli >= 1.3)) guai.push(`sal: anello alto e basso quasi uguali (${r.sal.anelli})`);
if (r.roma && !(r.roma.anelli < 0.8)) guai.push(`roma: gli anelli sono cambiati (${r.roma.anelli})`);
for (const [a, c] of [['inter', 'milan'], ['roma', 'lazio'], ['sam', 'gen'], ['club', 'krc']]) if (process.env.CPM_SOLO) continue; else if (!r[a] || !r[c] || r[a].scheda !== r[c].scheda) guai.push(`${a} e ${c}: stesso impianto, schede diverse`);
console.log(`${Object.values(r).filter(Boolean).length} stadi costruiti, ${Object.values(r).filter(x => x && x.kind === 'arena').length} arene`);
if (guai.length) { console.log(`ROSSO (${guai.length}):\n - ` + guai.slice(0, 40).join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
