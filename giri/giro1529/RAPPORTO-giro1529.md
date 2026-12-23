# Giro 1529 · PO-1756 — «Inizia stagione» resta su «Riepilogo in corso…» per 10-15 s

Voce (coordinatore 23/12 15:26, dal thread schermate): a fine stagione il tasto «Inizia stagione» resta in attesa con
«📣 Riepilogo in corso…» per 10-15 secondi. Leggere la regola, misurare quanta parte è calcolo e quanta pausa voluta, accorciare
solo ciò che non tocca la regola e non cambia i risultati.

## La regola

In `docs/governo/DECISIONI.md` non c'è una riga sugli avvisi di fine stagione. La regola è scritta nel codice, `src/18-career-app.jsx`
righe 1247-1260 e 1277-1292, con le parole dei collaudi del PO:
- 7.147.0, collaudo PO «i toast di inizio stagione sono frenetici, durano troppo poco, illeggibili»: un avviso alla volta, in coda.
- 7.286.0, direttiva PO: «la cascata di fine stagione TRATTIENE il pulsante della stagione nuova» (`notifPending` passato a
  `SeasonEndScreen` come `notifBusy`, src/16 riga 7008).
- Durata di ogni avviso secondo quanti ne restano in coda: 3,6 s da solo, 2,8 s con uno dietro, 2,1 s con due o tre, 1,5 s con
  quattro o più; 0,26 s di pausa fra due avvisi; al massimo 8 in coda.
- La coda si ferma mentre è aperta una scena a tutto schermo, un Modal o l'intervista (giri 26, 247, 1307, 1308): gli avvisi
  maturati durante premi e galà escono tutti sul bilancio.

## Misura

Sonda nuova `tests/visual/attesa-riepilogo-1529.mjs`, salvataggio vero di fine stagione 3, telefono 412x915. Tempi dal tocco
su «Vai al bilancio»:

| caso | avvisi sul bilancio | tasto pronto | buchi di calcolo dopo il tocco |
|---|---|---|---|
| CPU x1 | 1 («Stagione salvata») | 4,9 s | nessuno sopra 150 ms |
| CPU x4 | 1 | 4,6 s | nessuno sopra 150 ms |
| CPU x1 + 5 avvisi accodati | 6 | 15,9 s | nessuno sopra 150 ms |

Il calcolo della chiusura stagione cade prima, al tocco su «Chiudi la stagione» (buchi di 0,4-0,7 s), e non tiene il tasto.
**L'attesa sul bilancio è tutta pausa voluta**: 3,6 s per un avviso, circa 2,5 s per ognuno dei successivi. I 10-15 s visti dal
thread schermate corrispondono a 4-6 avvisi (formula: 4 avvisi 11,6 s, 6 avvisi circa 15 s, 8 avvisi 18,7 s).

## Decisione

Non accorciato niente: l'unica parte non voluta sono ~0,7 s fra il tocco e il primo avviso, che sono il passaggio di schermata.
Accorciare le durate o liberare il tasto prima tocca la regola del PO.

Alternativa da proporre ad Antonio (decide lui):
1. Tasto «Inizia stagione» attivo subito; gli avvisi ancora in coda finiscono nel registro e non inseguono la stagione nuova.
2. Sul bilancio un solo riquadro con tutti gli avvisi della fine stagione insieme, leggibile per 3,6 s, poi tasto attivo
   (attesa fissa ~4 s qualunque sia il numero di avvisi).
3. Lasciare com'è (4-19 s a seconda di quanti avvisi).

## File

- `tests/visual/attesa-riepilogo-1529.mjs` (sonda, nessuno script npm).
- Nessun file di gioco toccato.
