# Giro 2354 · PO-2581 — scomposizione del velo d'ingresso e quota della coscia più rapida

Richiesta (coordinatore 25/12 05:23): scomporre i 17-27 s del velo d'ingresso voce per voce (programmi grafici, trame, JS, quanto
sparirebbe con una scheda grafica vera), anticipare in formazioni e tunnel ciò che si può o toglierlo, altrimenti numeri e chiudere.

## Due percorsi diversi
La prova-sito gira sotto `?cpmtest=1` senza `__CPM_COMEVERO703`: preparazione sulle formazioni (703/714/720/1464/1467) spenta. In
quella prova il velo vale 14-24 s, anche aspettando 30 o 45 s nelle formazioni (15,7 e 15,5 s). Il velo del gioco vero si misura con
`__CPM_COMEVERO703`. Condizioni: sito (`dist-web`), telefono 412x816, processore x2, rete a 2 MB/s, tocco subito su «Ingresso in campo».

| percorso | formazioni | velo |
|---|---|---|
| vero | tocco subito | 34-41 s (5 passate) |
| vero | 30 s | 9,6 s |

I modelli sono tutti arrivati prima che il velo si apra. L'ultimo .glb.gz finisce 5 s prima; la rete non c'entra. ⚠️ La prova-sito
rallenta solo `.glb`/immagini (espressione `\.(glb|png|…)(\?|$)`), non i `.glb.gz` che il sito scarica davvero: va corretta a parte.

## Voce per voce (percorso vero, tocco subito, 35 s di velo, pagina occupata 35,0 s su 35)
| voce | prima | dopo il 2354 |
|---|---|---|
| letture di pixel (prova del primo fotogramma: aspetta la scheda grafica simulata) | 11,1 s | 14,4 s |
| panchina (`_benchGen720`) | 9,2 s | 3,6 s |
| · di cui mani sulle cosce dei seduti (`_maniSu1884` → quota della coscia) | 6,3 s | 0,9 s |
| formazione (`_lineupGen720`) | 2,9 s | 4,0 s |
| cottura dei volti (`_msg534`) | 3,7 s | 3,3 s |
| compilazione dei programmi (`compile` + controllo `getProgramParameter`) | 1,9 + 1,2 s | 1,9 + 1,3 s |
| trame (`texImage2D`) | 0,3 s | 0,3 s |

Con una scheda grafica vera dovrebbero sparire quasi tutte le letture di pixel (11-14 s), e la compilazione dovrebbe scendere.
Resterebbe il JS: panchina, formazione, volti, circa 10 s a x2 prima e 5 s dopo. Non confermato sul telefono.

## Correzione (src/16, `_coscia1884` → `_coscia2354`)
La quota della coscia veniva chiamata per ogni vertice della mano dei seduti, fino a 4 giri per mano. Prima, per ogni punto: 9 chiavi
di testo, 9 ricerche, e una radice per ogni vertice delle 9 celle. Ora le celle hanno una chiave numerica, ricavata dallo stesso
`Math.floor((x+a·c)/c)`. I vertici di ogni cella stanno in ordine di quota e la ricerca si ferma appena la quota scende sotto il
massimo già trovato: il valore non supera mai la quota del vertice, quindi il massimo resta quello. La radice si calcola solo sotto
0,0025 al quadrato, con un margine, e il confronto resta su `Math.hypot`. Il risultato è identico per costruzione. Rosso
`__CPM_NO_G2354`.

**Sul banco il velo non si accorcia**: 35,4-36,8 s col 2354 contro 36,6-42,3 s senza, passate alternate col treno in corsa. Il JS
risparmiato diventa attesa della scheda grafica simulata (letture di pixel da 11,1 a 14,4 s). Il guadagno vale dove la grafica non è
il collo di bottiglia, cioè sul telefono con scheda grafica. Non confermato sul telefono.

Non anticipabile da qui: la preparazione parte già sul pre-partita (1251) e a 30 s di formazioni il velo è 9,6 s. Il resto dipende da
quanto presto si tocca «Ingresso».

## Guardiano `npm run mani-2354`
Banco, corpi accesi, 8 corpi: 7.668 quote della coscia e 16 pelli della mano.
A: col 2354 i risultati sono identici a prima (`Object.is`), 0 diversi.
B: tre giri di quote costano al più 0,5 volte quelli di prima.
Verde 0,07 (748 → 54 ms) PASS. Rosso `CPM_ROSSO2354=1`: 0,95, boccia per B.

## Giro dei controlli
`ci-runner giro mani-2354`: 17 su 18 verdi. Unico rosso schermate-97 D17, già rosso su main 699.
