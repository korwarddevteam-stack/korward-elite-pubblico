# Giro 1674 · PO-1901 — Cartelloni che si leggono interi

Richiesta di Antonio (23/12): «Migliora la grafica degli stadi».

**Causa misurata:** tre file di scritte una davanti all'altra. La striscia LED a terra copriva il motto degli 11 cartelloni dei lati lunghi;
cartelloni e nastro coprivano la metà bassa della fascia sul muretto (il nome della competizione usciva tagliato in orizzontale). Le trame
erano a mezza risoluzione e senza mipmap; un nome lungo era troncato a 8 lettere.

**Ora:** nei lati lunghi nome e motto stanno sopra la striscia LED; fascia del muretto a una riga, sopra i cartelloni, senza ripetere il nome dove
c'è già il nastro; striscia LED leggibile e continua sul lato senza panchine; trame 640×100 con mipmap; negli angoli spariti i blocchi granata
senza scritta; al centro dietro la porta il marchio che la squadra di casa ha sulla maglia (`sponsorMaglia1090`, di fantasia).

**Guardiano:** `npm run cartelloni-1674`, rosso `__CPM_NO_G1674`: 4 impianti, 40 raggi ciascuno, 0 coperti; trame di bordo campo 2,2 → 7,7 MB.
Verdi: led-2112, nastro-835, tunnel-285, tunnel-1055, stadi-071, cielo-1673, tribune-1672, test:logic, mappa-unica.

**Costo dei giri 1670-1674 insieme** (uniti in prova al ramo del budget-1631, base 7.999.667, CPU ×4, corpi accesi): giorno e notte sotto i tetti.
Pioggia gi50: una corsa sopra (JS 54,8 ms contro 53,2), rifatta tre volte accesi/spenti alternati: 42,3 · 50,7 · 44,7 contro 42,7 · 40,6 · 47,1,
quindi dentro il rumore e sotto il tetto. Trame totali 122,6 → 127 MB. Senza scheda grafica (disegno via software) il passo del fotogramma è circa
il 7-8 % più lungo (78 → 85 ms). Sui telefoni lenti `effetto1632('caro')`, quando c'è, spegne il dettaglio delle gradinate.
**Non girato:** sentinelle, gate, tunnel-245, telefono vero.
