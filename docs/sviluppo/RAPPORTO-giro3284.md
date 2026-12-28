# Giro 3284 (PO-3511) - Controlli rossi su volti e corpi, e copie dei corpi piu' leggere

Partenza: elenco dei rossi in `docs/governo/BLOCCO-RILASCI.json` (25/12, 225 voci). Rifatti quelli su volti, corpi e vestiti, da soli o due alla volta.

## Difetto vero corretto
Ossa e scheletro usati per posare mani e gambe nelle scene (`sk1019`, `nb1019`, `gambe1820`, `giu1821`, src/16) erano proprieta' normali del corpo:
`Object3D.copy` le scriveva in testo a ogni copia, e la copia riceveva finte ossa al posto delle sue.
Peso misurato in partita su un corpo: 312 KB (`sk1019` 20 + `nb1019` 292) e 88 KB su un secondo (`gambe1820` 43 + `giu1821` 44).
Ora passano da `_nc1952` (non enumerabili) come le altre del giro 1952; ogni copia trova le ossa sue.

| `copie-1952`, 60 s di partita | prima | dopo | rosso (`__CPM_NO_G1952`) |
|---|---|---|---|
| nodi con dati pesanti | 16 | 0 | 92 |
| copie fallite | 0 su 200 | 0 su 200 | 794 su 993 |
| tempo totale delle copie | 150 ms | 132-141 ms | 6.916 ms |

Il guadagno di tempo e' piccolo: in partita quei corpi si copiano poco. Interruttore: lo stesso del 1952. Nessuna posa cambia.

## Controlli che sbagliavano (il gioco era a posto)
- `volti-1053`: aspettava 20 corpi, che oggi non ci sono mai: ora il numero di teste fermo da 8 s. I due bracci insieme.
- `guanti-1792`: la striscia del guanto prende il colore della squadra; arancione, veniva contata come pelle. Ora colore fisso.
- `mani-1747`: il corpo leggero puo' non essere in campo: si guarda anche fra le forme non usate.
- `autografi-883`: misurava la pelle in fila, di profilo e in ombra; ora nella foto, di fronte (scarto 7,4 due volte su due; prima ballava 8,7-12,2).
- `nero-2756`: il rosso in partita compare dopo 4 s: ora si guarda per 14 s (rosso 1,33 s di nero, verde 0).
- `panchina-2015`: il rosso spegne anche il 2977 (mani a 11,3 cm contro 4,4).
- `persone-1902`: superava i 12 minuti e finiva tagliato. Quattro bracci aperti insieme, pagine ferme mentre se ne misura una, attesa finche' la scena e' piena.

## Verdi rifatti, senza toccare niente
pantaloni-1717, spogliatoio-854/879/1026, dita-1029, mani-1876, festa-882, piedi-a-terra-1716, visi-1746, maglia-1615, visi-491, pelle-1740, occhi-1796, capelli-1029,
presentazione-522, vesti-1521, vesti-1522, vesti-1252, coppa-in-mano-1711, coppa-mani-191, parata-1755, infermiera-1049, viso-braccia-1879, firma-1019, testa-380 (690 s),
gala-presentatori-516, kit-061, abbraccio-1279, abbraccio-2112, autografi-gemelli-2621, festa-2011, volti-1073, polsino-2022, spalla-1599, polsini-1105, raccolta-1496 (606 s),
mister-77 (671 s), teste-470, teste-496, teste-597, macchie-1230, stemma-1838, titolo-1434, volti-gpu-590.
Col codice nuovo anche mani-alzata-3176, mano-scatti-3147, mani-cerchio-3177.

## Restano rossi o non giudicati
- `aereo-252` (highlights): un salto isolato di 2,6 u su gi6 riuscito, anche da solo a macchina libera. Il controllo riaccende apposta la costruzione aerea di prima del 1282 (`__CPM_NO_G1282`): non e' il percorso che si gioca.
- `cerimonie-192`: punto D, gomiti a 113 gradi contro 140 chiesti con la coppa in alto sul pullman (143 senza il 2977: braccio piu' lungo, coppa alla stessa altezza). Coppa sopra la testa, viso libero, a occhio va bene. Punto C, il braccio rosso non separa piu' (spalle -23,5 in tutti e due). Per chi cura le braccia.
- `ombra-1691`: l'ombra del pallone e' spenta (giusto), ma nella scena provata il pallone in volo esce dal quadro: un fotogramma letto, ne servono 3; il rosso non separa.
- `scene-sito-1202`: verde ok (velo piu' lungo 20,5 s su rete lenta), il braccio rosso non separa.
- `corpi-1229`: vuole che il vecchio rosso fallisca a processore lento, e non fallisce piu': il metro e' superato, corpi compenetrati visti nel rosso.
- `tpose-196`: nessuna posa a braccia aperte in quattro partite, ma in coppa di giorno zero fotogrammi di highlight: non giudicato (tagliato a 700 s).
- `volti-neri-515`: braccio verde pulito (2 partite, 140 teste, nessuna nera), rosso tagliato a 700 s.
- `mister-578`: tagliato a 700 s (dura circa 11 minuti da solo), non giudicato.
- `volti-507`: tutte le misure dentro le soglie; il rosso veniva da un file di soglie vecchio nella copia di prova. Non rifatto dopo.

Non girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240, career-critical.
