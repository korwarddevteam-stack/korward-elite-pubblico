# Giro 1804 · PO-2031 · Sul tiro l'eroe resta nel quadro

Voce nuova: rosso di `camera-241` su gi77 «Deviazione rasoterra» finita sul palo (decisione PO-506 «Sì, eroe sempre in quadro»).

**Causa**: lo zoom del giro 1703 (stesso autore). Quando eroe, pallone e porta non stanno insieme nemmeno all'apertura massima (1,4 volte), il riquadro veniva centrato lo stesso
e l'eroe usciva dal quadro proprio durante il tocco. Con `__CPM_NO_G1703` l'eroe restava dentro. In piu', con un palo dietro la camera restava viva una correzione vecchia.

**Correzione** (rosso `__CPM_NO_G1804`, src/12): se non ci sta tutto, il centro si sposta finche' l'eroe intero e' dentro; ad uscire e' la porta. Con un palo dietro la camera la correzione si scioglie.

**Misura** (25 situazioni di tiro, primi 3 s dell'esito, fotogrammi da 33 ms con l'eroe tagliato, prima → dopo):
tiro sul palo gi40 17 → 0 · gi44 6 → 0 · gi55 38 → 0 · gi77 34 → 0, le altre 21 sempre 0.
Gol gi40 16 → 0 · gi55 53 → 5 · gi77 23 → 0 · gi109 28 → 1; le altre da 0 a 2, uguali o migliori.

**Limiti**: in questi casi la porta puo' uscire dal quadro per un tratto del volo. gi40 e gi109 dipendono dalla scena giocata prima: nel guardiano il loro braccio rosso non cadeva, quindi non ci sono.

**Controlli**: `quadro-tiro-1804` (verde + rosso, circa 40 secondi). Gli altri esiti sono nel messaggio al treno. Fluidita' su scheda grafica vera non misurabile qui.
