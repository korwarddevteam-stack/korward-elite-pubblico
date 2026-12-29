# Giro 3679 · PO-3906 · «Accetta la cessione» trova la firma pronta

Richiesta: Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Difetto (trovato dal robot).** La firma dal presidente si prepara mentre si legge un'offerta di trasferimento o un rinnovo (giro 3489), ma non mentre si legge la cessione decisa dal club a fine notte di mercato (giro 870): toccato «Accetta la cessione» la firma si montava fredda.

**Correzione (src/18, `ora3628`).** La proposta di cessione conta come un'offerta di trasferimento: si preparano la firma e, con lei pronta, le visite. Con «Fai muro» si smontano. Interruttore del rosso: `window.__CPM_NO_G3679`.

**Misura (banco, processore x2; telefono vero non misurato).** Dal tocco alla firma visibile: 5,6 s prima, 0,8 s dopo. La firma e' pronta circa 10 s dopo la comparsa della proposta con due pagine aperte insieme e volti da cuocere; chi accetta prima aspetta il resto.

**Robot a 4 GB.** Due carriere da sei minuti (inizio stagione 4, fine Primavera): tutte le altre attese viste restano sotto 1,3 s.

**Guardiano.** `npm run firma-cessione-3679`: verde (A preparata, B tempo, C «Fai muro» smonta), poi rosso che deve bocciare A e B.

**Girati sul build:** firma-cessione-3679, cessione-870, pronta-3548, pronta-3489, design-system, test:logic, mappa-unica: verdi.
**Non girati:** gate, partita-vera, sentinelle, career-critical (li fa il treno).
