# Giri 3773 e 3774 · PO-4000 e PO-4001 — le scene di presentazione

Antonio, 29/12/2026: «migliora le scene di presentazione, grossolana questa» (foto da PC, festa col furgone, Stadio Salernum).
**Da non unire finche' Antonio non ha detto che l'aspetto gli va bene.**

## Cosa vede il giocatore
- La squadra non sta piu' sparsa nel cerchio di centrocampo: e' un gruppo su un tappeto, davanti a un fondale con stemma e nome del club. Applaude e guarda chi viene chiamato.
- I 13 temi della serata hanno un arredo rifatto; la festa col furgone si svolge al tramonto (prima di giorno), coi tifosi alle transenne.
- La camera sta vicina. Su PC la scritta e' in basso a sinistra come in TV e lascia libere le gambe dei giocatori.
- L'arrivo dell'eroe in un club nuovo usa lo stesso arredo.
- Telefono e tanti chiamati: la squadra si stringe su due file (`posti3773`).

## Dove
`src/16` (`posti3773`, `fondale3773`, `transenne3773`, `feste73` in `allestisci2559`, camera nel blocco P73, `unLato3773`, `fari3773`), `src/11` (`prato3773` in `buildFolla129`), `src/18` e `src/00` (scritta da TV).
Rosso: `window.__CPM_NO_G3773` = scena di prima.

## Prestazioni (banco, scheda grafica simulata; telefono vero NON misurato)
Millisecondi di disegno, Salernum, nuovo contro prima, riprese 0 / 1 / 2 / ultima:
- telefono 412x915: 77 / 91 / 78 / 85 contro 63 / 92 / 79 / 72 (fotogrammi al secondo in media 11,7 contro 12,6);
- PC 1620x930: 179 / 204 / 204 / 208 contro 193 / 191 / 209 / 217 (il «prima» del PC e' di un giro precedente dello stesso pomeriggio).
Apertura 7,4-9,5 s contro 7,8-8,8 s. I tre tagli:
1. l'interno di maglia, pantaloncini, gambe e capelli non si disegna piu' (`unLato3773`): 122 -> 96 ms provando tutti i materiali; le scarpe restano a due facce;
2. il faro e la luce tonda della stessa torre diventano un faro solo (`fari3773`), stessa luce sulla fila: -4/5 ms, 0,4% dei punti diverso oltre 6/255;
3. i tifosi alle transenne stanno in due gruppi loro: negli spicchi degli spalti li allargavano fino al centro del campo e nessuno spicchio usciva piu' dal quadro (Genova 200.629 -> 170.127 triangoli).

## Controlli cambiati, e perche'
- Nuovo `presentazione-3773` (gruppo, quadro, camera, costo), nella riga della MAPPA di `presentazione-2559`.
- `presentazione-2559`: le chiamate si contano senza i corpi della squadra (prima la posa di prova ne vedeva meta'); limite invariato.
- `serata-vicino-2449`: il rosso spegne anche il 3773.
- `spalle-146-scene` (lo usa `serata-261`): aspetta la fine dell'applauso, perche' misura la posa da fermi. Durante il gesto l'omero va a -0,021 e poi torna a +0,016/0,024; senza applauso i valori sono identici alla scena di prima.
- `arrivo-2560`: misura dello schermo anche da `CPM_W`/`CPM_H`.
- Strumento `presentazione-vera-3773`: apre la serata dalla carriera, foto e misure.

## Rosso che c'era gia'
`presentazione-2559` parte A, «spettatori [[985,4172,5168],[3323,...]]»: rosso identico con `__CPM_NO_G3773`; questo giro non tocca quella formula.

## Esiti
Costruzione finale (dopo la correzione del saluto). Verdi: presentazione-3773, -142, -200, -214, -1179, -1313, -1758, serata-261, -314, -492, -535, serata-vicino-2449, capelli-serata-2898,
gambe-serata-2833, musica-2562, pronta-3442, design-system, mappa-unica. `serata-vicino-2449`, -314, -492 e -1179 girati prima della correzione del saluto.

Difetto trovato dai controlli e corretto: chi veniva chiamato mentre stava applaudendo coi compagni risultava aver gia' fatto il suo saluto e restava fermo. Ora chiude l'applauso e poi fa il suo.

Rossi che ci sono uguali su main 347861a0 (rifatti su una copia di main):
- `spalle-146`: scena della premiazione, «alzata: spalle verso le orecchie».
- `arrivo-2447`: instabile, su main 1 rosso su 2 (visita a scuola, fine 0,197 contro 0,189).
- `arrivo-2560` parte A: gente in prestito (47).
- `viso-serata-2835`: il verde passa (mediana 6,1-7,9), e' il braccio rosso «droni» a non staccare abbastanza (13,2, atteso oltre 14); su main lo stesso 13,2.
- `presentazione-2559` parte A.
- `presentazione-225`: un viso a 12,2-12,7 dalla figurina (limite 12; su main 13,0) e palmi dell'applauso a 0,075 (limite 0,08; su main 0,075).

`pronta-3442`: un rosso con altri controlli in parallelo («tela ancora presente 2,5 s dopo la chiusura»), poi due verdi da solo.

Controlli adattati, senza toccare le soglie:
- `presentazione-142`: ognuno torna al SUO posto, che ora sta su due righe.
- `presentazione-225` (e misura-240/256): lo stesso, il ritorno in fila si misura dal suo posto.
- `presentazione-1758`: le chiamate di disegno degli arredi si contano con l'inquadratura vecchia (100 contro 92). Con quella nuova sono 158, perche' in quadro ci sono la squadra e piu' tribuna;
  fotogrammi al secondo 15 contro 14,3.
