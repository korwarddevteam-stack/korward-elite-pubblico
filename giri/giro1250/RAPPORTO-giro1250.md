# Giro 1250 (PO-1477) · la misura si accende dalle Opzioni e conta gli avvii di partita

**Richiesta.** Antonio 22/12 08:20: «è inaccettabile che una partita per avviare una partita ci vogliono 20 secondi». Metà
dell'attesa misurata sul banco (CPU x2) è il fotogramma di prova `_provaA720b` (readPixels), che con la scheda grafica simulata
del banco non si giudica: serve il telefono. Antonio gioca dall'app di Google Play, dove `?misura=1` non si può scrivere
(coordinatore 22/12 18:23).

**Cosa cambia (src/19).**
- Card «📊 Misura» nelle Opzioni (`Misura1250`, sotto «Lettura»), interruttore sulla stessa chiave `cpm-misura1075` del giro
  1075. Acceso: la misura parte subito, senza ricaricare (`window.__CPM_AVVIA1075`). Spento: ciclo, osservatore e tasto 📊 si
  fermano (`M.ferma`).
- La misura conta anche ogni avvio di partita col 3D: secondi dell'attesa «Si entra in campo» (`__CPM_ATT703V` dal tocco a
  quando si toglie) e i pezzi della preparazione (`_w720`: formazione, panchina, trame, compilazione, prova), divisi fra
  prima e dopo il tocco. Riga nel riepilogo: «avvio partita N: attesa X s · dopo il tocco: … · prima del tocco: …».
- Rosso `__CPM_NO_G1250M`: niente card, niente conteggio degli avvii.

**Misure.** Guardiano `misura-1250` (412x915, carriera di prova): verde = card, tocco → 📊 entro 4 s e chiave '1', avvio
riportato con «attesa 3.0 s · dopo il tocco: formazione 0.8 · prima del tocco: panchina 0.3», secondo tocco → tasto via e
chiave tolta, zero errori. Rosso: card assente, il guardiano cade. Foto a 412 px: card leggibile, stesso interruttore di
«Lettura».

**Catena (solo grafica + misura, nessun motore).** misura-1250 verde+rosso · misura-1075 verde+rosso · design-system ·
test:logic · save-compat · griglia-mobile (14 schermate x 5 larghezze) · career-critical · mappa-unica: tutti verdi.

**Fuori ambito.** I pezzi da 0,6-0,8 s (divise panchina, maglie, gesti) sono il giro successivo.
