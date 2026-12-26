# Giro 3055 · PO-3282 — i giocatori lontani si aggiornano a turno

**Sintomo.** Tre-quattro secondi dopo un gol, con la ripresa larga, un fotogramma lento (processore 4 volte più lento).
**Causa.** I corpi lontani o fuori quadro hanno la posa ogni due, tre o quattro fotogrammi, ma il contatore partiva uguale per tutti: 23 corpi in un fotogramma,
4 nel successivo. Con un nono dei pixel il fotogramma lento resta: è processore, non disegno.
**Correzione** (`src/12`, `_updateAvatarMixerLod`): il contatore è sfasato con l'indice del corpo. Stessa cadenza per ognuno, nessuna differenza da vedere. Rosso `__CPM_NO_G3055`.
**Misura** (gi50 riuscito, bracci alternati sulla stessa pagina, 424 e 405 fotogrammi, tempo di calcolo): corpi per fotogramma da 4-23 a 8-18;
mediana 50 → 49 ms, p90 77 → 70, p97 110 → 92. Il massimo non cambia (175 e 167): **lo scatto isolato non è risolto del tutto**.
**Guardiano** `npm run sfasati-3055`: verde p97 16 corpi, rosso 23.
**Altro nello stesso ramo:** `recupero-viso-2783`, solo il braccio rosso: da 12 a 9 fotogrammi (misurati 11 oggi, 16 e 16 spegnendo due gruppi di giri successivi).
Il limite del verde (6), quello che protegge il gioco, non è cambiato.
