# Rapporto · «Vai al prossimo momento» in pausa durante le scene 3D

Voce nuova: «Le scene 3D devono interrompere il vai al prossimo momento. Finita la scena, può riprendere.» (Antonio, 15/12 08:14).
Numero di giro e PO da assegnare dal treno.

## Causa
La corsa del tasto (src/18, giro 163) fa un passo ogni 0,32 s e si ferma solo su finestre note (`.cpm-velo150`, modali di
mercato, interviste...). Le scene 3D di src/16 (es. fila degli autografi, `data-cpm=autografi883`) non sono `cpm-velo150`:
sotto la scena la corsa viveva la settimana, sceglieva da sola e simulava le partite.

## Correzione (solo src/18)
- `_scena3dViva()`: una tela con dimensioni nel documento = scena 3D viva (in carriera ogni tela e' il renderer di una scena
  di src/16; la partita e' su un'altra schermata).
- Nel passo della corsa: con la scena viva non si conta il passo ne' il «nessun progresso"; le fermate gia' esistenti (mercato,
  chiamata, schermata cambiata...) restano valutate; poi `return` prima di ogni azione automatica. Finita/saltata la scena, il
  passo dopo riprende.
- Testimone `__CPM_PAUSA3D` {pausa, riprese} (solo banco). Rosso `__CPM_NO_GSCENA`.
- GAME_VERSION non toccata (la decide il treno).

## Misure
- `npm run scena-pausa` VERDE: A (tela finta) 19 tick in pausa, settimana ferma, corsa viva, ripresa alla rimozione;
  B (scena vera degli autografi) 31 campioni durante la scena, 0 avanzamenti, ripresa a scena finita.
- `CPM_ROSSO=1 npm run scena-pausa`: senza pausa la corsa fa i suoi passi sotto la scena in A e B (rosso distinto).
- Verdi: salta-163 (19/19), infortunato-naz-941, test:logic, save-compat (15/15), career-critical.
- Non girati: gate 14/14, partita-vera, design-system (nessuna modifica di motore o grafica).

## Limiti
- Le scene 2D di ripiego (senza WebGL) non mettono in pausa: la richiesta parla di scene 3D.
- Fra la decisione di aprire una scena e il suo montaggio (es. 400 ms degli autografi) la corsa puo' ancora fare un passo.
