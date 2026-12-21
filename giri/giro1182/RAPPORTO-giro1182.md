# Giro 1182 · PO-1408 — il ritiro

Richiesta: Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»; coordinatore 17:43 «stesso metodo e stesso tetto di costo».

## Prima
Campo con grana a chiazze di 20-50 cm (da vicino quadretti sfocati), prato intorno verde piatto, cielo solo sfumato, colline cupole lisce di un colore, albergo scatola con otto finestre per piano.

## Fatto (src/16, `_g1182` + `_ritiro1182`, chiamata dentro `RitiroStage481` dopo l'albergo)
- Fili d'erba nello stesso materiale del campo (trama 256 px ogni 50 cm, `onBeforeCompile` dopo `_linMat178`): la vecchia grana a quadretti si spegne.
- Prato intorno con la stessa trama (copia della texture, ripetuta 560 volte).
- Area di porta consumata: terra battuta davanti alla linea e sul dischetto (un decalco trasparente).
- Rete parapalloni dietro i teloni, 9 pali, corde; due torri faro del campo d'allenamento (una sola maglia unita + fari in una).
- Nuvole dell'ora su una fascia (tela 512x128): rosa e lavanda al tramonto, bianche di giorno.
- Colline coperte di bosco (trama sulla stessa sfera, tinta dell'ora invariata).
- Albergo: quattro piani di finestre con persiane verdi, balconi, ingresso con pensilina, insegna col nome dell'albergo.
- Solo banco: `window.__R1182` (renderer) per il guardiano. Rosso `__CPM_NO_G1182`. Testimone `__CPM_RIT1182`.

## Misura (guardiano `ritiro-1182`, tramonto, 412x915, ritiro dal percorso vero)
- Cielo nel riquadro: gradiente 3,54 contro 2,55 (x1,4); colline 8,47 contro 5,93 (x1,4).
- Costo: chiamate 272 contro 267; fotogrammi/s 8,3 contro 8,7 (-5%); texture 16,22 contro 15,84 Mpx; heap 83 contro 97 MB.

## Vicini
ritiro-1029, ritiro-489, ritiro-518, ritiro-968, ritiro-971 verdi; test:logic 81/81; mappa-unica verde.
ritiro-701 ROSSO anche su HEAD senza questo giro (verificato tornando a 26cfbb6b): il braccio verde ha 0 difetti, è il braccio ROSSO che non cade più su «P» (passi sul posto). Non è di questo giro: da dare al treno.

Foto: docs/sviluppo/giro1182/ritiro-prima-dopo.jpg (sopra prima, sotto dopo).
