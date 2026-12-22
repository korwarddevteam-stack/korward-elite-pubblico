/* [giro 1363] Causa probabile di un rosso del treno, letta dal testo della sua coda. IPOTESI per smistare, mai un verdetto:
   «da guardare» = nessuna regola combacia, serve una persona (o un giro) che legga il log. L'ordine conta: vince la prima. */
const REGOLE = [
  [(t, x) => ['tetto', 'non_partito', 'parte_mancante'].includes(x.esito), 'tempo scaduto sul runner (parte interrotta o non partita)'],
  [t => /Dieci anni di te/i.test(t), 'finestra «Dieci anni di te» sul salvataggio di prova (giro 09885eac)'],
  [t => /TypeError|ReferenceError|SyntaxError|Cannot read prop|is not a function|ENOENT|FileNotFound|ModuleNotFound|locator\.\w+: Timeout|TimeoutError|ERR_|ffmpeg/i.test(t), 'sonda: errore dello strumento (eccezione, tasto non trovato, dipendenza)'],
  [t => /rosso NON SEPARA|il rosso .{0,30}non si vede|rosso NON VISTO|il difetto non si vede|non separa i due bracci|NON e' rosso|rosso bocciato|non vede il difetto/i.test(t), 'controllo: il braccio rosso non separa (da aggiornare o ritarare)'],
  [t => /non giudicato|NON GIUDICATO|servono \d|0 teste|0 figurine|0 misurat|nessun renderer|copertura mancante|non raggiunt|nessuna scena|nessun tocco/i.test(t), 'non giudicato: scena lenta o copertura mancante sul runner'],
];
export function causa1363(x) {
  const t = String(x.coda || '');
  for (const [f, c] of REGOLE) if (f(t, x)) return c;
  return 'da guardare: probabile difetto del gioco o controllo da leggere';
}
