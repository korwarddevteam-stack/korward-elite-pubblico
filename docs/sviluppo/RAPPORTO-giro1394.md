# Giro 1394 · PO-1621 — REVOCATO: il caso non esiste nel gioco

Il commit a7ef4c5 faceva giudicare al procuratore i «numeri» secondo il ruolo (difensore, centrocampista). La misura era
stata fatta forzando `position:"Difensore"` nel salvataggio della sonda; nel gioco l'eroe nasce sempre `"Attaccante"`
(src/17, creazione) e nessun punto del codice cambia ruolo. Il difetto quindi non si riproduce in una carriera vera:
correzione tolta (revert), per non lasciare codice che non serve. Guardiano voci-1394 tolto con il revert.
Da sapere: la sonda `misura-carriera-1353.mjs` non accetta più `POS` (era nello stesso commit).
