# Giro 3858 · PO-4085 — Rimessa, cross fuori, colpi di testa, ombre

| Prova rossa | Causa | Correzione |
|---|---|---|
| `buildup-sync` (gi83) | **Difetto vero**: chi sceglie col pallone della rimessa in volo lo vede saltare avanti di 2,8 u in un fotogramma. Dal giro 3634 la rimessa passa da 13 a 19 u/s, e il tempo già trascorso contava come se fosse sempre andata a 19. | Il tempo trascorso si riscala: il pallone riparte da dov'è. Passo massimo 0,91 u (prima 2,81). |
| `buildup-sync` (gi83), «palla 13,9 u, eroe 0,8» | Prova: contava come conduzione il volo della rimessa, mentre la sequenza aspetta. | L'anello porta `rim`; quei fotogrammi non si giudicano e la registrazione dura 2,6 s in più. |
| `cross-218` (parte 3D, «x n.d.») | Prova: 40 s d'orologio dal via; su una macchina lenta il cross non era ancora partito. | Aspetta il cross (tetto 150 s), poi 25 s per l'arrivo. Soglie uguali. |
| `testa-419` | Prova: scattava «Troppo tardi» prima del contatto. | Gancio `__CPM_NO_ESIT2112`, fase stampata, una ripetizione dichiarata se il contatto manca. |
| `ombre-2112` | Prova: una lettura sola dello scurimento, che balla fra 0,08 e 0,16. | Mediana di cinque letture, tutte stampate. Soglia uguale. |

Rosso `__CPM_NO_G3858`, guardiano `npm run rimessa-volo-3858` (verde 0,91 u · rosso 2,81 u).
Esiti, probabilità e regole del gioco non cambiano.
