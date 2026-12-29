# Giro 3564 · PO-3791: sul colpo di testa del compagno il portiere si tuffa in tempo e dalla parte giusta

**Da dove nasce.** La prova `portiere-715` era rossa sul computer lento di GitHub nell'azione 165 («in piedi al contatto»).

**Misura** (azione 165, 6 pagine, un campione per fotogramma): incornata a gol da 13 m, il pallone impiega 0,9 s ad arrivare al portiere.

| | prima | ora |
|---|---|---|
| clip del tuffo quando il pallone lo supera (in volo fra 0,8 e 1,25 s) | 1,35-1,75 s: già a terra; 1 volta su 6 a 0,75 s: ancora in piedi | 1,01-1,10 s: in volo |
| lato del tuffo | spesso opposto (da z -1,7 a -0,4 col pallone a -2,7) | dalla parte del pallone |
| distanza del pallone dal corpo | 0,2-2,1 u | 1,6-1,75 u |

**Cause.**
1. Il pallone entrava a meno di un metro dal portiere: per non farselo passare attraverso si buttava dall'altra parte, o lo guardava passare in piedi.
2. Senza arco la distesa seguiva un orologio suo (finita in 0,65 s) e non il pallone.
3. A metà distesa la clip si staccava dal pallone e finiva in 0,25 s fissi.

**Correzione** (`src/12-three-match-view.jsx`, solo gol di testa del compagno su cross): il punto del gol, sempre dentro i pali, fa passare il pallone ad almeno 2 u dal portiere quando la porta lo permette; il tuffo va da quella parte, battuto di un braccio; distesa e clip seguono la strada del pallone fino in fondo. Esito e probabilità non cambiano.

**Rosso:** `__CPM_NO_G3564`. **Guardiano:** `portiere-715`, con due controlli in più: non ancora a terra al passaggio (clip al massimo 1,3 s) e mai dalla parte opposta.

## Giro 3565 (PO-3792): il gol col tiro a giro non attraversa il petto del portiere
Rosso `__CPM_NO_G3565`, guardiano `guanti-gol-3137`. La regola del 3137 sceglieva una volta sola da che parte scostare il corpo;
sul tiro a giro il pallone poi cambia parte e il corpo veniva spinto dentro al pallone (gi98 seme 7: 0,25 u). Ora la parte si rivede
finche' lo scarto e' piccolo: 0,61 u.

## Giro 3566 (PO-3793): sul tiro fuori il portiere vicino si ferma accanto al pallone
Rosso `__CPM_NO_G3566`, guardiano `tiro-portiere-1621`. Col portiere a 2,6 u dal tiratore il riflesso sul posto (`gk_block`, giro 229)
andava proprio dove passa il pallone e il tiro fuori lo attraversava: 0,13 u (pallonetto) e 0,65 u (uno contro uno) dal corpo.
Ora si ferma ad almeno 0,95 u, dalla sua parte: 0,97 e 0,96. Il tuffo vero si ricalcola al calcio, non al caricamento.

## Prove riparate
| prova | perche' era rossa | cosa cambia |
|---|---|---|
| guanti-gol-3137 | scene spostate dal giro 3512 | gi11 e gi98, semi 3 e 7 |
| portiere-lato-2867 | idem | sequenza provocata gi46, 3, 46, 97 |
| portiere-702 | idem: il braccio rosso non mostrava piu' il difetto | zona di partenza di prima nei due bracci |
| tiro-portiere-1621 | idem, piu' il difetto vero del 3566 | zona di prima, niente deviazione del difensore (il portiere spostato dalla prova finiva su di lui) |

## Giro 3567 (PO-3794): due prove che su GitHub non riuscivano a misurare (solo prove)
- `gesture-window` («sonda cieca»): aspettava secondi veri, e quattro delle otto scene di passaggio oggi sono tiri (triangoli, combinazioni).
  Ora aspetta secondi di scena, usa otto passaggi veri e confronta la durata di ognuno con la sua distanza (verde 3 corse su 3; rosso `__CPM_NO512`, giocato insieme).
- `tiri-367` (due tiri «non giudicati»): la rete d'attesa all'avvio era di 60 s veri, sul runner coi corpi in caricamento non bastava: 180 s.

