# Giri 2958-2959 · PO-3185/3186 · Niente frenate in un istante

**Nota di versione:** quando si tira o si crossa di corsa il rallentatore entra a poco a poco, senza che il giocatore sembri inchiodarsi; il pallone rubato dall'eroe rotola e lui lo raggiunge di corsa.

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni.»

**2959, difetto misurato (partite vere, semi 891 azione 7 e 893 azione 4, circa 20 casi su 30 partite).** Alla partenza del gesto l'eroe passava da 9,2 a 2,4-3 u/s in un fotogramma e il pallone da 9,2 a 0 e poi a 4.
**Causa (src/12).** Non era il giocatore: il rallentatore dell'esito passava da 1 a 0,28 di colpo quando finiva la corsa. In più, in quel fotogramma nessuno guidava il pallone.
**Correzione.** Dalla corsa si scende al rallentatore in 0,45 s; il pallone continua a rotolare e arriva appena prima del piede. Rosso `__CPM_NO_G2959`.
**Dopo:** calo massimo del rallentatore 0,06 a fotogramma (prima 0,69), pallone mai fermo prima del calcio; l'azione dura circa 0,1 s in meno.

**2958, difetto misurato (seme 892 azione 2 «Chiusura immediata»).** Dopo il tocco il pallone passava da 9,3 a 0 u/s e tornava da solo verso l'eroe a 6 u/s.
**Correzione.** Il pallone rotola e rallenta, l'eroe lo raggiunge. Rosso `__CPM_NO_G2958`. **Dopo:** calo massimo 1,9 u/s a fotogramma (prima 9,3).

**Guardiano** `npm run passo-continuo-2958` (verde e rosso, circa 4 minuti).

**Insieme:** nel gol il pallone poteva fermarsi in rete a 3,40 u dal centro, 5 cm oltre il limite del gioco (3,35): riportato dentro (giro 2930, controllo `rete-252`).

**Esiti e probabilità non cambiano.**

**Video:** `giri/giro2958/prima-dopo.mp4`.
