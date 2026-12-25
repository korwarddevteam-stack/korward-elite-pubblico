#!/usr/bin/env node
/* [giro 1029 · PO-1219 «scene 3D molto credibili e di qualità alta, badando a prestazioni e memoria»] SONDA (non guardiano):
   CENSIMENTO DELLE SCENE 3D fuori dagli highlights. Ogni scena si monta da sola sul banco (?cpmtest=1, corpi accesi), vista
   telefono 412x915, in una pagina NUOVA (lezione 7.483: una pagina stanca non e' il gioco). Per ogni scena:
   - tre foto (2 s, 5 s, 9 s dopo il primo disegno) in out/censimento-1029/<scena>-<t>.jpg;
   - costo: oggetti della scena disegnata, geometrie e texture vive (renderer.info.memory), chiamate e triangoli per fotogramma,
     programmi, heap JS, fotogrammi disegnati in 3 s (sul banco software: solo confronto fra scene, mai un numero da telefono).
   Uso: node censimento-scene-1029.mjs [nome1,nome2] — senza argomenti tutte. Esito in out/censimento-1029/censimento.json. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/censimento-1029' + (process.env.CPM_SUF || '') + '/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const C2588 = ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel'].map((n, i) => ({ name: 'A. ' + n, num: i + 1 }));
const D2588 = (tipo) => ({ tipo, testata: tipo === 'natale' ? 'Sala del club · Brindisi di Natale' : 'Sala del club · Il grazie del presidente', chi: 'Presidente · Atletico Valdora', frase1: 'Quinti in classifica alla sosta: a settembre ci avrei messo la firma.', frase2: 'Godetevi le feste con le famiglie. Da gennaio si torna a correre.', brindisi: 'Alla squadra!', domanda: 'Tocca a te dire due parole.', scelte: tipo === 'natale' ? [{ k: 'compagni', t: 'Brinda ai compagni', dici: 'A chi mi passa il pallone!', eff: 'Intesa +2' }, { k: 'presidente', t: 'Ringrazia il presidente', dici: 'Grazie per averci creduto.', eff: 'Rapporto col presidente +3' }] : null });
const SCENE = {
  intervista: ['InterviewStage3D', { avatarId: 3, club: CLUB, ctx: 'win', seed: 7, jName: 'Laura Benni' }],
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
  gala: ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, seed: 7, act: 0 }],
  ritiro: ['RitiroStage481', { club: CLUB, avatarId: 3, idea: 'tiri', modo: 'vivo', stagione: 1, heroNum: 9 }],
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby', compagni: ['Marin','Bertelli','Costa','Ruggeri','Sala','Donadel','Pinto','Moretti','Villa','Greco'].map((n, i) => ({ name: 'A. ' + n, num: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11][i] })) }],
  spogliatoiopiccolo: ['Spogliatoio854', { club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, trofei: [{ season: 1, club: 'FC Lariano', league: 'Coppa', type: 'cup' }], avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby', compagni: ['Marin','Bertelli','Costa','Ruggeri','Sala','Donadel','Pinto','Moretti','Villa','Greco'].map((n, i) => ({ name: 'A. ' + n, num: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11][i] })) }],
  festapiccolo: ['Spogliatoio854', { club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, trofei: [{ season: 1, club: 'FC Lariano', league: 'Coppa', type: 'cup' }], avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'festa', festa: { io: 2, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: true, marcNome: 'Marco Ferrante', marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'Fradici!', avv: 'AC Lombarda', seme: 1 }, mister: { name: 'Carlo Bruni', style: 'Offensivo' }, compagni: ['Marin','Bertelli','Costa','Ruggeri','Sala','Donadel','Pinto','Moretti','Villa','Greco'].map((n, i) => ({ name: 'A. ' + n, num: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11][i] })) }],
  spogliatoiogrande: ['Spogliatoio854', { club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }, trofei: [{ season: 5, club: 'FC Capitale', league: 'UCL', type: 'euro' }, { season: 4, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Coppa', type: 'cup' }], avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby', compagni: ['Marin','Bertelli','Costa','Ruggeri','Sala','Donadel','Pinto','Moretti','Villa','Greco'].map((n, i) => ({ name: 'A. ' + n, num: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11][i] })) }],
  pullman: ['Pullman1020', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],
  pullmangiorno: ['Pullman1020', { club: OPP, opp: CLUB, stadio: 'Stadio Montebruno', tod: 'day' }],
  pullmansera: ['Pullman1020', { club: CLUB, opp: { ...OPP, id: 'int', n: 'Sporting Lirea' }, stadio: 'Arena Lombarda', tod: 'dusk' }],
  sorteggio: ['Sorteggio1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea', a: 'SPL', c: '#059669' }, { ...OPP, id: 'o3', n: 'FK Dravo', a: 'FKD', c: '#7c3aed' }], comp: 'UCL', turno: 'Fase a gironi' }],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }],
  impegno: ['ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  ospedale: ['ImpegnoStage863', { tipo: 'ospedale', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  scuola: ['ImpegnoStage863', { tipo: 'scuola', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  fisio: ['InfermeriaStage1018', { tipo: 'fisio', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }],
  primavera0: ['PresentationStage3D', { club: { id: 'lariano', n: 'FC Lariano Primavera', a: 'LAR', c: '#1d4ed8', c2: '#ffffff', p: 42, lg: 'Primavera A', isU18: true, nat: '🇮🇹' }, youth: true, beat: 0, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  primavera1: ['PresentationStage3D', { club: { id: 'lariano', n: 'FC Lariano Primavera', a: 'LAR', c: '#1d4ed8', c2: '#ffffff', p: 42, lg: 'Primavera A', isU18: true, nat: '🇮🇹' }, youth: true, beat: 1, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  primavera2: ['PresentationStage3D', { club: { id: 'lariano', n: 'FC Lariano Primavera', a: 'LAR', c: '#1d4ed8', c2: '#ffffff', p: 42, lg: 'Primavera A', isU18: true, nat: '🇮🇹' }, youth: true, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  primavera5: ['PresentationStage3D', { club: { id: 'lariano', n: 'FC Lariano Primavera', a: 'LAR', c: '#1d4ed8', c2: '#ffffff', p: 42, lg: 'Primavera A', isU18: true, nat: '🇮🇹' }, youth: true, beat: 5, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  presentazione0: ['PresentationStage3D', { club: CLUB, beat: 0, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  presentazione1: ['PresentationStage3D', { club: CLUB, beat: 1, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  presentazione5: ['PresentationStage3D', { club: CLUB, beat: 5, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  galalargo: ['GalaStage3D', { beat: 0, heroWins: false, avatarId: 3, seed: 7, act: 0 }],
  galavince: ['GalaStage3D', { beat: 3, heroWins: true, avatarId: 3, seed: 7, act: 0 }],
  sala: ['SalaStampa1187', { avatarId: 3, club: CLUB, ctx: 'win', jName: 'Laura Benni', opp: OPP, eroe: 'Marco Ferrante', testate: [] }],/* [giro 1750] */
  /* [giro 2413] la sala del club piccolo e del club grande, coi trofei vinti */
  salapiccola: ['SalaStampa1187', { avatarId: 3, club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, ctx: 'win', jName: 'Laura Benni', opp: OPP, eroe: 'Marco Ferrante', testate: [], trofei: [{ season: 2, club: 'FC Lariano', league: 'Coppa', type: 'cup' }] }],
  salagrande: ['SalaStampa1187', { avatarId: 3, club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }, ctx: 'win', jName: 'Laura Benni', opp: OPP, eroe: 'Marco Ferrante', testate: [], trofei: [{ season: 5, club: 'FC Capitale', league: 'UCL', type: 'euro' }, { season: 4, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Coppa', type: 'cup' }, { season: 3, club: 'Altro', league: 'Lega A' }] }],
  zonamista: ['ZonaMista2048', { avatarId: 3, club: CLUB, jName: 'Paolo Benni', eroe: 'Marco Ferrante', testate: [], trofei: [{ season: 2, club: 'Atletico Valdora', league: 'Coppa', type: 'cup' }] }],
  zonapiccola: ['ZonaMista2048', { avatarId: 3, club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, jName: 'Paolo Benni', eroe: 'Marco Ferrante', testate: [] }],
  zonagrande: ['ZonaMista2048', { avatarId: 3, club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }, jName: 'Paolo Benni', eroe: 'Marco Ferrante', testate: [], trofei: [{ season: 5, club: 'FC Capitale', league: 'UCL', type: 'euro' }, { season: 4, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Lega A' }, { season: 5, club: 'FC Capitale', league: 'Coppa', type: 'cup' }] }],
  sconfitta: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'sconfitta' }],
  /* [giro 2588] il presidente parla alla squadra: Natale nelle tre sale (0 piccola, 1 media, 2 grande) e il grazie di fine stagione */
  natale0: ['DiscorsoStage2588', { club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, dati: D2588('natale'), avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: C2588, trofei: [{ season: 2, club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }.n, league: 'Coppa', type: 'cup' }] }],
  grazie0: ['DiscorsoStage2588', { club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }, dati: D2588('grazie'), avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: C2588, trofei: [{ season: 2, club: { ...CLUB, id: 'pic2413', n: 'FC Lariano', a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: 44 }.n, league: 'Coppa', type: 'cup' }] }],
  natale1: ['DiscorsoStage2588', { club: CLUB, dati: D2588('natale'), avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: C2588, trofei: [{ season: 2, club: CLUB.n, league: 'Coppa', type: 'cup' }] }],
  grazie1: ['DiscorsoStage2588', { club: CLUB, dati: D2588('grazie'), avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: C2588, trofei: [{ season: 2, club: CLUB.n, league: 'Coppa', type: 'cup' }] }],
  natale2: ['DiscorsoStage2588', { club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }, dati: D2588('natale'), avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: C2588, trofei: [{ season: 2, club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }.n, league: 'Coppa', type: 'cup' }] }],
  grazie2: ['DiscorsoStage2588', { club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }, dati: D2588('grazie'), avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: C2588, trofei: [{ season: 2, club: { ...CLUB, id: 'gra2413', n: 'FC Capitale', a: 'CAP', c: '#b91c1c', c2: '#f59e0b', p: 90 }.n, league: 'Coppa', type: 'cup' }] }],
  aereo: ['Aereo1348', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],/* [giro scene fuori partita] */
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }],
  nascita0: ['NascitaStage2572', { player: { name: 'Marco Ferrante', season: 7, week: 3, avatarId: 3, club: CLUB, life: { stage: 'genitore', name: 'Giulia', since: { s: 7, w: 3 } } } }],
  nascita1: ['NascitaStage2572', { player: { name: 'Omar Kone', season: 7, week: 3, avatarId: 5, club: CLUB, life: { stage: 'genitore', name: 'Lucía', since: { s: 7, w: 3 } } } }],
  nozze0: ['NozzeStage2571', { player: { name: 'Marco Ferrante', season: 6, week: 1, avatarId: 3, club: CLUB, teammates: [{ name: 'Luca Bassani' }, { name: 'Tiago Moreira' }, { name: 'Jonas Keller' }], life: { stage: 'sposato', name: 'Giulia', since: { s: 6, w: 1 } } } }],
  nozze1: ['NozzeStage2571', { player: { name: 'Marco Ferrante', season: 6, week: 1, avatarId: 3, club: CLUB, teammates: [{ name: 'Luca Bassani' }, { name: 'Tiago Moreira' }, { name: 'Jonas Keller' }], life: { stage: 'sposato', name: 'Elena', since: { s: 6, w: 1 } } } }],
  nozze2: ['NozzeStage2571', { player: { name: 'Marco Ferrante', season: 6, week: 1, avatarId: 3, club: CLUB, teammates: [{ name: 'Luca Bassani' }, { name: 'Tiago Moreira' }, { name: 'Jonas Keller' }], beni24: ['casamare'], life: { stage: 'sposato', name: 'Giulia', since: { s: 6, w: 1 } } } }],
  nozze3: ['NozzeStage2571', { player: { name: 'Marco Ferrante', season: 6, week: 1, avatarId: 5, club: CLUB, famiglia: { padre: { nome: 'Sergio Ferrante' } }, teammates: [{ name: 'Luca Bassani' }, { name: 'Tiago Moreira' }, { name: 'Jonas Keller' }], life: { stage: 'sposato', name: 'Chiara', since: { s: 6, w: 1 } } } }],
  pallone0: ['AcquistoStage2573', { k: 'casa', player: { name: 'Marco Ferrante', season: 7, week: 4, avatarId: 3, club: CLUB, beni24: ['casa'], life: { stage: 'genitore', name: 'Giulia', since: { s: 3, w: 1 } } } }],
  pallone1: ['AcquistoStage2573', { k: 'casa2', player: { name: 'Marco Ferrante', season: 7, week: 4, avatarId: 3, club: CLUB, beni24: ['casa2'], life: { stage: 'genitore', name: 'Giulia', since: { s: 3, w: 1 } } } }],
  casa1: ['AcquistoStage2573', { k: 'casa', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB } }],
  casa2: ['AcquistoStage2573', { k: 'casa2', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB, life: { stage: 'sposato', name: 'Giulia', since: { s: 4, w: 1 } } } }],
  casa3: ['AcquistoStage2573', { k: 'casa3', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB, life: { stage: 'sposato', name: 'Giulia', since: { s: 4, w: 1 } } } }],
  auto1: ['AcquistoStage2573', { k: 'auto', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB } }],
  auto2: ['AcquistoStage2573', { k: 'auto2', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB } }],
  auto3: ['AcquistoStage2573', { k: 'auto3', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB, life: { stage: 'sposato', name: 'Giulia', since: { s: 4, w: 1 } } } }],
  barca1: ['AcquistoStage2573', { k: 'barca', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB } }],
  barca2: ['AcquistoStage2573', { k: 'barca2', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB, life: { stage: 'sposato', name: 'Giulia', since: { s: 4, w: 1 } } } }],
  barca3: ['AcquistoStage2573', { k: 'barca3', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB, life: { stage: 'sposato', name: 'Giulia', since: { s: 4, w: 1 } } } }],
  rist: ['AcquistoStage2573', { k: 'ristorante', player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club: CLUB, life: { stage: 'sposato', name: 'Giulia', since: { s: 4, w: 1 } } } }],
  mare0: ['CasaMareStage2570', { player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, jerseyNum: 9, club: CLUB, } }],
  mare1: ['CasaMareStage2570', { player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, jerseyNum: 9, club: CLUB, life: { stage: 'coppia', name: 'Giulia', since: { s: 4, w: 3 } } } }],
  mare2: ['CasaMareStage2570', { player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, jerseyNum: 9, club: CLUB, life: { stage: 'genitore', name: 'Giulia', since: { s: 6, w: 1 } } } }],
  mare3: ['CasaMareStage2570', { player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, jerseyNum: 9, club: CLUB, life: { stage: 'genitore', name: 'Giulia', since: { s: 1, w: 1 } } } }],
};
/* [giro 2508 · PO-2735] la citta' vera del club: `<scena>@<id del club>`, es. parata@sal, pullman@sal, pullmangiorno@sal, autografi@sal. Nel pullman il club
   e' quello di casa (in trasferta si vede la citta' di chi ospita); i dati del club sono quelli veri del gioco (CLUBS). */
