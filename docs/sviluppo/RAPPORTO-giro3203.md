# Giri 3203 e 3204 · PO-3430 e PO-3431 — I cross e i passaggi dell'eroe

Richiesta (Antonio, riportata dal coordinatore, 27/12): «possono diventare ancora più naturali», «la preparazione dei gesti in generale».

**Difetti** (banco a passo fisso, dodici cross e otto passaggi; partite vere semi 826 e 423).
- Il rallentatore dell'esito (0,28) scattava mentre l'eroe preparava il calcio.
- Chi era già vicino al fondo camminava due secondi accanto al pallone prima di crossare.
- Dopo lo scambio col compagno restava quasi fermo sul pallone per 1,5 s.
- Nel cross a rientrare si vedeva il gesto del passaggio: il pallone partiva da solo davanti a un uomo fermo a braccia aperte.
- Finito il passaggio l'eroe si fermava in un fotogramma e guardava il resto dell'azione.

**Correzioni.**
- 3203 (src/11, src/12, rosso `__CPM_NO_G3203`): cross e passaggi partono a 0,8 della velocità; il tempo della corsa sulla fascia segue la strada da fare; ricevuto il ritorno l'eroe crossa quasi di prima; il cross a rientrare usa il gesto del cross con la rincorsa.
- 3204 (src/12, rosso `__CPM_NO_G3204`): dopo passaggio o cross l'eroe continua fino a 6 u in avanti rallentando (3,5 se fallito), mai oltre il limite dei 90.

Esiti e probabilità non cambiano. Nessuna azione dura di più.

**Misura.** Cross dal fondo: pallone via dopo 2,8 → 1,75 s. Cross dopo lo scambio: quasi fermo 1,5 → 0,2 s. Velocità del pallone appena partito 13-16 → 21-24 u/s. Dopo il passaggio: fermo 0,9-1,2 → 0 s nei 1,2 s seguenti.

**Guardiani** `npm run cross-corsa-3203` e `npm run dopo-passaggio-3204` (circa 2 minuti l'uno, due bracci).

**Verdi col 3203:** cross-presa-3029, cross-lungo-3028, cross-tocca-2128, cross-vicino-1808, cross-area-1281, rincorsa-144, ricevente-cross-3121, cross-vuoto-2782, marcatore-rete-3155, gesto-vocabolario, giro-cross-2277, fascia-dietro-3157, fasce-364 (braccio verde, 14 cross su 14; il rosso interrotto per tempo).
**Verdi con tutti e due:** scambio-indietro-2742, passaggio-lungo-3168, assist-marcatore-3166, intercetto-porta-2970, gol-compagno-2779, tiro-compagno-2721, marcatore-vero-3169, parato-porta-3159, secondo-palo-2780, porta-cross-2744, mappa-unica.

**Controlli adeguati.** cross-finale-1802 gira col 3203 spento (vicino al fondo si crossa un secondo prima, i suoi 135 fotogrammi sono tarati sul tempo di prima). passo-continuo-2958 gira con 3202 e 3203 spenti (il suo rosso si vede solo col rallentatore di prima).

**Rossi non di questi giri** (identici con `__CPM_NO_G3203`): cross-basso-2144 (la scena del suo seme non c'è più), passaggio-1893 (nessun gesto «pass» nelle tre scene).

**Non finiti per tempo:** passaggi-576, passaggi-2391.
