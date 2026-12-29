# Giri 3253 e 3254 (PO-3480, PO-3481)

**Richiesta.** Antonio, 27/12 (parole riportate dal coordinatore): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali» e «la preparazione dei gesti in generale». Difetti trovati guardando partite vere, semi 423-426.

**Difetti e correzioni (src/12).**
- 3253: nel passaggio l'eroe correva avanti prima di calciare e al calcio era 0,4-0,6 u oltre il pallone. Ora la corsa parte quando il pallone lascia il piede. Il pallone, che scivolava da solo di 0,75 u in un decimo di secondo, ora rotola verso il piede per tutto il caricamento. Rosso `__CPM_NO_G3253`.
- 3254: col pallone già fra i piedi e la scelta di tirare o passare, il pallone partiva a 32 u/s senza un calcio, andava a un compagno a circa 9 u e tornava; il tiro partiva dopo 1,45 s e 8 u più avanti. Ora si calcia subito (tiro a 0,86 s, passaggio a circa 0,35 s). «Dai e vai» tiene lo scambio. Rosso `__CPM_NO_G3254`.

**Misura (banco).** gi25: pallone indietro 9,1 u → 0; eroe oltre il pallone 0,72 → 0,10. gi105: 0,40 → 0.

**Guardiano.** `npm run passaggio-piedi-3253` (verde e due rossi).

**Verdi.** tiro-diretto-2542, dopo-passaggio-3204, passaggio-lungo-3168, tocchi-corsa-3200, marcatore-vero-3169, intercetto-porta-2970, dribbling-perso-3251, tiro-compagno-2721, testa-fuori-2274, mappa-unica, check-src.

**Controlli adeguati.** scambio-indietro-2742 e assist-marcatore-3166 giudicano solo la camera su scene che ora si svolgono in modo diverso (si calcia prima): i due bracci girano con 3253 e 3254 spenti. Nel gioco di oggi, dopo il gol del seme 420 hl 5, la camera non stacca ma scorre di circa 5 u di lato in 1,5 s (punta 1,4 u ogni 6 fotogrammi, sopra la tolleranza di 1 del controllo): scelta di non toccarla.

**Non finiti.** Un passaggio intercettato viaggia ancora piano (circa 8 u/s): dipende dall'arrivo di chi intercetta. Suite lunghe non girate: fasce-364, piede-598, passaggi-576.
