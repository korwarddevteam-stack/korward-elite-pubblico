# Giro 4161 · PO-4388 — «Non ho capito, non era già in squadra con me??»

Richiesta di Antonio, 02/01/2027, con foto: Coppa delle Nazioni, Espinosa «Tuo compagno al Manchester Rovers»; poche settimane dopo
«Nuovo acquisto · Torna Espinosa», arriva dal FC Tyneside, «2 stagioni insieme al Manchester Rovers».

## Causa (misurata)
Espinosa era davvero in rosa: l'etichetta era giusta. Al cambio di stagione `partenze437` cede un compagno dello spogliatoio; una
settimana dopo `acquisto3244` può ricomprarlo dal club che lo ha appena preso. Su 1.623 cessioni vere (tutti i club, stagioni 2-13):
il ritorno al proprio club la stessa estate capitava 499 volte (31%), quello in un altro club 456 volte (28%). Nessun doppione in rosa.

## Cosa cambia
- Chi è ceduto sta via almeno una stagione intera prima di poter essere ricomprato. I ritorni veri restano (383 casi su 1.623 l'anno dopo).
- Carriere già iniziate (`ripara4161`): il ritorno falso diventa «non se n'è mai andato». Il giocatore resta in rosa, stesso posto, coi
  suoi anni nel club; spariscono solo la pagina di diario della cessione, quella del ritorno e il saluto.

## Cosa non cambia
Frequenza delle cessioni, chi arriva nel club dove un ex gioca già, convocazioni, conto. Nessun aumento di SAVE_VERSION.

## Limite
Nelle carriere già iniziate la correzione riconosce il ritorno solo se il club non ha cambiato nome da allora.
Il salvataggio di Antonio non l'ho avuto: il caso è riprodotto con le stesse funzioni del gioco, non sul suo file.

## Controlli
- `compagno-resta-4161` (nuovo): verde passa, rosso `__CPM_NO_G4161` cade.
- Verdi: `career-critical` intera, `save-compat`, `test:logic`, `mappa-unica`, `compagni-nazionale-3243`, `ritrovi-4027`, `compagni-rientro-3012`,
  `cessione-878`, `righe-perse-3321`, `check-src`. Al primo giro alcuni non erano partiti (mancava il percorso del browser): rifatti, verdi.
- Non girati: le 17 sentinelle e la mappa su GitHub, li gira il treno.
