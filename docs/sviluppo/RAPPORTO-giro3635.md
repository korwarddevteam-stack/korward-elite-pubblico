# Giro 3635 · PO-3862 — Giacche e pantaloni: la parte uguale per tutti i colori si fa una volta

**Richiesta** (PO, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Causa misurata
`_trama573` (src/12) ricolora la trama di maniche e gambe: per ogni colore leggeva la trama, rifaceva il conto su 262.144 punti e l'impronta della maschera. Banco, CPU x2, un browser alla volta per scena:

| scena | trame dipinte | lavoro |
|---|---|---|
| preparatore | 6 | 563 ms |
| contestazione | 19 | 753 ms |
| matrimonio | 12 | 721 ms |
| fisioterapista | 3 | 339 ms |

Il conto dipende solo da colore della trama, mano/scarpa e sfumatura del bordo: poche combinazioni, sempre le stesse per ogni colore d'abito.

## Correzione
`_ric3635`: per ogni coppia trama + maschera, il numero della combinazione di ogni punto (al massimo 8 ricette insieme, 0,5 MB l'una). Per un colore nuovo lo stesso identico conto (`_tingi3635`, codice non cambiato) gira sulle sole combinazioni e i punti si copiano. L'impronta della maschera si calcola una volta per ricetta. Se le combinazioni superano 65.535, o la trama e' una tela, resta la strada di prima.

## Misura (stesse trame, due pagine insieme, senza rallentare la CPU)
| scena | prima | dopo |
|---|---|---|
| contestazione, disco spento | 358 ms | 136 ms |
| matrimonio, disco spento | 141 ms | 63 ms |
| tutte e due, disco acceso (due giri) | 1162 · 534 ms | 457 · 312 ms |

33 trame su 33 identiche bit per bit (trama, maschera, conto dei punti vestiti e della mano). Resta il primo disegno di ogni forma (3 ricette), che misura mani e scarpe sulla geometria.
Limite: le trame gia' dipinte restano sul telefono (giro 3478), quindi il guadagno vale per i colori nuovi (club nuovo, avversari, versione nuova del gioco). Telefono vero non misurato.

## Guardiano
`npm run trama-colori-3635`: A trame identiche al riferimento, B ricetta riusata, C tempo per trama al massimo 0,75 volte. Rosso `__CPM_NO_G3635`. Nella MAPPA, riga src/12-13.

## Controlli
Verdi: trama-colori-3635 (verde e rosso), abiti-3435, polsini-1105, maschere-uniche-3574, sotto-tuta-3577, abito-573, calze-2112, contesta-2808, lite-2809, staff-2576, notte-2804, infermeria-1018, design-system, test:logic, mappa-unica. corpi-3575 rosso una volta con altre due prove in corsa (vestire tutto insieme era sceso a 313 ms), verde da solo.
trame-3478 rosso: 2 trame su 6 non ritrovate alla riapertura. Non viene da qui: il pantalone nasceva dalla tela del calzettone, che alla riapertura arriva dal disco un attimo dopo. Corretto nel giro 3636.

## Non girati
gate, partita-vera, sentinelle, career-critical: al treno.
