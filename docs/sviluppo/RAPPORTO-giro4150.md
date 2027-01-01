# Giro 4150 · PO-4377 — l'avvio in inglese più rapido

Richiesta (Antonio, 1/1): «da stanotte solo collaudo, stabilizzazione, ottimizzazione e correzione bug». Misure della versione finale contro la 857.

## Difetto misurato
Dalla 858 i telefoni non italiani partono in inglese. A ogni avvio il motore della lingua preparava 22.215 voci con le espressioni regolari e
ricavava da capo le parole solo italiane, prima di qualunque schermata. Processore rallentato 6 volte, tre giri alternati, mediana:

| | menu pronto | preparazione dell'inglese |
|---|---|---|
| 857 italiano | 1,37 s | nessuna |
| 858 italiano | 1,34 s | nessuna |
| 858 inglese | 2,68 s | 1,27 s |
| con il 4150, inglese | 1,88 s | 0,47 s |

## Correzione
- `tools/lingua/motore.js`: bordi delle frasi e parola chiave dei modelli guardati segno per segno.
- `tools/lingua-build.mjs`: le parole solo italiane (7.540) arrivano già pronte in `assets/lingua/en.js` (1.849 → 1.908 KB circa). Senza la riga il motore le ricava come prima.
- In italiano non cambia niente: il file non si carica.

Tabelle identiche e stesse traduzioni su 8.502 frasi (motore di prima contro motore nuovo).

## Guardiano
`npm run lingua-pronta-4150` (node, ~2 s, nessun cronometro): parole della build uguali a quelle ricavate, bordi e parole chiave uguali alle espressioni
regolari di prima. Rosso `CPM_ROSSO=1`. Nella riga della MAPPA di `tools/lingua`.
