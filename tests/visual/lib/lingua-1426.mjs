/* [giro 1426, coordinatore 23/12 «errori di italiano nei testi composti»] Le regole del controllo d'italiano sui testi
   composti a pezzi: segnaposti rimasti (undefined, NaN, ${...}), «1 punti», «3 partita», articolo che non va col nome
   («la fisico», «il velocità», «il AT…», «del Italia»), articolo doppio («il la squadra»), nazione senza articolo dopo
   «contro»/«da», soggetto singolare con verbo plurale («la fascia restano»). Usate dal guardiano lingua-1426 e dalle sonde.
   Le regole cercano errori certi: nessuna regola su «lo/gli» generici (pronomi) ne' su preposizioni non articolate. */
const MASC = 'fisico|tiro|passaggio|dribbling|posizionamento|gol|portiere|difensore|centrocampista|attaccante|campionato|torneo|Mondiale|Europeo|dischetto|derby|titolo|trofeo|contratto|rinnovo|procuratore|presidente|capitano|ritiro|pallone|rigore|calcio|stadio|tifoso|compagno|premio|girone|turno|Portogallo|Brasile|Belgio|Messico|Marocco|Senegal|Giappone|Cile|Camerun|Ghana|Canada';
const FEMM = 'Polisportiva|Selezione|Rappresentativa|velocità|tecnica|mentalità|partita|squadra|coppa|Coppa|stagione|gara|Nazionale|semifinale|fascia|punizione|classifica|maglia|panchina|curva|tribuna|carriera|vittoria|sconfitta|qualificazione|società|città|famiglia|settimana|giornata|convocazione|offerta|Italia|Spagna|Francia|Germania|Croazia|Colombia|Svizzera|Danimarca|Serbia|Polonia|Svezia|Turchia|Nigeria';
const VOC = 'Inghilterra|Argentina|Olanda|Uruguay|Australia|Egitto|AT [A-Z]';
const NAZ = 'Italia|Spagna|Francia|Germania|Inghilterra|Portogallo|Brasile|Argentina|Olanda|Belgio|Uruguay|Croazia|Messico|Colombia|Svizzera|Danimarca|Marocco|Senegal|Giappone|Stati Uniti|Serbia|Polonia|Svezia|Turchia|Corea del Sud|Nigeria|Cile|Australia|Camerun|Egitto|Ghana|Canada';
const PL = 'partite|gare|settimane|giornate|stagioni|presenze|vittorie|sconfitte|pareggi|giorni|mesi|ammonizioni|espulsioni|parate|occasioni|trofei|titoli|squadre|volte|turni|punti|minuti|anni|sessioni|ore|offerte|tiri|cartellini|infortuni|doppiette|convocazioni|tifosi|reti';
const SG = 'partita|gara|settimana|giornata|stagione|presenza|vittoria|sconfitta|pareggio|giorno|mese|ammonizione|espulsione|parata|occasione|trofeo|titolo|squadra|volta|turno|punto|minuto|anno|sessione|offerta|convocazione';
export const REGOLE1426 = [
  ['segnaposto', /\bundefined\b|\bNaN\b|\[object |\$\{|\bInfinity\b|\(\s*\)|«\s*»/],
  ['null nel testo', /(^|[\s(«"'])null([\s).,»"']|$)/],
  ['1 + plurale', new RegExp('(^|[^\\d.,/+–-])1 (' + PL + ')\\b')],
  ['numero + singolare', new RegExp("(^|[^\\d.,/:'+–°-])([02-9]|[1-9]\\d+) (" + SG + ")\\b(?! (?:di|da|del|della|in|a)\\b)")],
  ['la/una + maschile', new RegExp('\\b(la|una|della|alla|dalla|nella|sulla|questa|quella|tua|sua|nostra) (' + MASC + ')\\b')],
  ['il/un + femminile', new RegExp('\\b(il|un|del|al|dal|nel|sul|questo|quel|tuo|suo|nostro) (' + FEMM + ')\\b')],
  ['il davanti a vocale', new RegExp('\\b(il|del|al|dal|nel|sul|contro il) (' + VOC + ')')],
  ['il davanti a «al» o «8°»', /\b(al|il|del|dal|nel) (8|11)°/],
  ['articolo doppio', /\b(il|lo|del|al|dal|nel|sul|col) (la|il|lo|l'|i|gli|le) /],
  ['la davanti a vocale', /\b(la|della|alla|dalla|nella|sulla|con la|contro la) (Italia|Inghilterra|Argentina|Olanda|Irlanda|Austria|Ucraina|Islanda|Albania|Algeria|Ungheria|Australia|Estonia)\b/],/* [giro 1783] «La prima maglia della Italia» */
  ['nazione senza articolo', new RegExp('\\b(contro|da|con|amichevole con|sconfitti da|eliminati da|battuti da) (' + NAZ + ')\\b')],
  ['singolare + verbo plurale', /\b(il|la|lo) [a-zà-ù]+ (restano|rimangono|vanno|tornano)\b/],
  ['a davanti a A', /(^|[\s«"'(])a A[a-zà-ù]/],/* [giro 2005] «va a Aurora» → «va ad Aurora» (la preposizione a davanti a parola che comincia per a) */
  ['parola ripetuta', /\b(?!(?:ancora|molto|sempre|piano|forza|bravo|dai|via|alè|olè|goal|gol)\b)([a-zà-ù]{4,}) \1\b/i],
];
export function errori1426(t) { const o = []; const s = String(t); for (const [k, re] of REGOLE1426) { const m = s.match(re); if (m) o.push([k, m[0]]); } return o; }
