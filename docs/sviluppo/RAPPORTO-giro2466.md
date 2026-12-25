# Giro 2466 · PO-2693 — Agente e Ufficio in sotto-schede

**Richiesta di Antonio (25/12 10:16 Roma):** «Migliora la sezione e le funzionalità agente e ufficio, sono un po' un'accozzaglia di roba.»
Poi (10:17): «Valuta se necessaria una nuova sezione». Scelta di Antonio sulla scheda (10:32): **«Sotto-schede dentro le due»**
(scartate: settima voce «Staff» nella barra, unione in «Affari»).

## Misura (prima, 7.999.708 + ramo c7a30q, 384x758, salvataggio del banco g0)
- Agente: 1.628 px di colonna. Il procuratore stava in tre riquadri (consiglio «ti dice» · scheda «Il tuo procuratore» · compito);
  stato del mercato e valore di mercato erano dentro la scheda del procuratore; contratto, cessione, prestito e finestra di mercato
  in fila senza raggruppamento.
- Ufficio: 2.246 px in una colonna sola: patrimonio · staff privato (con la griglia del piano del trainer) · accademia · dieci beni ·
  investimento, questi ultimi tre nello stesso riquadro «Acquisti e investimenti».

## Cosa cambia (src/18, blocco delle schede Agente/Ufficio)
- Segmented control del kit (`Tabs`, lo stesso di Stagione e Carriera) sotto la testata.
- **Agente:** Procuratore (consiglio, Chiedi al procuratore, scheda del procuratore, compito) · Contratto (contratto, prestito) ·
  Mercato (nuovo riquadro «Il tuo mercato» = valore + aperto/chiuso, finestra di mercato, richiesta di cessione, parere sull'offerta).
  «Offerta in attesa» e «Da fare ora» restano SOPRA le sotto-schede. Le sotto-schede ci sono solo da professionista con procuratore.
- **Ufficio:** Conto (patrimonio + «Investimento della stagione» in un riquadro suo) · Staff (staff privato) · Proprietà (accademia e beni).
- Dopo: colonna più lunga Agente 1.271 px (Procuratore), Ufficio 1.097 px (Staff); le altre 709-805 px.
- Foto: `giri/agente-ufficio-2466/agente-prima-dopo.jpg`, `ufficio-prima-dopo.jpg` (cartella del progetto).

## Cosa NON cambia
Nessuna regola, gestore, testo o data-cpm cambiato; nessuna funzione tolta; barra in basso a 6 voci; Primavera invariata;
salvataggio invariato (la sotto-scheda è stato effimero, si riparte dalla prima). Non toccati src/06, la corsa, `_pick660`.

## Banco
Sul banco (`?cpmtest=1`) le sotto-schede si accendono solo con `__CPM_G2466` (come `__CPM_G1253`): i guardiani vecchi leggono
la scheda intera. Rosso `__CPM_NO_G2466` = colonna unica di prima.

## Controlli
- `sotto-2466` (nuovo, riga MAPPA src/18|src/10): verde 12/12 (384x758 100% e 360x740 130%), rosso esce ROSSO.
- test:logic verde · design-system verde · mappa-unica verde · griglia-mobile uscita 0 · save-compat 15/15.
- ufficio-1258, proc-1387, agente-198, cuore-2278, invest-1383, acquisti-759 verdi · career-critical uscita 0.
- Non girati: gate completo e partita-vera (solo grafica, direttiva PO 22/09).

## Aperto
- «Da fare ora» e il consiglio del procuratore propongono ancora entrambi il compito della settimana (doppione voluto: il primo è il tasto rapido). Da rivedere se Antonio lo segnala.

---

# Giri 2467-2469 · PO-2694/2695/2696 — secondo passaggio: le funzioni

Incarico del coordinatore 25/12 10:38 sulla stessa richiesta di Antonio («… e le funzionalità»): in cima la cosa che conta, ogni tasto con
una conseguenza chiara, riquadri inutili fusi, un solo punto per il compito della settimana. Nessun equilibrio cambiato, nessuna funzione tolta.

- **2467 / PO-2694** compito della settimana in un punto solo («Da fare ora»): ogni tasto mostra l'effetto (prima solo nel `title`,
  invisibile sul telefono); «Cerca offerte» a mercato chiuso dice «solo a mercato aperto»; il compito suggerito dal procuratore porta
  «★ consigliato da <nome>» (stessa regola del consiglio: tema → compito). Il consiglio non ha più il tasto «Assegna», dice dove sceglierlo.
  Quando il compito è assegnato resta il riquadro di stato di sempre. Rosso `__CPM_NO_G2467`.
- **2468 / PO-2695** con le sotto-schede «Il tuo procuratore» (nome ripetuto, commissione, Licenzia) si fonde nel riquadro del consiglio:
  da quando, commissione, «Cambia procuratore», «Licenzia» con la frase su cosa si perde. Il gestore di Licenzia è lo stesso di prima.
  Rosso `__CPM_NO_G2468`.
- **2469 / PO-2696** Ufficio · Conto: riquadro «Ogni settimana» = entrano (stipendio + sponsor) · escono (procuratore, staff, accademia) ·
  restano. Stesse voci di `weeklyEconomyFields`; il premio gol dello scarpino non c'è (dipende dai gol). Solo lettura. Rosso `__CPM_NO_G2469`.
  ⚠️ Non ho confrontato «restano» con l'aumento vero del conto dopo una settimana giocata: la formula è copiata, non misurata sul conto.

Foto: `giri/agente-ufficio-2466/funzioni-2467-2469.jpg`.

Controlli: `funzioni-2467` (nuovo: verde 4/4 a 384x758 e 360x740 130%, rosso esce ROSSO) · `sotto-2466` aggiornato (proc2468 al posto di
proc1387 nella sotto-scheda Procuratore) verde e rosso · test:logic · design-system · mappa-unica · save-compat · griglia-mobile ·
career-critical · agente-198 · proc-1387 · ufficio-1258 · cuore-2278 · patrimonio-303 · acquisti-759: tutti verdi. Unito il ramo c7a30q
fino a 49ee08d6 (giro 2386): conflitto solo nella riga MAPPA, risolto tenendo i tre guardiani. Non girati gate e partita-vera.
