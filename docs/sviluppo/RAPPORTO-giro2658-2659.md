# Giri 2658-2659 (PO-2885, PO-2886): il primo piano della parata tiene il portiere nel quadro

Antonio, 23/12: «le parate dei portieri» irreali; 25/12: «ora concentriamoci sul realismo, la fluidità dei movimenti».

## Causa misurata
Il primo piano stretto della parata (giro 948, ottica 17 gradi) si mirava giusto, poi la camera del cross (giro 1281) riscriveva posizione e
sguardo lasciando l'ottica stretta: dopo un tiro del compagno il portiere usciva dal quadro.

## Correzione (src/12, rosso `__CPM_NO_G2658`)
Dopo la camera del cross la mira stretta si riapplica sulla posizione nuova. Solo camera: esiti, durate e gesti invariati.

## Misura
Guardiano `npm run parata-cross-2658`: 41 fotogrammi stretti, 0 col portiere fuori dal quadro; col rosso 25.

## Controlli riparati (2659)
- `parata-710`: la distesa si giudica sui soli tuffi (almeno 3, mediana almeno 1,5 u). Dal giro 1448 i tiri da meno di 4 u sono respinte col corpo,
  che si spostano di 0,5 u per scelta e abbassavano la mediana.
- `parata-948`: il braccio rosso spegne anche il 1807, che stringe la stessa parata.
- `cross-area-1281` e `respinta-lunga-2275` (rosso): girano col 2658 spento, giudicano la loro sola regola. cross-area: pallone nel quadro 77,6% col
  2658 acceso, 94,4% spento (soglia 90). E' un cambio voluto: nella parata il primo piano sta sul portiere, non sul pallone.
- `rigori-parata-1685`: i due bracci girano col raccordo delle braccia 2323 spento (1-2 cm di ritardo della mano: 0,43-0,44 contro 0,42).

Soglie invariate. Non provato sul telefono.
