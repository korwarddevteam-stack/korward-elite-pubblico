# Giro 2244 · PO-2471 — La Primavera ha la sua settimana

Richiesta di Antonio, 25/12: «Prendi spunto dal test critico e correggiamo / evolviamo il gioco» (punto C del test: «La settimana è sottile»).

**Misura prima.** In Primavera la riga del mister mancava 38 settimane su 38 (`pickCoachWeekMsg` tornava vuoto fuori dal professionismo) e gli
episodi «Dal campo d'allenamento» non uscivano mai (`trainEvView` idem). Da professionista esistevano già entrambi.

**Cosa cambia (solo Primavera)**
- Il mister parla ogni settimana: 42 frasi in cinque fasce (stanco morto, stanco, in forma, in crisi, normale), quelle della fascia normale sono 14.
  Nessuna si ripete prima che siano uscite le altre della sua fascia.
- Dopo due buone gare (media ≥ 6,6), al massimo una volta ogni 5 settimane, esce in «Da decidere» un allenamento con la prima squadra: 8 momenti
  diversi, due scelte. Con i grandi: forma +3, morale +1, fatica +6. Con i compagni: intesa +2, fatica −2.
- Esce anche l'episodio del fisioterapista che c'era già da professionista (fatica oltre 78).
- Nessun attributo cresce per questi episodi (decisione del 15/12 sulla crescita della Primavera). Nessuna finestra nuova. Nella settimana di una
  convocazione vera in prima squadra l'episodio tace.

**Misure dopo.** Mister 38/38, 14 frasi, 0 ripetute di fila; 6 occasioni in una stagione con buone gare, tutte diverse. «Vai al prossimo momento»
in Primavera: stesse 3 fermate, stesse settimane e stessi motivi con e senza il giro (un salvataggio, fino alla settimana 18).

**Controlli girati.** `primavera-2244` verde e rosso (384 e 360 px con testo al 130 %) · `settimana-2243` · `settimana-1265` · `career-invariants` ·
`career-sim` · `save-compat` · `test:logic` · `mappa-unica` · `tripath`. **Non girati:** catena completa, sentinelle, `partita-vera`,
`career-critical`: al treno.

Rosso `__CPM_NO_G2244`. Nessun campo nuovo nel salvataggio (`trainEv` c'era già). Foto: `primavera-2244-384.jpg`.
