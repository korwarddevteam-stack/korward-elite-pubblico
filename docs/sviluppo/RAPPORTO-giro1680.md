# Giro 1680 · PO-1907 — Il tuffo para con le mani

Antonio, 23/12: «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri».
Questo blocco (1680-1689) prende solo le parate.

## Misura
25 parate filmate da vicino (corpi accesi, passo fisso di 1/60 s, due camere sul portiere). Difetti per frequenza:

| difetto | quante volte |
|---|---|
| nei tuffi le mani non toccano il pallone (0,86-2,25 u): rimbalza su bacino e ginocchia | 9 su 9 |
| dopo la presa comoda il pallone scende all'inguine, le mani restano al petto | 4 su 4 |
| nelle parate di riflesso il pallone batte sul corpo, mani a 0,5-0,8 u | 5 su 5 |
| portiere dritto prima del tiro, senza posizione d'attesa | rigori e punizioni |

## Causa del primo
1. Il tuffo portava il BACINO sul punto del pallone: le braccia distese finivano un metro oltre.
2. La clip, montata sulla direzione dello sguardo, stendeva il corpo verso il campo e non lungo la porta.
3. L'arco finiva 0,45 u dietro il portiere e il lato si leggeva dove la retta tagliava il suo piano: sui tiri quasi paralleli alla porta
   quel punto sta a metri dalla fine del volo (gi8: tuffo a z 8, fuori dai pali, pallone parato a z 1,8).

## Correzione (`src/12`, solo tuffo sulla parata, solo corpi accesi)
- l'arco finisce 0,5 u davanti al portiere, lato e distanza si leggono dove il pallone arriva;
- il corpo si ferma 1,2 u prima del pallone e si gira di lato durante lo stacco;
- l'attimo della clip al contatto dipende dalla quota del pallone (alto = braccia in salita, raso = quasi a terra);
- nell'ultimo quarto del volo le due mani vanno sul punto d'arrivo (IK a due ossa), poi tornano alla clip in 0,35 s.

Esito, probabilità, durata e bersaglio di lato non cambiano.

## Risultato
Filmate di nuovo, distanza minima mano-centro del pallone: gi3 0,13 · gi53 0,12 · gi67 0,28 · gi81 (punizione) 0,38 · gi100 0,25 · gi165 0,16 u.
Strisce prima e dopo: `giri/giro1680/` nei file del progetto.

## Guardiano
`npm run mani-parata-1680` (~3,5 min, 4 scene): verde ogni tuffo <= 0,55 u e mediana <= 0,42; rosso `__CPM_NO_G1680` mediana >= 0,7.
Meno di 3 tuffi giudicati = rosso.

## Non verificato
Il rigore: nella scena filmata (gi58) il motore ha scelto il riflesso, non il tuffo. Telefono vero: non provato.

## Controlli rifatti
Verdi: gk-dive-sync, tuffo-719, portiere-1232, corpi-portiere-1411, parata-1270, portiere-295, portiere-410 (braccio verde).
Tre controlli misuravano il corpo dove ora ci sono le mani, e sono stati adeguati nella definizione, non nelle soglie:
- `misura-410`: il contatto vale anche quando l'arco finisce entro 0,9 u dal piano del portiere (ora il pallone si ferma sulle mani).
- `parata-258`: la distesa del corpo si misura sul tragitto meno il braccio (1,2 u). Poi verde 4 su 4.
- `portiere-1200`: il rosso spegne anche il 1680 e conta solo i tuffi. Il braccio VERDE e' rosso anche senza il 1680: un solo fotogramma
  in cui il bacino salta di 1 u (seme 1234, scena 5), 0,99 u col gioco di prima e 1,84 col 1680. Difetto vero, preesistente, da riparare a parte.
`portiere-702` e' scaduto per tempo nel braccio rosso; nel verde 1 parata su un PASSAGGIO (seme 55) col pallone attraverso il portiere:
il 1680 non tocca quella famiglia (solo tiro, testa, rigore, punizione).
