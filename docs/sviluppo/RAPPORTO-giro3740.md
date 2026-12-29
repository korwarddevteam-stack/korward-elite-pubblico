# Giro 3740 · PO-3967 — la sala del preparatore atletico si prepara a pezzi

Antonio, 29/12: «ora spingi sul gioco!» (velocita' e caricamento delle schermate).

## Sintomo e causa
Giocatore automatico su `dist-web`, processore x4, 4 minuti, salvataggio carriera-2483: un fermo solo di **5762 ms** nella Home, mentre dietro si preparava la sala del preparatore atletico (dopo «Lo assumo»).
Il giro 3575 aveva messo a pezzi le scene dello staff con un ambiente loro (`AMB2576`); la sala della valutazione (preparatore, medico, analista) era rimasta fuori: `_scorri3575` vestiva eroe e staff in un colpo.

## Correzione
`StaffStage2576` (src/16): quella sala passa da `corpi3549`, la stessa strada delle altre: eroe e staff in un generatore, un passo ogni 16 ms finche' la scena e' nascosta; se il giocatore la apre a meta', finisce subito come prima. Ogni persona pronta prende la sua posa di riposo prima del passo dopo. Rosso `__CPM_NO_G3740`.

## Misure
| | prima | dopo |
|---|---|---|
| `dist-web`, x4, livello 3, ordine alternato (dopo, prima, prima, dopo): fermo piu' lungo della pagina | 5532 / 5094 ms | 1428 / 1033 ms |
| banco, x2, livello 3 (quattro corpi): lavoro in un colpo | 2558-2894 ms | 504-566 ms |
| banco, x2, livello 1 (due corpi) | 1973-2174 ms | 466-586 ms |

Tempo totale per avere la sala pronta: invariato (25-26 s sul banco, bracci alternati). Telefono vero non misurato.

## Guardiano
`npm run prep-3740 [-- 1|2|3]`, verde e rosso nella stessa corsa: P il pezzo piu' lungo sta entro meta' del braccio rosso; S trame dei vestiti uguali punto per punto e posa entro 0,015 (le due letture piu' vicine su 12: lo staff respira). Capelli esclusi: arrivano dopo, col volto.

## Controlli riparati
- `staff-2576`: rosso anche sulla main 812 («perdita forte: niente»). Davanti alla scena c'era un «momento che ricorderai» senza risposta: la scena aspettava, com'e' giusto. Il controllo ora risponde.
- `migrazione-194`: instabile sotto carico (due volte il 29/12). Leggeva il salvataggio dopo un tempo fisso, a recupero delle giornate ancora in corso. Ora aspetta `__CPM_REC1418`; verde tre volte su tre con tre copie insieme.
- `corpi-3549` parte F (festa) resta rossa: «pronte false/false» in tutti e due i bracci, gia' cosi' sulla 810. Le parti O e I sono verdi.

## Correzione al primo commit
Il messaggio del commit f8e3afa27 dice «5762 -> 1134 ms»: il 1134 NON e' di questa sala. Nella corsa del robot dopo la correzione la sala non si e' aperta e quel fermo era dell'infermeria. Vale la tabella qui sopra, misurata aprendo la stessa sala nei due bracci.

## Restano
In questa sala un pezzo da 1,0-1,4 s a x4 (quale passo sia non e' stato cercato). Nell'infermeria, stessa corsa del robot: 1125 ms (`_maniSu1884`, `_gambale2012`) e 1134 ms al primo fotogramma (`_maniFisio2607` 0,6 s, `_posaA3358` 0,3 s).

Aggiunta dopo la prima catena: a macchina carica (quattro prove insieme) la scena del mental coach si apre dopo 20 s e `staff-2576` smetteva di aspettare prima; ora aspetta l'evento fino a 75 s. Due copie insieme piu' le prove di memoria: verdi tutte e due. Nessun controllo e' stato allentato.

Seconda aggiunta: il treno ha trovato `prep-3740` rosso sulla posa (0,19 sulla persona 2). Riprodotto a CPU x4-x6: le sole ossa diverse erano collo e testa. Chi sta nella stanza guarda a volte il giocatore e a volte lo schermo, e il momento del cambio dipende dal numero interno del corpo (`Math.sin(t*0.9+g.av.id)`), che cambia a ogni apertura anche senza questo giro. Il controllo ora confronta tutte le altre ossa, legge le pose ogni 0,1 s appena la stanza si vede e guarda le trame dopo (prima le leggeva per prime e teneva ferma la pagina). La tolleranza non e' cambiata. Il gioco non e' stato toccato.
