# Giro 3689 · PO-3916 — con 2-3 GB il gala non si perde alla cena del presidente

**Richiesta (Antonio 28/12):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

**Difetto.** A campionato finito la Home ha insieme la cena del presidente e «Chiudi la stagione», che apre il gala. Con 2-3 GB c'è posto per una sola scena in attesa: toccata la cena, il gala già pronto si buttava e ricominciava da capo a cena finita.

**Correzione (`src/16`, `_cena3689` dentro `_segue3656`).** Il gala già pronto resta in attesa mentre si guarda la cena (una scena davanti e una dietro, come firma e visite); se era ancora in fila si monta sotto la cena da quando questa si vede. Da 4 GB in su non cambia niente. Rosso `__CPM_NO_G3689`.

**Misure (banco, CPU x2, 2 GB dichiarati).** Chiusa la cena il gala è già pronto nei due casi; col rosso in tutti e due ricomincia da capo (sul banco il gala si prepara in 6-7 s). **Limite:** la cena stessa, se il posto l'aveva preso il gala, si apre ancora fredda. Telefono vero non misurato.

**Guardiano.** `npm run cena-gala-3689` (caso di `due-scene-3678.mjs`): G gala pronto prima della cena, M gala in fila al tocco. Rosso: cadono G e M.

**Girati sulla build finale (3687+3688+3689):** cena-gala-3689, due-scene-3678, seguito-meta-3688, seguito-3659, pronta-3676, tocco-davanti-3687, pronta-3547, pronta-3545, poca-memoria-3658, design-system, test:logic, mappa-unica: verdi. Sulla build col solo 3687+3688: pronta-3498, pronta-3501, pronta-3548, posto-scelto-3578, calma-3657, pullman-3686 verdi (poca-memoria-3658 lì scaduta una volta a banco carico, verde rifatta). Con la prima stesura del 3687: scena-davanti-3576, pronta-3505, corpi-3549 verdi, non rigirati.
**presidente-2588, prova F:** rossa anche con i tre giri spenti. Contava come resto della cena la tela del gala che si prepara dietro la Home a campionato finito (giro 3466). Ora la sonda spegne quella preparazione e il conto torna a zero (prova F da sola). Le altre prove erano verdi.
**Non girati:** gate, partita-vera, sentinelle, career-critical (li fa il treno).
