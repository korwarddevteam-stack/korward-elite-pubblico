# Giro 3648 (PO-3875) · Mentre l'eroe stacca di testa nessun compagno gli passa dentro

**Richiesta** (Antonio, riportata dal coordinatore il 27/12): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali».

**Difetto.** Partita vera, seme 576 hl 2 («Testa piazzata all'angolo»): un compagno in corsa verso la porta passava attraverso l'eroe proprio nello stacco (0,52-0,59 u fra i corpi disegnati).

**Causa.** Le regole che tengono i compagni al largo (3255, 3402, 3647) valgono col pallone al piede o gia' calciato: col pallone alto in arrivo non ce n'era nessuna.

**Correzione** (`src/12`, blocco 3255, rosso `__CPM_NO_G3648`). Su colpo di testa e tiro al volo, finche' il pallone non e' partito, i compagni girano a 1,9 u dall'eroe. Gli avversari non cambiano: il duello aereo resta.

**Misura.** Distanza minima fra 0,5 e 1,6 s: 1,73-1,76 u (prima 0,52-0,59). Riguardata anche con la camera del gioco.

**Guardiano.** `compagno-testa-3648`, verde + rosso, 3 volte su 3.

**Verdi.** stacco-testa-3201, corsa-testa-3264, frustata-testa-3296, molla-testa-3346, testa-murata-2933, volee-incontro-3583, murato-guarda-3646, compagno-cross-3582, angolo-eroe-3165, testa-insegue-3631, compagno-tiro-3647, pallone-testa-3292, molla-compagno-3484, compagno-largo-3379, mappa-unica, test:logic.

**Adeguato.** compagno-cede-3402: il braccio rosso era salito a 1,11-1,16 u (limite 1,1). Verde piu' severo (1,35 invece di 1,2), rosso 1,25.

**Non girati.** Gate completo, partita-vera, career-critical, testa-342, testa-419, angolo-117 (lunghi).
