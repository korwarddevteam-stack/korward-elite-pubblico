#!/usr/bin/env node
/* [giro 4030 · Antonio 31/12 «ma i mister sono tutti italiani??»] GUARDIANO: il mister di un club straniero ha un cognome della SUA nazione
   (non di COACH_NAMES), e' lo stesso a ogni chiamata (prepartita, formazioni, offerte), il mister in carica nel tuo club resta quello salvato,
   circa 1 mister su 5 e' straniero (anche in Italia), stabile per club+stagione. Rosso __CPM_NO_G4030: tutti i club tornano ai 16 cognomi. Uso: node mister-paese-4030.mjs (CPM_PARTE=verde|rosso) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import { apriCarriera166 } from './lib/partita-166.mjs';
const PARTE = process.env.CPM_PARTE || 'tutto';
const misura = () => { const C = window.__CPM_CAREER, s = C.snapshot(), IT = '\u{1F1EE}\u{1F1F9}';
  const club = CLUBS.filter(c => c && !c.isU18 && c.nat && !/-nt$/.test(String(c.id))), P0 = { ...s, coachHistory: [] };
  const own = (c, n) => c.nat === IT ? (COACH_NAMES.includes(n) || NAME_BY_NAT[IT].last.includes(n)) : ((nomiNazione713(c.nat) || {}).last || []).includes(n);
  let tot = 0, suoi = 0, instab = 0, itSuoi = 0, itTot = 0, stSuoi = 0, stTot = 0; const esempi = [];
  for (const c of club) for (const sn of [1, 2, 3, 4, 5, 6, 7, 8, 9]) { const a = coachDiClub23(c, sn, P0), b = coachDiClub23(c, sn, P0); if (!a || a.name !== b.name) instab++;
    const n = String(a.name).replace(/^Mister /, ''), o = own(c, n); tot++; if (o) suoi++; if (c.nat === IT) { itTot++; if (o) itSuoi++; } else { stTot++; if (o) stSuoi++; }
    if (sn === 4 && esempi.length < 8 && c.nat !== IT && club.indexOf(c) % 9 === 0) esempi.push(c.n + ' ' + c.nat + ': ' + a.name); }
  const stranieri = club.filter(c => c.nat !== IT), pro = stranieri[0], mio = { ...s, club: pro, season: 5, coach: { name: 'Mister Salvato', style: 'Bilanciato', trustMod: 0 }, coachHistory: [] };
  const mioOk = coachDiClub23(pro, 5, mio).name === 'Mister Salvato', nuovo = nuovoMister1014({ ...mio }, 12345).name;
  return { tot, quota: +(suoi / tot).toFixed(3), quotaIT: +(itSuoi / itTot).toFixed(3), quotaEst: +(stSuoi / stTot).toFixed(3), instab, mioOk, nuovo, esempi }; };
async function giro(rosso) { const A = await apriCarriera166({ init: { __CPM_G2794: 1, ...(rosso ? { __CPM_NO_G4030: 1 } : {}) }, nome: 'Marco Collaudini', reseed: 4030, vp: { width: 384, height: 758 }, mobile: true });
  try { const R = await A.page.evaluate(misura); const no = [];
    if (rosso) { if (!(R.quotaEst < 0.15)) no.push('col rosso i club stranieri hanno gia\' mister del loro Paese: ' + R.quotaEst); return { R, no }; }
    if (!(R.quotaEst >= 0.65 && R.quotaEst <= 0.95)) no.push('club esteri: quota mister del loro Paese ' + R.quotaEst + ' fuori da 65-95%');
    if (!(R.quotaIT >= 0.65 && R.quotaIT <= 0.95)) no.push('club italiani: quota mister italiani ' + R.quotaIT + ' fuori da 65-95% (ci devono essere anche stranieri)');
    if (R.instab) no.push('lo stesso club da due mister diversi: ' + R.instab); if (!R.mioOk) no.push('il mister in carica nel tuo club non resta');
    if (A.errs.length) no.push('errori di pagina ' + A.errs.join()); return { R, no }; } finally { await A.b.close(); A.srv.close(); } }
let v = true, r = true;
if (PARTE !== 'rosso') { const o = await giro(false); console.log('  verde', JSON.stringify(o.R), o.no.join(' | ')); v = !o.no.length; }
if (PARTE !== 'verde') { const o = await giro(true); console.log('  rosso quotaEst=' + o.R.quotaEst, o.no.join(' | ')); r = !o.no.length; }
console.log('VERDE: ' + (v ? 'PASSA' : 'NON PASSA')); console.log('ROSSO: ' + (r ? 'CADE come deve' : 'NON CADE')); process.exit(v && r ? 0 : 1);
