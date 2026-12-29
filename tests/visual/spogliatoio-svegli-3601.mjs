#!/usr/bin/env node
/* [giro 3601 · PO-3828, Antonio 29/12 «I giocatori nello spogliatoio sembrano afflitti che pregano»] CHI E' SEDUTO E' SVEGLIO, NON AFFLITTO.
   Orologio a passi, quattro versioni prima della partita (mister, capitano, cerchio, Nazionale) e la consegna della fascia. Sguardo e busto si leggono sulle ossa (gradi):
   · TESTE    mentre qualcuno parla, e poi mentre si applaude, ogni compagno guarda al massimo 22 gradi sotto l'orizzonte (mediana; prima 45-50);
   · BUSTI    pose diverse: fra il piu' dritto e il piu' proteso almeno 14 gradi (prima meno di 3);
   · MANI     prima della partita applaudono in tre o quattro su cinque, non tutti uguali;
   · CALZA    prima del discorso uno solo e' chino, e le mani sono sul calzettone (scarto entro 2 cm);
   · FLUIDO   lo sguardo non salta: mai piu' di 7 gradi in un trentesimo di secondo;
   · DOPO UNA SCONFITTA la regola non si applica: le teste restano basse.
   Rosso __CPM_NO_G3601 (girato qui dentro): devono cadere TESTE e BUSTI. */
import './braccia-scene-3199.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const io = { club: CLUB, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: COMP, mister: { name: 'Carlo Bruni', style: 'Difensivo' } };
const V = [['mister', { ...io, tipo: 'derby' }, 'pre=mister', 11, [4.8, 6.3], [8.3, 11]], ['capitano', { ...io, tipo: 'derby', cap854: 'Davide Conti' }, 'pre=capitano', 13.4, [5, 9.4], [11.6, 13]], ['cerchio', { ...io, tipo: 'finale' }, 'pre=cerchio', 6.2, [4.8, 6], null], ['nazionale', { ...io, club: { ...CLUB, id: 'nat_it', n: 'Italia', a: 'ITA' }, tipo: 'nazionale' }, 'pre=mister', 11, [4.8, 6.3], [8.3, 11]],
  ['fascia', { ...io, fascia: { f434: 1, frase: 'Questa fascia adesso è tua.', capNome: 'Luca Ferri', capRuolo: 'Capitano uscente', club: CLUB.n } }, null, 8, [1.5, 5.6], [6.6, 7.8]],
  ['sconfitta', { ...io, tipo: 'sconfitta', dopo: { io: 0, lo: 4, eroeCap: false, capNome: 'Paolo Greco', capNum: 5, capRuolo: 'Capitano', frase: 'Non cerco colpevoli.', parole: 'Domani si riparte.', voto: 6.5 } }, null, 2, null, null], ['ROSSO mister', { ...io, tipo: 'derby' }, 'pre=mister', 11, [4.8, 6.3], [8.3, 11], 1]];
const conta = `const G=window.__CPM_G854;if(!G||!(G.tScena>=0))return;const W=window.__K3601=window.__K3601||[];W.push({s:G.tScena,e:G.err3601||G.errore||null,v:G.vivi3601?JSON.parse(JSON.stringify(G.vivi3601)):null});`;
const med = a => a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : null, srv = await startServer(), b = await launchBrowser(), L = V.filter(v => !process.env.CPM_SOLO || v[0] === process.env.CPM_SOLO); let ko = 0;
const una = async () => { while (L.length) { const [nome, props, sc, sec, A, B, rosso] = L.shift(); let W = null; const flag = sc ? ['__CPM_SCENA_' + sc] : []; if (rosso) flag.push('__CPM_NO_G3601');
  const r = await apri(b, srv.address().port, 'spogliatoio', { sec: sec + 3, props, flag, conta, subito: true, eti: '-3601' + nome.replace(' ', ''), pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K3601).catch(() => null); return q(); }; } });
  W = W || []; const er = r.pe[0] || (W.find(x => x.e) || {}).e; if (nome === 'sconfitta') { const ok = W.length > 30 && !er && W.every(x => !x.v); if (!ok) ko = 1; console.log(`${nome} ${ok ? 'ok' : 'NO'}: ${W.length} fotogrammi, regola spenta${er ? ' · ' + er : ''}`); continue; }
  const F = W.filter(x => x.v), tra = ([a, z]) => F.filter(x => x.s >= a && x.s <= z), giu = I => I ? [0, 1, 2, 3, 4].map(k => med(tra(I).map(x => x.v[k] && x.v[k].giu).filter(x => x != null))) : [], g1 = giu(A), g2 = giu(B), bu = [0, 1, 2, 3, 4].map(k => med(tra(A).map(x => x.v[k] && x.v[k].busto).filter(x => x != null)));
  const T = [...g1, ...g2].every(x => x != null && x <= 22), D = bu.every(x => x != null) && Math.max(...bu) - Math.min(...bu) >= 14, ult = B ? tra(B).slice(-1)[0] : null, nb = ult ? [0, 1, 2, 3, 4].filter(k => ult.v[k].batte).length : null, M = nb == null || (nome === 'fascia' ? nb === 5 : nb >= 3 && nb <= 4);
  const pr = F.filter(x => x.s >= 1 && x.s < 3), lac = pr.map(x => x.v.calza).filter(Boolean), S = nome === 'fascia' || (lac.length > 20 && lac.every(l => l.length === 2 && Math.max(...l) <= 0.02));
  let salto = 0, chi = ''; for (let i = 1; i < F.length; i++) for (const k of [0, 1, 2, 3, 4, 'eroe']) { const p = F[i - 1].v[k], q = F[i].v[k]; if (p && q && p.s >= 1 && q.s > p.s && q.s - p.s < 0.06) { const d = Math.abs(q.giu - p.giu); if (d > salto) { salto = d; chi = k + ' a ' + q.s + ' s'; } } } const Fl = salto <= 7;
  const ok = !er && F.length > 60 && (rosso ? !T && !D : T && D && M && S && Fl); if (!ok) ko = 1;
  console.log(`${nome} ${ok ? 'ok' : 'NO'}: ${F.length} fotogrammi · sguardo in giu' ${g1.join('/')}${B ? ' poi ' + g2.join('/') : ''} gradi${T ? '' : ' ✗'} · busti ${bu.join('/')}${D ? '' : ' ✗'} · applaudono ${nb == null ? '-' : nb}${M ? '' : ' ✗'} · mani sul calzettone ${lac.length ? Math.max(...lac.flat()) : '-'} m${S ? '' : ' ✗'} · scatto massimo ${salto.toFixed(1)} (${chi})${Fl ? '' : ' ✗'}${er ? ' · ' + er : ''}`); } };
await Promise.all([una(), una()]); await b.close(); srv.close(); console.log(ko ? '✗ spogliatoio-svegli-3601' : '✓ spogliatoio-svegli-3601'); process.exit(ko);
