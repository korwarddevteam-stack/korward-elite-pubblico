# Rapporto giro 1056 · PO-1259 · Ombra sotto il mento nelle riprese dal basso

Ramo `claude/project-thread-7cwbqb`. Tocca solo `src/16` (teste cotte) e i test.

## Misura (prima di correggere)
Testimone nuovo `_basso1056` (src/16, sola lettura, dentro `misuraPelle240` con `__CPM_G240W.basso1056`): camera 35 gradi sotto il mento,
0,5 dal viso. Sugli stessi pixel: resa con le luci, normali di mondo della testa cotta, ritratto cotto senza luci. Classi: «sotto» (facce
rivolte in basso: sotto la mascella e collo sotto il mento) e «viso» (davanti del viso, sopra la bocca a schermo).
**ombra** = (sotto − viso) nella resa meno (sotto − viso) nel ritratto: l'ombra che aggiungono le luci oltre a quella dipinta. Sonda `sonda-1056.mjs`.

| scena | ombra prima (L*, mediana corpi) |
|---|---|
| partita giorno (highlight) | −3,2 |
| partita tramonto | −2,8 |
| ingresso in campo giorno (52 corpi) | −1,5 |
| partita notte | −19,5 |
| ingresso notte | −19,3 |
| serata di presentazione (notte) | −29,2 |
| ritiro giorno / tramonto | −13,8 / −42,2 |

Il difetto c'è: di giorno e al tramonto in partita il sotto del mento prende la stessa luce del viso (si vede solo l'ombra dipinta nel
ritratto, e sui visi senza barba e chiari quasi niente). Di notte, nella serata e al ritiro l'ombra c'è già.

## Correzione
Attributo per vertice `o1056` sulle sole teste cotte (`_ombra1056`, calcolato con le normali in `_chioma470`): il sotto della mascella
(normale verso il basso) e il collo sotto lo sbalzo del mento (quanto il mento sporge sopra il vertice rispetto a quanto il vertice sta
sotto), a zero sopra il mento e sfumato verso la cucitura col corpo. Lo shader moltiplica la luce diffusa e speculare per 1 − 0,55·o1056.
Solo in partita (materiale `auto240`) e solo di giorno e al tramonto: interruttore `_A1056` scritto da `d532Partita`. Rosso `__CPM_NO_G1056`.

Dopo: partita giorno −17,8 (−16,5 nel guardiano) · tramonto −16,9 · ingresso giorno −16,3 · partita notte −19,4 (invariata) · ingresso notte −19,3.

## Cosa NON cambia
Il davanti del viso (viso 68,3 contro 68,4 del rosso; ingresso 65,3 contro 65,6): l'ombra vale zero sopra il mento, quindi D532, W1046,
n1047, guance, pelle-1043/1046/1053 non sono toccati. Notte, serata, ritiro, spogliatoio e le altre cerimonie: niente attributo nello shader.
Corpo, collo del corpo, mani: non toccati.

## Guardiano
`npm run ombra-1056` (~5 min, GLB acceso): verde partita giorno + ingresso giorno con ombra ≤ −10 e viso entro ±3 dal rosso; rosso
`__CPM_NO_G1056` deve restare sopra −10. Esito locale: verde −16,5 / −16,3, rosso −3,6 → ✅. Riga nella MAPPA (src/16); `mappa-unica` verde.

## Controlli
Su GitHub Actions (verifica-guardiani, elenco: ombra-1056 volti-1053 guance-1047 pelle-1046 pelle-1043 pelle-240 teste-chiare-532
memoria-938 dita-1029 coppa-mani-191): corsa 50034309832, ancora in corsa alle 13:13 di Roma (stimata ~47 min, gira da ~90). Esito da leggere prima dell'unione. Locali: ombra-1056 ✅, mappa-unica ✅, check-src ✅.

## Foto
`giri/giro1056/mento-prima-dopo.jpg` (cartella del progetto): tre visi in partita di giorno, ripresa dal basso, prima e dopo.

## Aperto
- La serata di presentazione ha già un'ombra forte (−29): non toccata, non posso confermare che sia «giusta» a occhio sul telefono.
- Il testimone misura un'inquadratura dal basso costruita dalla sonda; nel gioco le riprese dal basso vere sono meno ripide.