const CITTA2508 = { parata: 'club', primavera0: 'club', primavera1: 'club', primavera2: 'club', primavera5: 'club', pullman: 'opp', pullmangiorno: 'opp', pullmansera: 'opp', autografi: 'club', impegno: 'club', scuola: 'club', presentazione0: 'club', presentazione1: 'club', presentazione5: 'club', ritiro: 'club', aereo: 'opp', ufficio: 'club', firma: 'club' };
const scelte = process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENE);
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ris = fs.existsSync(new URL('censimento.json', OUT)) ? JSON.parse(fs.readFileSync(new URL('censimento.json', OUT))) : {};
for (const nome of scelte) {
  const [base, idClub] = nome.split('@'), [comp, props0] = SCENE[base]; const props = { ...props0 };
  const ctx = await b.newContext({ viewport: { width: +(process.env.CPM_VP || '412x915').split('x')[0], height: +(process.env.CPM_VP || '412x915').split('x')[1] }/* [giro 1750] CPM_VP=384x758 = telefono di Antonio */, deviceScaleFactor: +(process.env.CPM_DSF || 1) }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (process.env.CPM_FLAGS) await page.addInitScript(f => Object.assign(window, f), JSON.parse(process.env.CPM_FLAGS));/* [giro 1029] bandiere del banco (bracci rossi) e foto a DSF 2 */
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  if (idClub) { const vero = await page.evaluate(id => { const k = CLUBS.find(q => q.id === id); return k && { id: k.id, n: k.n, a: k.a, c: k.c, c2: k.c2, p: k.p, lg: k.lg, nat: k.nat, std: (typeof CLUB_STADIUMS !== 'undefined' && CLUB_STADIUMS[k.id]) || null }; }, idClub);
    if (!vero) throw new Error('club ' + idClub + ' non trovato'); if (props0.player) props.player = { ...props0.player, club: vero }; else props[CITTA2508[base] || 'club'] = vero;/* [giro 2602] le scene della vita hanno il club dentro player */ if (props.stadio) props.stadio = (typeof vero.std === 'string' && vero.std) || 'Stadio ' + vero.n; }
  const heap0 = await page.evaluate(() => performance.memory ? performance.memory.usedJSHeapSize : 0);
  const mont = await page.evaluate(([comp, props, alto]) => {
    try {
      const C = window[comp] || (typeof eval(comp) === 'function' ? eval(comp) : null); if (!C) return 'manca ' + comp;
      const W = window.__R1029 = { r: [], n: 0, sc: null };
      const Orig = THREE.WebGLRenderer;
      const Nuovo = function (o) { const rr = new Orig(o); W.r.push(rr); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene && s.userData.sagome1895) return Or(s, c); /* [giro 1895] la tela delle sagome non e' un fotogramma */ W.n++; if (s && s.isScene) { W.sc = s; W.ul = rr; } return Or(s, c); }; return rr; };
      Nuovo.prototype = Orig.prototype; try { THREE.WebGLRenderer = Nuovo; } catch (e) { return 'THREE bloccato'; } if (THREE.WebGLRenderer !== Nuovo) return 'THREE non scrivibile';
      document.getElementById('root').style.display = 'none';
      const el = document.createElement('div'); el.id = 'banco1029'; el.style.cssText = 'position:fixed;inset:0;background:#000;overflow:hidden' + (alto ? ';bottom:auto;height:' + alto + 'px' : '');/* CPM_ALTO: altezza del riquadro vero della scena (es. bordocampo 46%) */
      document.body.appendChild(el); const r = ReactDOM.createRoot(el); r.render(React.createElement(C, props)); return true;
    } catch (e) { return String(e && e.message || e); }
  }, [comp, props, +(process.env.CPM_ALTO || 0)]);
  const R = { comp, mont, foto: [] };
  if (mont === true) {
    await page.waitForFunction(() => window.__R1029 && window.__R1029.n > 3, null, { timeout: 90000 }).catch(() => {});
    const t0 = Date.now();
    for (const t of (process.env.CPM_FOTO || '2,5,9').split(',').map(Number)) { /* CPM_FOTO: secondi delle foto */
      const att = t * 1000 - (Date.now() - t0); if (att > 0) await sleep(att);
      const f = new URL(`${nome}-${t}s.jpg`, OUT).pathname; await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); R.foto.push(f.split('/').pop());
    }
    R.velo = await page.evaluate(() => window.__CPM_VELO1029 || null);
    if (process.env.CPM_TEST) R.test = await page.evaluate(n => { try { return JSON.parse(JSON.stringify(n.split('.').reduce((o, k) => o && o[k], window) ?? null)); } catch (e) { return String(e); } }, process.env.CPM_TEST);/* [giro 2607] CPM_TEST=__CPM_INF1018.fis2607: un testimone della scena nell'esito */
    R.costo = await page.evaluate(async () => {
      const W = window.__R1029, rr = W.ul || W.r[0]; if (!rr) return null;
      const n0 = W.n; await new Promise(r => setTimeout(r, 3000)); const fps = (W.n - n0) / 3;
      let ogg = 0, mesh = 0, skin = 0, luci = 0, ombre = 0; const mats = new Set(), texs = new Set();
      if (W.sc) W.sc.traverse(o => { ogg++; if (o.isMesh) { mesh++; if (o.castShadow) ombre++; [].concat(o.material || []).forEach(m => { mats.add(m); for (const k in m) if (m[k] && m[k].isTexture) texs.add(m[k]); }); } if (o.isSkinnedMesh) skin++; if (o.isLight) luci++; });
      let px = 0; texs.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; });
      const c = rr.domElement;
      return { renderer: W.r.length, ogg, mesh, skin, luci, ombreMesh: ombre, shadowMap: !!rr.shadowMap.enabled, materiali: mats.size, textureInScena: texs.size, mpxTexture: +(px / 1e6).toFixed(2), geometrie: rr.info.memory.geometries, texture: rr.info.memory.textures, programmi: (rr.info.programs || []).length, chiamate: rr.info.render.calls, triangoli: rr.info.render.triangles, fpsBanco: +fps.toFixed(1), tela: [c.width, c.height], pr: +rr.getPixelRatio().toFixed(2), heapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(0) : null };
    });
    R.costo && (R.costo.heapScenaMB = +((R.costo.heapMB * 1048576 - heap0) / 1048576).toFixed(0));
  }
  R.pageerror = pe; ris[nome] = R; console.log(nome, JSON.stringify(R.costo || R.mont), R.test ? JSON.stringify(R.test) : '', pe.length ? 'ERR ' + pe[0] : '');
  fs.writeFileSync(new URL('censimento.json', OUT), JSON.stringify(ris, null, 1));
  await ctx.close();
}
await b.close(); srv.close();
