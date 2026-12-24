/* [giro 1241 · PO-1468] le scene 3D fuori partita come si montano sul banco (componente, props, altezza del riquadro vero): usate da zfight-1241 e lampeggi-1241 */
const CLUB = { id: 'prova1241', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1241', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
export const SCENE = {
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }, 604],
  fisio: ['InfermeriaStage1018', { tipo: 'fisio', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }, 604],
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }, 915],
  zonamista: ['ZonaMista2048', { club: CLUB, avatarId: 3, jName: 'Giovanni Neri', eroe: 'Marco Ferrante', testate: [] }, 300],
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }, 915],
  gala: ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, seed: 7, act: 0 }, 915],
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' }, 915],
  pullman: ['Pullman1020', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }, 915],
  aereo: ['Aereo1348', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }, 915],
  sorteggio: ['Sorteggio1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea', a: 'SPL', c: '#059669' }, { ...OPP, id: 'o3', n: 'FK Dravo', a: 'FKD', c: '#7c3aed' }], comp: 'UCL', turno: 'Fase a gironi' }, 915],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }, 915],
  spot: ['ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }, 915],
  ospedale: ['ImpegnoStage863', { tipo: 'ospedale', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }, 915],
  scuola: ['ImpegnoStage863', { tipo: 'scuola', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }, 915],
  beneficenza: ['ImpegnoStage863', { tipo: 'beneficenza', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }, 915],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }, 915],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }, 421],
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }, 915],
  ritiro: ['RitiroStage481', { club: CLUB, avatarId: 3, idea: 'campo', modo: 'vivo', stagione: 1, heroNum: 9 }, 915],/* in gioco il ritiro 3D e' il campo vivo (giro 489): la seduta di tiri vuole __CPM_RITIRO481 */
  intro: ['IntroCinematic', { nome: 'Marco Ferrante', avatarId: 3, riascolto: true, onDone: null }, 915],/* il filmato d'avvio (src/19) */
  gala3: ['GalaStage3D', { beat: 3, heroWins: true, avatarId: 3, seed: 7, act: 0 }, 915],/* galà: il vincitore sul palco */
  festa: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'festa', mister: { name: 'Carlo Bruni', style: 'Offensivo' },
    compagni: [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num })),
    festa: { io: 2, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: true, marcNome: 'Marco Ferrante', marcNum: null, marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'x', avv: 'Real Montebruno', seme: 1 } }, 915],
};
