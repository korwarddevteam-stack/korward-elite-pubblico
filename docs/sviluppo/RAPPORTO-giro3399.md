# Giro 3399 · PO-3626 · La prima scena 3D scaricava 5 MB in più

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Difetto e causa
Elenco dei file scaricati dalla prima scena aperta (versione del sito, firma del contratto): 9,1 MB, di cui 5,1 MB per
`HEAD_hair_black.png` e `HEAD_hair_blond.png`. Li chiedeva `_maschera240` (src/16) per ricavare una maschera di 256 punti per lato che dice dove
stanno i capelli. Il menu li aveva già in mano fino al giro 233; da allora non li prende più, e la maschera ripiegava sugli originali da 2,5 MB l'uno.

## Correzione
`_url3399`: la maschera usa i webp da 0,2 MB, gli stessi del resto del gioco; le due immagini aperte (16 MB l'una) si chiudono subito dopo l'uso.
Rosso `__CPM_NO_G3399`.

## Misura
- Peso della prima scena: 9,9 → 5,2 MB.
- Maschera: 4 punti diversi su 65536, stessa quota di capelli (0,1099).
- Tempi alla prima apertura, telefono 2×, rete lenta (600 KB/s), una prova per braccio:

| scena | prima | dopo |
|---|---|---|
| firma | 21,0 s | 13,4 s |
| preparatore | 20,3 s | 13,2 s |
| spogliatoio | 21,9 s | 14,8 s |

- Con rete da 2 MB/s nessun guadagno misurabile (6 scene, due prove per braccio, differenze dentro il rumore del banco): lì il freno è il processore,
  soprattutto i vestiti. Autografi, parsa più lenta in quella serie, rifatta da sola: 11,8 e 11,6 s contro 11,7 e 12,1 s.
- Vale per chi non ha ancora i file sul telefono: dopo la prima volta il gioco li tiene.

## Le misure dei tempi scartavano i volti pronti
Aprendo la versione del sito con `?cpmtest=1` il gioco confrontava la ricetta intera dei volti (codice compreso); il codice del sito è minificato e non
tornava mai: i volti pronti del giro 3396 venivano scartati e cotti sul posto. Nel gioco vero arrivano (6 su 6). Ora `_ricetta3396` riconosce il sito.
Stessa misura, telefono 2×, rete 2 MB/s: firma 21,8 → 13,3 s, murale 21,7 → 14,5 s, volti mancanti all'apertura 4 → 0.
Censimento di 32 scene come alla prima apertura: volti mancanti solo a ritiro (8), presentazione (1) e autografi (1), con tre scene in parallelo; rifatte
con meno carico, ritiro e presentazione li hanno tutti, agli autografi ne manca uno di 27 pixel.

## Guardiani
`npm run capelli-leggeri-3399` (circa 40 s, verde e rosso) e punto D di `volti-pronti-3396`.

## Controlli vicini
Verdi: volti-pronti-3396, memoria-scene-3398, mister-pronto-3331, volti-casa-3013, mappa-unica.

## Non girati
Gate completo, partita-vera, sentinelle, `pelle-240` intero: al treno.
