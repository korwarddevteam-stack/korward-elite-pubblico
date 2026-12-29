# Giro 3593 · PO-3820 — La rincorsa del rigorista e l'impatto col pallone

Antonio, 29/12/2026: «La rincorsa dei rigoristi e l'impatto con il pallone non sono realistici».

## Le misure vere
| Grandezza | Valore | Fonte |
|---|---|---|
| Velocità d'arrivo | 3,31 ± 0,56 m/s | rassegna sistematica sul calcio di collo (adulti di alto livello) |
| Angolo d'arrivo | 30,3 ± 15,2° | PMC3761486 |
| Passi | 3-5 (rigore), 2-3 (laboratorio) | PMC3761486, PMC3786235 |
| Piede d'appoggio | 5-28 cm (33 sul rigore) di fianco, 5-10 cm dietro | PMC3786235, PMC3761486 |
| Partenza | lenta, accelera negli ultimi passi | totalfootballanalysis |

## Il difetto misurato (ossa disegnate, passo di scena 20 ms)
| | compagno, avversario, eroe nella serie | eroe, rigore giocato |
|---|---|---|
| Velocità massima del bacino | 6,1-6,8 m/s | 5,2 m/s |
| Da fermo al tocco | 0,6 s | 2,1 s |
| Angolo | 28°, ma dal lato sbagliato del piede | 4° (dritto) |
| Piede d'appoggio al tocco | scivola 25-31 cm | 26 cm DAVANTI al pallone |
| Dopo il calcio | corpo fermo di colpo | prosegue |

Causa: due macchine diverse (una curva a tempo per la serie, corsa + clip accelerata 1,73 volte per l'eroe), nessuna legata ai passi.

## La correzione
Una sola tabella (`_tab3593`, `_dove3593`, `_gambe3593` in src/12) costruita ALL'INDIETRO dal tocco: la clip del rigore va a velocità vera, il corpo
avanza quanto il piede a terra lo tiene fermo, la corsa parte da fermo e arriva alla velocità con cui comincia la clip, l'arrivo è una curva
dalla parte del piede d'appoggio. Un orologio solo per corpo e pallone: il pallone parte al tocco. Vale per eroe, compagni, avversari e mancini.
Probabilità ed esiti non cambiano. L'esito della serie finale arriva 1,13 s dopo rispetto a prima, quanto dura in più la rincorsa.

| Dopo | compagno | avversario | eroe nella serie | eroe, giocato | mancino |
|---|---|---|---|---|---|
| Velocità massima (m/s) | 3,6 | 3,5 | 3,85 | 3,5 | 3,5 |
| Da fermo al tocco (s) | 1,64 | 1,64 | 1,66 | 1,82 | 1,66 |
| Angolo | 21° | 21° | 21° | 21° | 21° |
| Piede d'appoggio che scivola | 0 | 0 | 0 | 0 | 0 |
| Punta d'appoggio: dietro / di fianco (m) | 0,12 / 0,43 | 0,12 / 0,42 | 0,27 / 0,40 | 0,26 / 0,36 | 0,26 / 0,37 |

Resta fuori: la punizione dei compagni (`pun926`) usa ancora la curva di prima.

## Le prove
- Nuovo `rincorsa-3593` (rosso `__CPM_NO_G3593`), sette misure su cinque casi. Ha trovato lui gli avversari che arrivavano girati: l'angolo scritto del corpo era mezzo giro su due assi.
- `rigore-rincorsa-3213`: corsa della radice da 3,5 a 2,6 u (il corpo si ferma dietro il pallone; rosso 1,0). `calcio-serie-1767`: la rincorsa si conta dal suo inizio nuovo (-0,85 s).
- `lotteria-191`: il tratto «fermo prima della rincorsa» comincia a -1,13 s; la prova ha mostrato che chi aspetta guardava 8° a lato del pallone: corretto nel gioco. Il braccio rosso C spegne anche la rincorsa unica (`__CPM_NO_G3593`): da fermo il corpo lo gira lei.
- `rigori-parata-1685`: 205 fotogrammi invece di 135 (il calcio arriva 1,13 s dopo); sul tiro centrale la presa oggi e' uguale nei due bracci anche con la rincorsa di prima, quindi li' il rosso si giudica dalla guardia del portiere.
- `gesto-177`: la clip a velocità vera tiene il picco per 3-4 fotogrammi; vale anche entro 4 fotogrammi se il piede va ancora al 90% del picco (misurato 93-95%). Il braccio rosso del 3270 spegne anche il 3593.
- Trappola: `rotation.y` di un corpo può dire l'angolo in un altro modo (x e z a mezzo giro). Il verso si legge dalla matrice.
