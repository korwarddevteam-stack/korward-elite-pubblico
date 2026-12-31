# Giro 4050 · PO-4277 — un anno solo di Primavera

Richiesta del PO (31/12): via il secondo anno di Primavera; se l'anno è andato così così si va a giocare in Serie B.

## Prima
A fine stagione si poteva scegliere «Resta in Primavera» (massimo due stagioni). Chi non era confermato leggeva «❌ Non confermato» e «svincolo»; le altre proposte erano di club estratti fra tutti i Paesi.

## Ora (rosso `__CPM_NO_G4050` = tutto come prima)
- Dopo un anno si diventa **sempre** professionisti. Nessun «resta».
- **Stagione buona** (stessa soglia di prima: OVR 64 e rendimento, promessa di gennaio o esordio): prima proposta il contratto del proprio club, poi un club estero, più il posto da titolare in Lega B.
- **Stagione media o brutta:** prima proposta un club di Lega B vicino al suo livello, contratto di 2 stagioni, posto da **titolare promesso davvero** (`ruoloPromesso94`, lo stesso meccanismo delle offerte di mercato). In alternativa riserva nel proprio club o una seconda serie estera. Testo: «Si comincia a fare sul serio», nessuna etichetta di bocciatura.
- Firma definitiva, non prestito: scelta già presa dal PO per il primo contratto (STAB-10).
- Chi in un salvataggio è già al secondo anno lo finisce e poi passa.
- Testi aggiornati in Affari → Contratto, Profilo → Stato Primavera, Coppe e Nazionale; inglese compreso.

Nessun campo nuovo nel salvataggio, SAVE_VERSION invariata.

## Controlli
- Nuovo `npm run un-anno-4050` (verde + rosso): 72 combinazioni di club per tre livelli di stagione; quattro carriere vere (ottima, media, brutta, già al secondo anno) dalla Primavera alla settimana 14 da professionista.
- `carriere-intere-1245` profilo primavera, 4 stagioni, OVR iniziale 50, 58 e 68: 0 difetti.
- Verdi: test:logic, save-compat, career-critical, career-invariants, resto-910, esordio-912, salto-323, primavera-260, primavera-saluta-1135, piccoli-85, testi-1601, prime-2595, store-236, altezza-114, spazio-296, coerenza-2943, design-system, lingua-3410, mappa-unica, audit-copyright.
- Adeguati perché misuravano il secondo anno: primavera-260 (ora «Resta» non deve esserci), piccoli-85 e il rosso di store-236 (giudicano la schermata di prima dietro l'interruttore), resto-910 (cerca il contratto del club madre, non la prima riga).
- Non girati: gate delle 191 scene e partita-vera (partita e 3D non toccati), mappa intera.
