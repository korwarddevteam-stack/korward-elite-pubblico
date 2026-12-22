#!/usr/bin/env node
/* [giro 1162 · PO-1388] GUARDIANO: IL LEGAME CON I COMPAGNI CRESCE VINCENDO (Antonio 21/12 «2 su 3. Boh.»: chimica 100/100, Capitano e Mentore
   fermi al 40%). Si gioca una stagione «sulla carta» con le funzioni VERE del gioco (legameVittoria1162Su, quella chiamata da onMatchEnd):
   20 vittorie e 8 sconfitte con la chimica a 80, partendo dai tre compagni a 40.
   VERDE: ognuno dei tre sale di 20 (40 -> 60); il traguardo 50 scatta una volta per compagno con il suo bonus (es. Mentore forma +4) e la sua
   riga di diario; le sconfitte e la chimica bassa (55) non muovono nulla; onMatchEnd chiama davvero la funzione (pagina tradotta).
   ROSSO (CPM_PROVA_ROSSO=1, __CPM_NO_G1162 = com'era): i tre restano a 40. Uso: node legame-1162.mjs */
import fs from 'node:fs';
import { apri } from './misura-309-sonda.mjs';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const CLUB = { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' };
const BASE = { name: 'Eroe Legame', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 2, age: 25, ovr: 78, tutorialDone: true, position: 'Attaccante',
  club: CLUB, popularity: 40, morale: 60, contract: { duration: 3, wage: 3000, expiresAtSeason: 7 } };
const { page, browser, srv, errors } = await apri(BASE);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G1162 = 1; });
const T = await page.evaluate(() => {
  if (typeof legameVittoria1162Su !== 'function') return { manca: true };
  const tm = [{ name: 'Léon Meunier', archetype: 'capitano', bond: 40, icon: '🤝' }, { name: 'Patrick Brunet', archetype: 'mentore', bond: 40, icon: '🧠' }, { name: 'Didier Leroy', archetype: 'conflittuale', bond: 40, icon: '😤' }];
  let p = { season: 4, week: 1, teamChemistry: 80, morale: 60, form: 70, fatigue: 10, coachTrust: 60, teammates: tm, diary: [] }; let bonusForma = 0;
  for (let i = 0; i < 28; i++) { const won = i % 7 < 5; const f0 = p.form; p = legameVittoria1162Su(p, won, { ...p, week: i + 1 }); if (p.form !== f0) bonusForma += p.form - f0; }
  const basso = legameVittoria1162Su({ ...p, teamChemistry: 55 }, true, { ...p, teamChemistry: 55 });
  return { legami: p.teammates.map(t => t.bond), traguardi: p.teammates.map(t => (t.bondMilestones || []).join('/')), diario: p.diary.length, bonusForma,
    bassoFermo: basso.teammates.every((t, i) => t.bond === p.teammates[i].bond) };
});
await browser.close(); srv.close();
T.cablato = /legameVittoria1162Su\(p,result\.won,/.test(fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8'));/* onMatchEnd chiama la funzione */
console.log(`[${ROSSO ? 'rosso' : 'verde'}] ${JSON.stringify(T)}`);
const err = [];
if (T.manca) err.push('funzione assente');
else if (ROSSO) { if (!T.legami.every(b => b === 40)) err.push('il rosso fa crescere il legame'); }
else {
  if (!T.legami.every(b => b === 60)) err.push('legami ' + T.legami.join('/') + ' (attesi 60)');
  if (!T.traguardi.every(x => x === '50')) err.push('traguardi ' + T.traguardi.join(','));
  if (T.diario !== 3) err.push('diario ' + T.diario + ' righe (attese 3)');
  if (T.bonusForma !== 10) err.push('bonus forma ' + T.bonusForma + ' (attesi 4 Mentore + 6 Rivale)');
  if (!T.bassoFermo) err.push('con la chimica a 55 il legame cresce');
  if (!T.cablato) err.push('onMatchEnd non chiama la funzione');
}
if (errors.length) err.push('errori: ' + errors.join(' | '));
console.log(err.length ? '❌ legame-1162 ROSSO — ' + err.join(' · ') : '✅ legame-1162 VERDE'); process.exit(err.length ? 1 : 0);
