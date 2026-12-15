# Rapporto giro 1008 · PO-1091 «Il rapporto col presidente pesa»

Scelta di Antonio sulla scheda (15/12 20:02 UTC): **«Rinnovi + cessioni + promesse»**. Ramo `claude/project-thread-e5xti9`, base 7.999.356. GAME_VERSION non toccata.

## Cosa c'era prima (misurato)
Il giro 870 aveva aggiunto `player.pres870 = {cid, v}` (−100..100, vale per il club `cid`), ma **nessuna parte del gioco lo leggeva**:
lo scrivevano solo i due tasti della notte del mercato (muro −15, cessione accettata +8). Misurato col braccio rosso del guardiano:
offerta di rinnovo identica con rapporto +100, 0 e −100; richiesta di cessione 45% in tutti e tre i casi; notte del mercato 50 su 100;
promesse del presidente estraibili anche con rapporto −50; nessuna riga nella scheda Club.

## Cosa cambia (effetti moderati, ognuno con la sua riga che spiega il perché)
Funzioni pure in `src/03` (blocco «giro 1008», accanto alle promesse 873/875), cablate in `src/18`.
- **Rinnovi**: l'offerta di partenza del club si sposta di ±8% al massimo (8% × rapporto/100). Nel riquadro della trattativa la riga
  «🏛️ Il presidente ti stima (rapporto +N): offerta di partenza +X%» o «… i rapporti sono tesi … −X%» (nessuna riga a rapporto 0).
  Con rapporto ≤ −50 il club non tratta già con fiducia del mister sotto 48 (prima 40) e lo dice: «Il presidente non vuole trattare».
  Stessa soglia nel richiamo del presidente (giro 198). Un rinnovo firmato: rapporto +4.
- **Cessioni**: la richiesta di cessione è accolta con ±15 punti (a ±100); l'avviso aggiunge «Il presidente ti stima e ti ha ascoltato»
  o «Col presidente i rapporti sono tesi». Nella notte del mercato la cessione alle tue spalle scatta 50 − 20 × rapporto/100 volte su 100
  (30 coi rapporti ottimi, 70 coi pessimi). Entrambi i percorsi della settimana (vissuta e avanzata) usano la stessa funzione.
- **Promesse**: con rapporto ≤ −30 il presidente non ti invita a cena e non promette il mercato. Promessa mantenuta +6, mancata −5
  (solo se fatta nel club attuale: le promesse nuove ricordano il club). Con rapporto ≥ 30 la promessa mancata toglie 2 di morale
  invece di 4 e la riga dice «Il presidente ti chiama per scusarsi». Dopo una promessa mancata: cessione −8, conferenza −10, resta +5.
- **Scheda Club**, riquadro «La stagione»: riga «🏛️ Rapporto col presidente · Buono/Neutro/Teso · ±N» con le conseguenze in una frase.
  Foto 412 px in `docs/sviluppo/giro1008/` (nessun nome di giocatore).
- Gancio solo-collaudo `__CPM_CAREER.nego1008()` (apre la trattativa vera).

## Cosa NON cambia
Rapporto a 0 (tutti i salvataggi di oggi tranne chi ha vissuto la notte del mercato) = gioco identico a prima. Nessun bump SAVE
(campo già salvato). Le promesse si verificano sempre sui fatti (873); le formule di `_evalNego` e dei rilanci non cambiano;
i tasti della notte del mercato (870) restano come sono; nessun cambio in partita, 3D o grafica oltre la riga della scheda Club.

## Guardiano `npm run presidente-1008` (riga MAPPA src/03, verde + rosso `__CPM_NO_G1008`)
- Verde: A offerta €252k (0) → €272k (+100, riga «+8%») → €232k (−100, riga «−8%»); firma con rapporto 10 → 14.
  B −80 con fiducia 45: rifiuta col motivo del presidente; 0 con fiducia 45: tratta; −80 con fiducia 55: tratta.
  C richiesta 60/45/30%, rapporto di un altro club ignorato, notte 30/50/70, cablaggio 2/2 + 1/1.
  D promesse estraibili: −50 nessuna, 0 entrambe; mantenuta +6/morale +5; mancata −5/morale −4; con +50 mancata −5/morale −2 + scuse;
  conferenza 20 → 10. E riga Club «Buono · +40» e «Teso · −40» dentro i 412 px.
- Rosso: riproduce A, B, C, D ed E (17 difetti).

## Controlli eseguiti (sul banco)
| controllo | esito |
|---|---|
| presidente-1008 verde + rosso | ✅ |
| promesse-873 · promesse-875 · cessione-870 | ✅ |
| rinnovo-270 · svincolato-198 | ✅ |
| save-compat · test:logic · design-system · career-critical | ✅ |
| mappa-unica | ✅ |

Non girati qui: gate 14/14, partita-vera e il resto della catena completa (motore e partita non toccati): li fa il treno su Actions.

## Scelte prese da me (le più sobrie, da confermare quando vuoi)
1. Entità: ±8% sul rinnovo, ±15 punti sulla richiesta di cessione, ±20 sulla notte del mercato. Soglie «buono» ≥ 30 e «teso» ≤ −30.
2. Coi rapporti tesi il presidente non promette (invece di promettere e mancare più spesso: le promesse si giudicano sui fatti).
3. La richiesta di cessione non abbassa il rapporto (sarebbe un circolo: chiedi di andare, il presidente ti tiene).

## Aperto
- Il rapporto cresce soprattutto con promesse e rinnovi: in una carriera normale resterà spesso fra −20 e +20, quindi gli effetti
  saranno piccoli. Non posso confermare come si sente in carriera vera senza giocarne qualche stagione: da collaudare.