## Giro 3568 (PO-3795): quattro prove dei portieri che non vedevano piu' il difetto (solo prove, un gancio di banco nel gioco)
Il gioco era sano nelle quattro: il braccio verde passava, il rosso non mostrava piu' il difetto perche' la partita o la scena oggi prende un'altra strada.
| prova | prima | adesso |
|---|---|---|
| tuffo-salto-2001 | partita vera, 0,147 nei due bracci, 572 s | scena gi55 col gancio `__CPM_ARR2001` (l'arco finisce a meta' distesa, uguale nei due bracci): verde 0,117, rosso 0,634 s di clip per fotogramma, 62 s |
| tuffo-braccio-2000 | gi55 senza piu' salti | in piu' il peso delle mani provocato sul braccio vero: verde 11 gradi per fotogramma, rosso 106 |
| portiere-fluido-2268 | rosso C su gi70 a 16 gradi (parte da piu' lontano dal 3512) | C del rosso su gi1 e gi6 |
| tuffo-740 | il rosso si fermava a 6 tiri, col difetto visto una volta | il rosso continua finche' il difetto si e' visto |

Rifatte e verdi senza cambiare niente: terra-2407, calcio-serie-1767, parata-cross-2658, rigore-camera-1244, mira-rigori-1768, presa-1597, tuffo-719, punizione-926, punizione-1129.
- `tiri-367`: su GitHub due pagine ferme per 180 s («non giudicato»); una pagina ferma ora si rifa' una volta, dichiarandolo, poi e' rossa.

## Giro 3589 (PO-3816): due prove che cambiavano esito da una volta all'altra (solo prove)
- `portiere-fluido-2268`: la scelta scattava ogni 0,35 s veri, quindi in un punto diverso della scena; ora a un fotogramma fisso.
- `fuori-712`: sul banco senza disegno sincrono due battiti nello stesso compito leggevano la posizione tenuta dal giro 2200; spento nei due bracci. Verde 0 differenze, rosso 352.

## Giro 3590 (PO-3817): sul tiro fuori il portiere non fa piu' il passo verso il pallone (rosso __CPM_NO_G3590)
- Causa: quando al caricamento il pallone passa a 1,2 u o piu' dal portiere, il riflesso del giro 223 gli da' un passo di 0,3 u verso il pallone; al calcio il pallone passa piu' vicino (0,92 u) e il giro 3566 correggeva solo gli altri due gesti. Misurato: 0,84 u prima, 0,98 u dopo (su GitHub 0,79). Guardiano `tiro-portiere-1621`, scena «pallonetto-soglia» coi due bracci.
- `tiro-specchio-2930`: ogni scena partiva da dove il pallone era finito nella scena prima (anche dalla rete, a 2,6 u dalla linea): svolte di 40-87 gradi che non erano del tiro. Ora parte da un punto fisso della sua zona, con pallone fermo. Due giri su due verdi (mediana 4,4 e 2,9 gradi contro 30,9 e 24,8 del rosso). gi74 da sola: 21 tiri, svolta massima 8,7 gradi.

## Giro 3591 (PO-3818): il cucchiaio parato resta in mano al portiere (rosso __CPM_NO_G3591)
- Visto nei filmati: la riga dice «Il portiere NON si muove! Legge il cucchiaio e raccoglie il pallone», ma il pallone gli cadeva davanti e rotolava. Causa: la presa comoda del giro 2112 riconosceva solo «comodo» e «parata facile». Guardiano `presa-2112`, caso «cucchiaio» col tasto vero: verde 0,43 u dal portiere e quota 1,07 fino alla fine, rosso 2,57 u e quota 0,22.
- `tiri-367`: su un tiro molto obliquo (gi17 a giro) l'arrivo si leggeva a x 48,5 ma il bersaglio sta a 49: 1,67 m di scarto erano della misura. Ora il bersaglio si riporta sulla stessa x lungo la retta del tiro; soglia uguale (0,35 m). Verde e rosso sul banco.

## Giro 3592 (PO-3819): «Legno!» solo quando il pallone ha preso il legno (rosso __CPM_NO_G3592)
- Visto nei filmati: rigore calciato alto col titolo «Legno!» sopra «Alta! La potenza c'era, la mira no», e rigore sul palo col titolo «Fallito» sopra «Sul legno! Il portiere era battuto». Causa: il titolo guardava se `woodwork` era pieno, ma quel campo porta anche «alto» e resta vuoto quando la frase non nomina palo o traversa. Guardiano `tabellone-piazzato-3301`, parte «titoli».
- Filmati anche 4 punizioni (due gol, una parata, un palo) e altri 3 rigori: nessun altro difetto visibile.
- `tiro-portiere-1621`: la scena «soglia» misurava la distanza, che dipende anche da quanto il pallone passa gia' vicino al calcio (GitHub 0,90 u contro 0,93 richiesti). Ora misura il passo di lato del portiere dal calcio al passaggio: 0 u col verde, 0,18 u col rosso (soglie 0,05 e 0,1).
