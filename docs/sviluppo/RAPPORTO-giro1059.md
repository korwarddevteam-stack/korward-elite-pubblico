# Giro 1059 (PO-1252) — Post di arrivederci ai tifosi

Antonio: «Post di arrivederci ai tifosi quando lascio una squadra». Fatto SUBITO su sua scelta del 17/12 (DECISIONI.md).

## Cosa cambia
- Quando il club cambia (passaggio, cessione, scadenza, prestito, fine prestito, salto dalle giovanili) compare UN post «saluto ai tifosi» nel feed del Profilo (il riquadro «I tuoi seguaci» del giro 853), con tre commenti inventati dei tifosi e un piccolo aumento dei seguaci.
- Nessun sistema nuovo: `allinea853` (src/07) tiene ora l'istantanea del club (`social.up`: nome, stagione d'arrivo, ultima stagione, scadenza contratto, svincolo, lista cessioni, giovanili, prestito) e, al cambio di club, `addio1059` scrive il post da quella del club lasciato. Campo `social.up` riempito da solo: nessun bump di SAVE_VERSION; un salvataggio vecchio parte senza saluto al primo passaggio, poi lo scrive normalmente.
- Il testo dipende da club, anni (stagioni di storia + stagione in corso) e trofei (`player.trophies` col nome del club lasciato, nazionale esclusa) e dal motivo. Italiano, seedato (hashStr), solo nomi di club del gioco: nessun nome reale.
- UI: riquadro `[data-cpm="post-addio1059"]` in src/17; src/18 aggiunge scadenza/lista cessioni/prestito alle dipendenze dell'allineamento.

## Cosa NON cambia
Morale, fiducia del mister, spogliatoio, impulsi, cerimonie, offerte e sponsor: il saluto tocca solo il contatore dei seguaci (+0,4% × tetto morbido, fino a +75% con tre trofei). Il post con toni umile/carico/polemico resta com'era.

## Misure
- Guardiano `npm run addio-1059` (tests/visual/addio-1059.mjs, riga nella MAPPA src/0[0-8] e src/1[178]): VERDE OK (A nessun saluto senza club lasciato · B passaggio con «3 anni», «2 trofei», 3 commenti, +82 seguaci, fiducia/morale invariati · C scadenza · D cessione · E prestito · F giovanili · G nessun doppione). ROSSO `__CPM_NO_G1059`: B, C, D, E, F cadono (13.671 contro 13.753 seguaci: resta solo il +1,4 mila del trasferimento).
- `mappa-unica` verde · `save-compat` 15 pass / 0 fail · `test:logic` 51/51 · `career-critical` verde (0 rossi).
- Foto: giri/giro1059/saluto-tifosi-412.png.

## Non girato / aperto
- Gate completo 14/14, partita-vera, catena grafica e prove pesanti: lasciate al treno su GitHub Actions (tocco solo profilo/carriera sociale).
- Il motivo «scadenza» si legge da `contractExpired` o da `expiresAtSeason < stagione`; «cessione» da `transferListed` al passaggio precedente: sono letture dello stato, non un tag scritto dalle offerte. Non posso confermare tutti i percorsi veri di mercato (uno per uno) senza una carriera lunga; il guardiano li prova con lo stato provocato.
- Un cambio di club e un cambio di stato nello stesso aggiornamento (senza passaggio intermedio) cade su «passaggio».
