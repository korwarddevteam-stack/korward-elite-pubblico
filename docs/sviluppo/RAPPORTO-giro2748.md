# Giro 2748 · PO-2975: conduzione palla al piede a passo d'uomo

**Nota di versione:** quando il tuo giocatore porta palla e tira corre a velocità umana e accorcia gli ultimi passi prima del tiro, senza scatti da 45 km/h e frenate improvvise.

- Da dove viene: caccia larga al pallone su partite mai usate (semi 811, 814, 816), 4 azioni su 4 di «Conduci palla al piede e tira».
- Misura prima: velocità 9 u/s, poi 12 u/s (45 km/h) alla fine; il tiro la riportava a 2,9 u/s in un decimo e mezzo.
- Causa: il punto del copione è 24 u più avanti; oltre 6 u di ritardo l'eroe passava alla rincorsa a 13 u/s.
- Correzione (src/12, rosso `__CPM_NO_G2748`): in BALL_CARRY il passo resta 9,2 u/s e nell'ultimo mezzo secondo cala fino a 5; il tiro parte da dove l'eroe è arrivato davvero.
- Misura dopo: massima 9,1 u/s, poi 8,4 · 6,9 · 5,9 · 4,8 fino al tiro. Il tiro parte 1-2 u più indietro. Esiti, probabilità e durata non cambiano.
- Guardiano: `npm run conduzione-2748` (verde e rosso, due partite vere).
- Nel giro 2747 il raccoglitore del pallone vagante riprende la partenza pronta di prima (raccolta-1496), col tetto di 11 u/s (prima 13): a 9,6 il pallone respinto dal portiere restava solo troppo a lungo (respinta-1686).
- Video: `giri/giro2748/prima-dopo.mp4`.
