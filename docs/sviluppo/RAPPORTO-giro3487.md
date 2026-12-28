# Giro 3487 (PO-3714): vinta la chiusura, si vede il compagno che porta via il pallone

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto misurato** (partita vera, seme 513 hl 1, «Chiusura immediata» riuscita). Sotto la scritta «palla nostra» si vedeva l'eroe che correva via da solo su un prato vuoto; il pallone entrava dal basso un secondo e mezzo dopo e rotolava senza nessuno accanto.

**Causa.** Il compagno c'era ed era sul pallone, ma non veniva disegnato: la regola che spegne chi passa vicino all'obiettivo (giro 2117) lo teneva spento finché non era a 10 u dalla camera. In più l'eroe ripartiva sempre per quasi 9 u in avanti, anche col pallone finito alle sue spalle.

**Correzione** (src/12). Chi ha il pallone si disegna sempre, tranne quando è dentro il quadro a meno di 2,2 u dall'obiettivo; vale anche per l'avversario che porta via il pallone. Se il pallone è alle spalle, l'eroe rimasto in piedi si allontana di meno (circa un quinto). Rosso `__CPM_NO_G3487`. Esiti, durata e camera invariati.

**Misura dopo** (da 1,3 a 3 s dalla scelta). Chi ha il pallone è disegnato nell'84-100% dei fotogrammi in sei prove (rosso 2-12%): il pallone vinto non rimbalza sempre uguale, e quando la camera sfiora il compagno lui compare un paio di decimi dopo. Distanza massima fra eroe e pallone 8,2-9,1 u (rosso 9,5-10,3): stampata dal guardiano, non giudicata.

**Guardiano** `npm run padrone-visibile-3487` (verde e rosso, circa 45 s).

**Verdi:** padrone-visibile-3487, spazzato-riparte-3400, sfiorato-2117, sfiorato-festa-2781, vinto-quadro-3421, giro-eroe-3401, recupero-dietro-3158, vinto-corre-3348, anticipo-riparte-3293, scivolata-riparte-3265, perso-subito-3422, sparisce-1889, test:logic, mappa-unica.

**Non girati:** gate completo, partita-vera.
