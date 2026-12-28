# Giri 3435-3436 · PO-3662 / PO-3663 — Gli abiti delle scene si dipingono a parte e sono pronti dalla Home

Richiesta di Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».
Parte assegnata: abiti e programmi grafici delle scene della settimana (staff, scuola, investimento, matrimonio).

## Che cosa cambia
- **3435** La pittura degli abiti (tuta, polo, giacca, camice, felpa…) esce dal filo della pagina e va in un processo a parte
  (`_processo3435`, `_dipingi3435`, src/12). L'abito nasce in tinta unita sotto la schermata d'attesa, che resta finche' non e' arrivato.
  Se il processo a parte non risponde in 12 s, o il telefono non lo permette, si dipinge nella pagina come prima. Rosso `__CPM_NO_G3435`.
- **3436** La Home prepara gli abiti dei colori del club (15) quando e' tranquilla, e subito quelli del matrimonio quando la scelta e' in Home
  (`scaldaAbiti3436`, src/16; due agganci in src/18). La chiave su disco non dipende piu' dalla versione del gioco ma dal codice del pittore:
  un aggiornamento non li butta. Tetto della scatola 6 → 12 MB (immagini PNG, non memoria JavaScript). Rosso `__CPM_NO_G3436`.

## Misure (banco, processore 2×, bracci alternati)
Prima apertura senza passare dalla Home (3435, coppie alternate): assistente 7,1/6,8 s contro 8,4/8,3 · matrimonio 13,0/12,8 contro 13,9/13,8.
Percorso vero (salvataggio, Continua, 30 s di Home, primo tocco), due coppie, tutti e due i giri accesi contro spenti:

| scena | con | senza |
|---|---|---|
| assistente (staff.trainer2) | 5,0 · 6,0 s | 5,7 · 6,6 s |
| preparatore (staff.prep1) | 8,8 · 8,7 s | 8,5 · 9,0 s |
| matrimonio | 13,1 · 13,7 s | 13,7 · 14,9 s |

Guadagno vero ma piccolo: 0,6-0,9 s su due scene, nullo sul preparatore. Nel matrimonio la scelta non era in Home, quindi i quattro abiti
sono stati chiesti solo al tocco. Telefono vero: non misurato.

## Che cosa resta sotto il velo (profilo, percorso vero)
Volti: 2,6 s nel preparatore, 4,7 s nel matrimonio (passato al thread dei volti). Scheda grafica simulata e codice nativo ~2,5 s. `_trama573` 0,4-0,6 s
(thread «Aprire subito parata, autografi e presentazione»). Donne in abito 0,85 s nel matrimonio.

## Provato e scartato: programmi grafici chiesti in anticipo
34 scene, 392 programmi diversi, 316 usati da una scena sola. Chiesti all'apertura (31 su 32 trovati pronti): scuola 7,5/7,5 s contro 7,6/7,4,
assistente 8,5/9,0 contro 8,4/8,7. Nessun guadagno: con una pagina sola l'attesa dei programmi e' 0,1-0,6 s. Codice tolto.

## Guardiano
`npm run abiti-3435` (righe src/12 e src/16 della MAPPA, ~2,5 min, giudica conteggi e non tempi): il codice consegnato al processo e' completo · 10 stili
identici punto per punto · la Home prepara 15 abiti e la pagina ne dipinge 0 · assistente, preparatore e matrimonio li trovano tutti pronti · restano
dopo un cambio di versione. Rosso: 16 controlli bocciati. Chi cambia un abito in una scena lo cambia anche in `abitiClub3436`/`abitiNozze3436`.

Sonda: `/mnt/project-files/misure/giro3435/`.
