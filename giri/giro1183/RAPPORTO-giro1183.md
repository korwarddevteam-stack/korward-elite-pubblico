# Giro 1183 · PO-1409 — l'infermeria

Richiesta: Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»; coordinatore 17:43 «stesso metodo e stesso tetto di costo».

## Prima
Il pavimento (quasi metà del quadro) era una griglia di piastrelle tutte uguali dello stesso grigio, il controsoffitto pannelli lisci, il lettino un blocco blu senza cuciture, il primo piano vuoto.

## Fatto (src/16, `_g1183` + `_inf1183`, chiamata in `InfermeriaStage1018` prima della camera)
- Pavimento in vinile sanitario a scaglie (512 px, teli da 2 m con saldatura, nuvole di tinta, segni di ruote), un filo di lucido (rugosità 0,38).
- Controsoffitto in fibra minerale dentro la griglia a T; bocchetta dell'aria e rilevatore di fumo.
- Imbottitura del lettino in similpelle con cuciture.
- A parete: dispenser del gel, due prese sulle piastrelle, foglio delle visite fissato col nastro.
- Per terra: bilancia pesapersone (visite) o tappetino e rullo (fisioterapia); borsa medica rossa accanto al medico.
- Unione dei pezzi piccoli fermi per finitura (55 pezzi in 7 chiamate), esclusi i solidi del testimone 1018, lettino e carrello.
- Rosso `__CPM_NO_G1183`. Testimone `__CPM_INF1183`.

## Misura (guardiano `infermeria-1183`, visita, 412x915, corpi accesi, 4 s dopo la rivelazione dei volti)
- Dettaglio pavimento: gradiente 2,16 contro 0,78 (x2,8); controsoffitto 3,37 contro 1,26 (x2,7).
- Costo: chiamate 78 contro 78; fotogrammi/s 12 contro 12,7 (-6%); texture 4,29 contro 3,95 Mpx; heap 44 contro 44 MB.

## Vicini
infermeria-1029 verde; test:logic 81/81; mappa-unica verde.
infermeria-1018 ROSSO anche su HEAD senza questo giro (provato su dec09b4a): solo la prova C dei tempi (chiusura a tempo 6,9 s contro la finestra 7-9,5 s; «Salta» a volte oltre il limite). Corpi dentro i solidi 0/0, strada 0, pelle 5: le misure della stanza sono verdi. Non è di questo giro: da dare al treno.

Foto: docs/sviluppo/giro1183/infermeria-prima-dopo.jpg (sinistra prima, destra dopo).
