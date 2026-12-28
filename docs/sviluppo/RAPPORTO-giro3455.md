# Giri 3455-3457 (PO-3682/3684): ritratto a tratti, salto senza attese inutili, pubblico disegnato più leggero

Mandato di Antonio, 28/12: «cerca di ottimizzare le prestazioni il più possibile! spingi spingi spingi!». Seguito dei giri 3445-3449.

## 3455 / PO-3682 · il ritaglio del ritratto
- Sintomo: poco dopo l'apertura della Home lo schermo restava fermo 256-304 ms (CPU x4).
- Causa misurata: `ritaglia2797` (src/17) toglieva lo sfondo e ammorbidiva i bordi del ritratto in un compito solo.
- Correzione: stesse operazioni nello stesso ordine, divise in tratti da circa 8 ms (`_aTratti3455`).
- Misura (CPU x3): tratto più lungo 15 ms contro 99; 12 immagini su 12 identiche punto per punto.
- Guardiano `npm run ritratto-tratti-3455`, rosso `__CPM_NO_G3455`.

## 3456 / PO-3683 · «Vai al prossimo momento»
- Misura: in una settimana del salto i calcoli sono circa 0,3 s; il resto erano attese fisse di 220 ms a passo. Servivano anche, senza dirlo, a lasciar arrivare ciò che la settimana apre in ritardo (offerta dopo 600 ms, momento di carriera dopo 450).
- Correzione (src/18): passo di 110 ms, e la settimana non cambia finché un'apertura annunciata (`setTimeout` di CareerApp fra 40 e 800 ms) non è arrivata. Salvataggio e preparazioni non si aspettano. «Nessun progresso» resta 14 passi e almeno 3 secondi.
- Difetto trovato per strada, già online: se la verifica del mister o un momento di carriera si apre mentre la settimana ha anche un impulso, la corsa resta per sempre «In pausa per una scena» senza niente da toccare tranne «Ferma il salto». L'impulso durante la corsa non si disegna e la finestra aspettava dietro di lui. Provocato aprendo la verifica 250 e 330 ms dopo la partenza: 4 volte su 4 sul codice di prima. Ora si chiude prima l'impulso, poi compare la domanda. È una causa possibile dei «salti bloccati»; sul telefono non è stato riprodotto. Lo controlla il punto D di `salto-2797`.
- Misura: una settimana 517-593 ms contro 930-933 (mediana di 11, banco a velocità piena); a CPU x2 769 contro circa 1000 ms, fermate comprese.
- Guardiano `npm run salto-attese-3456`: l'offerta di gennaio ferma il salto alla settimana 19; col passo corto senza attesa (`__CPM_ROTTO3456`) arriva alla 20 e la prova se ne accorge. Rosso `__CPM_NO_G3456`.

## 3457 / PO-3684 · il pubblico disegnato
- Causa misurata: la tribuna e lo stadio di sera (src/17) erano 648 e 756 cerchi separati. Il browser ne calcolava lo stile dentro il tocco: su «Continua» un solo calcolo da 473 ms (CPU x4, banco), 263 dei quali per i tre disegni.
- Correzione: le teste con lo stesso colore e la stessa trasparenza stanno in una forma sola (`teste3457`); non si toccano mai fra loro, quindi l'ordine non conta. Elementi 665 → 192-218 e 808 → 256-284.
- Misura: lo stesso calcolo scende a 160 ms (una corsa per braccio, con altre prove in corso sulla macchina).
- Aspetto: cambia solo il bordo sfumato delle teste, in meno dello 0,06% dei valori oltre 12 livelli su 255.
- Guardiano `npm run pubblico-3457`, rosso `__CPM_NO_G3457`.

## Controlli del salto
Verdi: salto-passo-3449, salta-163, salto-1060, neutro-2196, salto-660, salto-2797, quadro-2797, salto-attese-3456. Rosso momento-165b (2 punti su 22, «tasto spento» e finestra col velo in Primavera): identico su main 790 senza questi giri (stessi 2 punti, stessa sonda), quindi non viene da qui e resta da riparare.

## Misurato e lasciato com'è
- Cambio di stagione: fermo più lungo 236 ms a CPU x4.
- Coi volti già pronti (giro 3396) la Home occupa il processore al 13% invece del 100%.
- I quattro tasti in basso rispondono in 0,06-0,18 s a CPU x4.
- Un telefono vero non è stato misurato.
