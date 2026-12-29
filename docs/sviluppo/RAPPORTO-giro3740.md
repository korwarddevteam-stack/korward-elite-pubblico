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
| `dist-web`, x4, robot: fermo piu' lungo nella preparazione/apertura della sala (una corsa per parte) | 5762 ms | 1134 ms |
| banco, x2, livello 3 (quattro corpi): lavoro in un colpo | 2558-2894 ms | 504-566 ms |
| banco, x2, livello 1 (due corpi) | 1973-2174 ms | 466-586 ms |

Tempo totale per avere la sala pronta: invariato (25-26 s sul banco, bracci alternati). Telefono vero non misurato.

## Guardiano
`npm run prep-3740 [-- 1|2|3]`, verde e rosso nella stessa corsa: P il pezzo piu' lungo sta entro meta' del braccio rosso; S trame dei vestiti uguali punto per punto e posa entro 0,015 (le due letture piu' vicine su 12: lo staff respira). Capelli esclusi: arrivano dopo, col volto.

## Restano
Pezzi da ~1,1 s a x4 nella stessa sala: rifinitura delle mani (`_maniSu1884`, `_gambale2012`) e primo fotogramma (`_maniFisio2607` 0,6 s, `_posaA3358` 0,3 s); `_maniche2014` si paga una volta sola (3639).
