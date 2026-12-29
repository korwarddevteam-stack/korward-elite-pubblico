# Giro 3678 · PO-3905 · Due scene pronte insieme anche da 4 GB

Richiesta: Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Difetto (trovato dal robot).** A fine stagione la Home mostra insieme la cena del presidente e «Chiudi la stagione», che apre il gala. Sotto i 6 GB c'era un posto solo: chi arrivava primo lo teneva e l'altra scena si apriva fredda. In due avvii uguali una volta il posto l'ha preso il gala, una volta la cena.

**Perche' riguarda tanti telefoni.** Il browser dichiara la memoria per scatti (2, 4, 8): «da 6 GB in su» voleva dire in pratica 8, e un telefono da 4 o 6 GB dichiara 4.

**Correzione.** Da 4 GB i posti sono due (`_pari3559`, src/16), e la parata si prepara accanto al gala anche li' (src/18, giro 3547). In cambio, da 4 a 6 GB, l'ingresso in partita butta le scene in attesa (src/15): prima restavano vive per tutta la partita. Sotto i 4 GB resta un posto solo. Interruttore del rosso: `window.__CPM_NO_G3678`.

**Misura (banco, processore x2, telefono finto da 4 GB; telefono vero non misurato).**

| | prima | dopo |
|---|---|---|
| dal tocco alla cena del presidente | 5,0 s | 0,4 s |
| gala ancora pronto dopo la cena | a volte | si' |
| memoria in Home con le scene pronte (PSS, tutto il browser) | 808-936 MB | 1077-1088 MB |

La partita sullo stesso banco arriva a 1500-1930 MB (misura del giro 3658): il picco del gioco resta quello.

**Guardiano.** `npm run due-scene-3678`: verde, poi rosso che deve bocciare A e D. Adeguati due controlli che descrivevano la regola vecchia: fila-3559 E (il posto solo ora si prova a 2 GB) e pullman-3675 C (a 4 GB due scene vive, a 2 GB una).

**Girati sul build:** due-scene-3678, fila-3559, poca-memoria-3658, pullman-3675, pronta-3547, pronta-3676, pronta-3464, posto-scelto-3578, una-alla-volta-3598, design-system, test:logic, mappa-unica: verdi.
**Non girati:** gate, partita-vera, sentinelle, career-critical (li fa il treno).
