# Giro 1486 · PO-1716 — la testata non dice «10° posto» prima della prima giornata

## Sonde
Tre carriere nuove da quattro stagioni con `misura-racconti-1480` (build 1485, 0 errori di pagina):
D Lega A OVR 80 · E Lega B (FC Cremona) OVR 66 · F Lega B (FC Parmense) OVR 76 con infortunio (promossa in Lega A alla prima stagione).
Il trasferimento chiesto a D (TRASF=2) non e' partito: la sonda va ripresa per la carriera all'estero (giro successivo).

## Cosa ho trovato e corretto
A ogni inizio stagione la testata della Home diceva «Lega A · St. 3 · G. 0/34 · Sett. 1 · 10° posto» (17° per la neopromossa F):
la classifica e' ancora azzerata e quel numero e' solo l'ordine dei nomi. Ora, finche' nessuna squadra ha giocato, la testata
non mostra la posizione; dopo la prima giornata torna. Rosso `__CPM_NO_G1486` = posizione anche a classifica vuota.

## Guardiano
`npm run testi-1486` (pagina vera, testata `data-cpm="testata-v2"`): verde «Lega A · St. 2 · G. 0/34 · Sett. 1» senza posizione
e «… G. 1/34 · Sett. 1 · 4° posto» dopo una giornata; rosso «… · 10° posto».

## Controlli
testi-1486 (verde e rosso), testata-475, testata-209, home-colori-106, career-critical, test:logic, save-compat: tutti 0.

## Trovato per il giro dopo
- «📺 La Lega ti sceglie come immagine ufficiale della stagione» a un giocatore di Lega B 16° in classifica con 1 gol (E S4)
  e «La Campagna Mondiale» con 8-14 gol: la fase «stella» dipende solo dalla popolarita' (82+), taratura che decide Antonio;
  il testo pero' afferma un fatto (sei il volto del campionato) che i numeri smentiscono.
- Lega B vinta: «Nessuno può più raggiungervi» due volte (W38 e W39).
