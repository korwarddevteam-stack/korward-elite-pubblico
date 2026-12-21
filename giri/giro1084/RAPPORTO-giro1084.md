# Giro 1084 · PO-1314 (numero provvisorio) · Tiri sbagliati più credibili

Richiesta di Antonio (18/12): «I tiri molto spesso sono molto sbilenchi e poco credibili, tipo la tira lontanissimo dalla porta oppure in mano al portiere, rendi i tiri, seppur sbagliati, più credibili.»

## Esito: nessuna modifica al gioco, difetto non riprodotto sulla versione di oggi
Sulla 7.999.446 le due cose che descrivi non escono più in nessuna delle misure. Non tocco il codice senza un difetto riprodotto (regola «No Blind Fix»).

## Misure
1. **Tiri fuori, partite vere** (`partite-367.mjs`, 4 partite, semi 7 · 2021 · 33 · 91): 16 conclusioni dell'eroe, 3 fuori, a **0,70-1,79 m dal palo**; nessun pallone che si ferma prima della linea.
2. **Tiri fuori, tutte le famiglie di scena** (`misura-367.mjs`, 23 scene, esito forzato «fuori»): mediana **0,80 m** dal palo, massimo **3,20 m** (colpo di testa gi7), 0 palloni corti.
3. **Parate, tutte le famiglie tranne il rigore** (`misura-1314.mjs`, nuova sonda, 20 scene, esito forzato «parato»):
   - distanza di lato fra bersaglio del tiro e portiere al momento del calcio: mediana **2,6 m**; solo **3 su 20 (15%)** tirati addosso al portiere (gi62, gi2, gi1);
   - all'arrivo il portiere c'è (mediana ~0,3 m di lato) perché si tuffa: è la parata, non il tiro «in mano».
4. **La tua foto del 18/12** (Monaco–Croydon, 28'): il pallone è sul fondo a pochi metri dal palo vicino al difensore 32, dentro l'intervallo misurato al punto 1-2.

## Scelta presa da solo (notte, regola delle 23-7)
Chiudo la voce senza modifica. Se ti capita di nuovo un tiro assurdo, una foto con minuto e partita mi basta per riprodurlo: con la scena precisa riapro il giro.

## Controlli
Nessun file del gioco cambiato: niente catena. Aggiunta solo la sonda `tests/visual/misura-1314.mjs` (non nominata da script npm → neutra per il treno, giro 328).
