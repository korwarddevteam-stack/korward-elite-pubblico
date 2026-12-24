# Giro 2084 · PO-2311 · il pallone sempre in vista quando passi a un compagno

Voce nuova: «Dopo il tuo passaggio la camera tiene il pallone nel quadro fino in porta».

**Misura.** 20 assist riusciti forzati a passo fisso (384x758, corpi accesi). In 5 (gi122 due scelte, gi27, gi28, gi29) il pallone restava fuori dal quadro 2-4 s dentro lo stacco sul compagno (giro 1807), anche mentre entrava in porta.

| Causa | Correzione (src/12, rosso `__CPM_NO_G2084`) |
|---|---|
| Lo stacco partiva appena il pallone lasciava l'eroe, a 25 u dal compagno | parte quando il pallone e' a meno di 16 u dal compagno (al piu' 1,2 s dopo) |
| Alla seconda consegna (`cross_goal`) la camera saltava sull'uomo che la doveva attaccare, anche a 20-30 u dal pallone | ci va solo se e' a meno di 6 u; il soggetto diventa il pallone, fino in rete |
| Ricevuto il pallone, lo sguardo seguiva solo l'uomo | l'ultima parola e' del pallone |
| Compagno a ridosso della linea di fondo fuori dal quadro (gi25) | il tetto a x 42 vale per la camera, non per lo sguardo |

Nei finali (giro 2082) il corridoio vicino alla camera e' piu' largo di 0,25 u: dopo l'unione di main occasione-2082 era rosso (15-17 fotogrammi contro 14), mezzo corpo restava sul bordo. Ora 6-9.

**Guardiano** `npm run pallone-vista-2084` (~80 s): fotogrammi col pallone fuori vista, verde 41-43, rosso 161-164 (corse finali 2 su 2). Il residuo e' il pallone che arriva da dietro la camera, meno di un secondo.

**Non curato qui:** su gi28, gi29, gi122 il gol della seconda consegna entra senza che nessuno tocchi il pallone (l'uomo e' a 9-28 u). Segnalato al thread delle conclusioni dei compagni.

**Rigirati verdi:** compagno-1807, vista-compagno-2083, ritmo-1979 (dopo l'ultima modifica); occasione-2082, finale-1801, fallita-1803, intervento-1800, contrasto-1978, difesa-persa-1975, festa-libera-1806, cross-finale-1802, test:logic, mappa-unica. Gate completo non girato da qui (lo copre il treno).
