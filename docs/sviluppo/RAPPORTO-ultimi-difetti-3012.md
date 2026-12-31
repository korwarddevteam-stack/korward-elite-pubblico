# Rapporto · ultimi difetti del backlog (30/12, base 7.999.827, main 31b96772)

Ramo `claude/project-thread-9tm6h9`. Numeri di giro e PO da assegnare dal treno. Solo stabilizzazione.

## PO-1113 · lettura fra i fotogrammi nei guardiani che giudicano pose (gavettone-887) → chiudibile
`node gavettone-887.mjs` sulla 827, corpi accesi: braccio verde (tu e compagno) tutti i controlli veri (PRESA, ALZA, ROVESCIA, TESTA,
SCHIENA, REAZIONE, POSA, TERRA; `ang` 3,55, `brivido` 0,076); braccio rosso `__CPM_NO_G887` rosso su PRESA/ALZA/REAZIONE/POSA;
acqua sulla testa verde 100 %, rosso 41 %. Esito PASS. Una corsa sola (come il giro 994): stabilita' non provata da una corsa.

## PO-1114 · 5 sonde col falso blocco a W39 (`__CPM_SIM_NAT`) → chiudibile
Sulla 827, nessun «blocco» in nessuna delle cinque:
- `career-sim-test`: 2 stagioni, due passaggi, 0 errori pagina, «CARRIERA OK».
- `misura-669`: 4 stagioni, buchi europei 0, errori pagina 0.
- `sonde-281/patrimonio-281`: completa, uscita 0.
- `tests/codex/career-matrix` (era la non giudicata): semi 30-35 × 3 stagioni, tetto 25 min: 6 carriere, 18 stagioni, **0 comandi
  falliti**, 448 s. Anomalie 7: 6 `harness-intervention` (la sonda torna alla Home dalla presentazione del club, media) e 1
  `save-restore` alta → difetto vero, sotto.
- `acquisti-281-2stagioni`: stessa riga del contatore di patrimonio-281, non rigirata a parte.

## Difetto vero trovato: compagni dello spogliatoio al rientro dal prestito
**Misura.** career-matrix seme 32, S4 W1: dopo salva e ricarica i tre compagni cambiano nome (3 su 3). In quella carriera a S4 W1
c'e' il rientro dal prestito (wob→aug o gron→aug). Seconda corsa dello stesso seme con un'altra strada di mercato (nessun rientro): uguali.
**Causa.** Al passaggio di stagione (src/18) i compagni si rigeneravano col club di PRESTITO (`p.club`), mentre il club della stagione
nuova e' `nextClub84`; al caricamento `syncTeammateNames` li riallinea alla rosa del club madre.
**Cosa cambia.** Se il club cambia nel passaggio (`_cambioClub3816`), i tre si pescano dal club nuovo, senza legame ne' saluti del club
lasciato. Rosso `__CPM_NO_GTMRIE`. **Cosa non cambia:** passaggio di stagione nello stesso club, trasferimenti a meta' stagione.
**Guardiano** `npm run compagni-rientro-3012` (salvataggio vero fixtures/save-1532-fine-prestito.json): verde club madre, nomi uguali
prima e dopo il ricaricamento (Ursino, Ferretti, D'Angelo); rosso: in memoria nomi del prestito (Colak, Arslan, Gunes), dopo ricarica
quelli del club madre. Riga nella MAPPA src/18 (`mappa-unica` verde).
**Catena carriera:** test:logic verde, save-compat 15/15, career-critical verde (estate-2692 verde e rosso come attesi).
Non girati: gate completo e partita-vera (la modifica non tocca la partita).

## PO-1227 · costi per fotogramma → chiudibile
`CPM_SEC=60 node misura-1035.mjs` (partita vera, 412×915 DPR 2, corpi accesi): `isTexture` 27 chiamate / 13 ms in 60 s (era 6,3 s su
120 s prima del 1035); difesa delle teste 0 letture sincrone (91 asincrone); `setSize` 7 chiamate / 29 ms, solo su cambi veri
(773↔774↔813 px fra gioco e highlight). L'unica lettura sincrona rimasta e' il fotogramma di prova dei programmi (`_prova16`,
1 chiamata, 2,1 s sul banco software) che sta di proposito nell'attesa d'ingresso in campo, non nel gioco.

## PO-1228 · teste 3D → chiudibile per la partita
Profilo CPU di 120 s di partita vera (`profilo-partita-fluidita`, corpi accesi): nessuna funzione della cottura (`_cuoci470g`,
`getImageData`, `_capelli474g`...) fra le prime 30, ognuna sotto 90 ms; 27 teste cotte pronte. Nel 1034 la cottura era il 28-41 % del
tempo attivo. Limite: il banco gira la grafica in software (83 % «program»), quindi il numero assoluto di fluidita' non vale per il
telefono; la prima cottura di un'installazione nuova non e' misurata qui.

## PO-1229 · parata e autografi → il residuo c'e', resta per dopo la produzione
`censimento-scene-1029` sulla 827 (stessa sonda del 1034):
| scena | 1034 (16/12) | 827 (30/12) |
|---|---|---|
| parata | 318.166 triangoli · 560 corpi animati · 437 texture · 28,1 Mpx · 233 chiamate | 251.606 · 702 · 136 · 25,8 · 278 |
| autografi | 111.803 · 63 · 130 · 22,6 Mpx · 104 | 157.844 · 63 · 88 · 13,5 · 109 |
| presentazione | 155.598 · 28 · 44 · 13,6 | 87.274 · 28 · 47 · 7,6 |
La parata resta la scena piu' pesante (corpi animati e chiamate in aumento); gli autografi hanno meno trame ma piu' triangoli.
Non posso confermare se pesa sul telefono: serve la misura sul dispositivo. Non toccata.
