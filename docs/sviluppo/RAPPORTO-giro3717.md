# Giro 3717 · PO-3944 · La scena pronta si apre nella misura in cui è stata preparata

Antonio, 28/12: «Mi raccomando, all'ottimizzazione 3D, altrimenti i player si annoiano». Partenza: la visita medica che resta lenta quando si salta subito la firma.

**Causa.** Dentro il gioco le schermate sono ingrandite (zoom 1,12 su `.cpm-scroll`), mentre la scena in attesa sta fuori, senza zoom: si preparava a 384x758 e si apriva a 343x677. Al tocco ogni scena pronta rifaceva tela e inquadratura. La firma in più vive in una fascia bassa (343x461) e si preparava a tutto schermo.

**Correzione** (src/16). `preparaScena3441` dà a chi aspetta lo stesso zoom di chi si apre (`_zoom3717`); la firma ha il suo riquadro (`_MIS3717`).

**Misura** (banco, CPU x2, volti e abiti già su disco, firma saltata dopo 1 s, bracci alternati 2+2):
- offerta letta 2-3 s: blocco più lungo all'apertura delle visite 2,31 · 2,39 → 1,82 · 1,66 s. Attesa totale 2,8 · 2,9 → 2,3 · 3,0 s: dentro la variabilità, non è un guadagno dimostrato;
- offerta letta 8 s: 0,4-0,6 s in tutti e due i bracci.

I 4-5,5 s segnati in precedenza erano della prima volta assoluta, con volti e abiti da creare: il banco tiene quei dischi spenti se la sonda non li accende (`__CPM_DISCO502`, `__CPM_DISCO3034`). Circa metà di quel tempo è inoltre la scheda grafica simulata, che ferma la pagina mentre compila. Telefono vero non confermato.

**Rosso** `__CPM_NO_G3717`. **Guardiano** `npm run misura-3717`.

**Aperto.** Il pullman del ritiro si prepara a 343x424 e si apre a 343x235: l'altezza dipende dal foglio d'apertura e in Home non si conosce ancora.
