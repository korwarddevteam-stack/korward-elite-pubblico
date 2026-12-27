# Giro 3211 (PO-3438): la punizione si batte con la rincorsa

## Nota di versione
Punizioni: il tuo giocatore prende la rincorsa, pianta il piede accanto al pallone e calcia: il pallone resta fermo fino al colpo.

## Cosa si vedeva
Filmate di lato le punizioni dell'eroe (scene 13, 78, 81, 14, 15, 161), sempre lo stesso difetto:
- il pallone fermo scivolava indietro di 1,9 u verso chi calcia (da 29,0 a 27,1);
- l'eroe avanzava di 0,6-1 u senza fare passi, con la clip del calcio da fermo;
- la gamba passava prima che il pallone partisse.

## Causa (misurata)
La rincorsa scritta per i piazzati (7.319-7.323) era saltata del tutto: `sr.current._spDone` era già vero al primo fotogramma dell'esito, rimasto dalla fase di scelta, dove il «pallone partito» era quello dell'azione precedente. Senza rincorsa l'aggancio del pallone al piede, pensato per il gioco aperto, tirava il pallone verso l'eroe. Lo stesso difetto era stato corretto nel 3210 solo per il rigore.

## Correzione (`src/12`, rosso `__CPM_NO_G3211`)
1. Stato della battuta azzerato a ogni scena; prima dell'esito il pallone in volo non conta come calciato.
2. Rincorsa vera: 2,3 u di corsa in 0,85 s di scena con le gambe della corsa. Intanto volo del pallone e gesto aspettano.
3. Poi il tiro in corsa del giro 177 (era pronto e spento, `__CPM_SI_PUN177`): la posizione del corpo si ricava dalla clip, il piede d'appoggio non pattina e il pallone parte dal piede.

Esito, punto di arrivo del tiro, portiere e barriera non cambiano: barriera e portiere si muovono al calcio, come prima. La scena dura circa 1,1 s in più.

## Misure (guardiano `punizione-ferma-3211`)
| | pallone spostato prima del calcio | rincorsa | distanza al calcio |
|---|---|---|---|
| prima | 1,93-1,94 u | 0,8-1,0 u | 0,45-0,82 u |
| ora | 0-0,04 u | 3,3-3,5 u | 0,43-0,51 u |

## Non fatto
- Le punizioni battute dai compagni e dagli avversari non passano da qui.
- Il tocco corto usa lo stesso gesto di tiro in corsa.

## Dopo la prima consegna sul ramo: controlli vicini
- **Punizione respinta** (`barriera-respinge-2955`): a 30 fotogrammi al secondo l'arco si chiudeva col pallone 0,72 u prima della gamba dell'uomo di barriera. Vale la regola del giro 750: un fotogramma in più, fino al punto deciso. Ora 0,14 e 0,32 u. Esito invariato.
- Prove adeguate, non il gioco: `barriera-tempo-2367` e `punizione-larga-2494` filmavano 2,6 s e il calcio arriva 1,1 s dopo (ora 4,2 e 3,7 s); in `punizione-larga-2494` il braccio rosso si confronta col verde (almeno 8 gradi in più); in `consegna-1861` l'avanzamento minimo passa da 6,5 a 5,5 u, perché prima ci stavano dentro 1,9 u di pallone trascinato indietro (braccio rosso 1,1 e 2,0 u).
- `punizione-1272` era rosso solo con altre prove accanto: verde due volte su due da solo.
- `rigore-area-3210`: sul runner lento la lettura durava 10 fotogrammi (ne servono 12). Ora la sonda sceglie solo dopo 16 fotogrammi letti. Verde e rosso ok.
- Restano rossi: `cross-piazzato-2137` (a fine scena l'eroe è fuori quadro anche senza questo giro) e `abbraccio-2676` (la scena forzata ora ha tre compagni invece di due, e uno tiene la mano a 0,45 u dal corpo; senza questo giro è verde).
