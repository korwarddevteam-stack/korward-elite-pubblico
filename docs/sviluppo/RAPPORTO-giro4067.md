# Giro 4067 · PO-4294 (parte 3) — la targa dei tifosi a 50 e 100 partite

Richiesta di Antonio (31/12/2026): «i tifosi che regalano una targa al giocatore dopo 50 partite con la squadra, 100 partite». Scelta dell'1/1/2027:
«Tutte e quattro». Qui c'è solo la targa, in forma di racconto, in italiano e in inglese, senza scene 3D nuove.

## Cosa c'era già (misurato)
- A 50, 100, 200 e 300 presenze col club «La tua storia» dava la maglia celebrativa del capitano o del presidente (`trib50_…`): provato con 51
  partite, esce «50 volte questa maglia». I tifosi non c'entravano, e di quel giorno non restava niente da rivedere.
- I traguardi di carriera (50, 100, 200 partite in tutti i club) e la coreografia «dedica» (gol, addio, ritorno) sono un'altra cosa.

## Cosa cambia
- A 50 e a 100 partite **in prima squadra con lo stesso club** la targa dei tifosi prende il posto della maglia: una cerimonia sola.
  A 200 e 300 resta la maglia.
- La porta il capo curva del club. Il testo dell'incisione è nella lingua del club. A 50 è di legno (tre origini diverse, mai la stessa due volte di
  fila), a 100 è di ottone e ricorda la prima, se c'è stata.
- La chiusura segue la storia vera: promessa alla curva non mantenuta, sette partite senza gol (attaccanti), prestito, targa già avuta da un altro
  club, anni in Primavera, infortunio.
- La targa è disegnata nel momento della Home e resta nella pagina **Tu › Storia › Tifosi** («Le targhe dei tifosi»; anche nel Profilo classico).
  La pagina Tifosi resta uguale finché non ne hai una. Nel diario entra una riga sola.
- Niente arretrati: la chiave è la stessa della maglia, quindi chi l'ha già avuta non riceve la targa; oltre 15 partite dal traguardo non arriva.
- Effetti identici a prima (morale +4, popolarità +3). Salvato `p.targhe4067`, facoltativo: nessun cambio di SAVE_VERSION.
- Inglese: `tools/lingua/diz/zz-targa-4067.json`, `assets/lingua/en.js` ricostruito.

Interruttore di ritirata `window.__CPM_NO_G4067` (torna la maglia a 50 e 100). Foto: `giro4067/targa.jpg` (nome inventato).

## Controlli
- Sul codice finale, verdi: `targa-4067` (verde + braccio rosso), `mappa-unica`, `test:logic`, `testi-1785`, `testi-1964`, `storia-355`, `storia-362`,
  `lingua-3410`, `save-compat`, `profilo-2810`, `coerenza-2943`, `design-system`.
- Le altre sentinelle del giro, verdi prima dell'ultimo ritocco (finestra da 10 a 15 partite, una costante), non rigirate dopo: `replay`,
  `migrazione-194`, `tema-unico`, `griglia-mobile`, `career-critical`, `battito-264`, `partita-vera`, `render-3d-023`, `tunnel-285`, `gk-dive-sync`,
  `home-298`, `schermate-97`, `web-237`.
- Nessun rosso vero. Alcuni avvii falliti nella sessione erano la variabile `CPM_CHROME` mancante: rifatti con la variabile, verdi.
- Non girati: gate completo `validate-situations` e mappa intera (li fa il treno).

## Punti aperti
- «Ne mancano 2 per arrivare a 50» (notizie della settimana, src/03) conta anche le partite in Primavera; la targa no. Per chi ha giocato nella
  Primavera dello stesso club i due conti possono non coincidere. Non toccato.
- Salto di più settimane: provato un salto vero (da 48 a 52 partite, si è fermato su una partita chiave e la targa era ancora da ritirare secondo le
  regole). Non posso confermare con una misura un salto di otto settimane intere.
- La resa sul telefono vero non è misurata: le foto sono del browser di prova.
