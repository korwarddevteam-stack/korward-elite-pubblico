# Giro 1809 — il pallone si vede arrivare in porta

Voce nuova (PO-2036): highlights dell'eroe «WOW» (Antonio 23/12), solo camera.

**Misura.** 25 tiri forzati, 412 px, corpi accesi: su 8 il pallone usciva dal quadro per 3-10 fotogrammi (0,1-0,3 s) proprio
mentre arrivava in porta. L'ottica chiusa sull'eroe (giro 1703) inseguiva il pallone con un ritardo.

**Cambio** (src/12, dopo il blocco 1703). Si guarda il fotogramma disegnato: se il pallone passa 0,88 del quadro l'ottica si
apre quanto basta, mai oltre 1,35 volte, e poi si richiude piano. Il centro non si muove. Rosso `__CPM_NO_G1809`.

**Scartato, con misura:** allargare il tetto del riquadro 1703 e ignorare il palo dietro la camera: nessuna differenza.

**Dopo.** 8 tiri → 0 sopra 1 fotogramma sulle scene del guardiano; eroe mai tagliato; nessun salto nuovo dell'eroe nel quadro.
Resta fuori ambito: a scena finita, durante il passaggio al finale, il pallone puo' non essere nel quadro.

**Controlli.** `arrivo-tiro-1809` (verde + rosso), `quadro-tiro-1804`, `tiro-largo-1805`, `volo-1703`, `test:logic`, `mappa-unica` verdi.
Fluidita' su scheda grafica vera: non misurabile qui.
