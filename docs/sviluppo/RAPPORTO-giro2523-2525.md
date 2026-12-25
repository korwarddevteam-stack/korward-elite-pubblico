# Giri 2523 e 2525 (PO-2750, PO-2752): Agente e Ufficio col testo grande, senza doppioni

Base: main 7.999.712 (le sotto-schede del giro 2466 non sono sul ramo claude/project-thread-f0wdtp).

## 2523 · PO-2750: compiti del procuratore col testo grande
- Difetto: a 360 px col testo di sistema al 200% le due colonne fisse dei compiti tagliavano le parole fuori dal tasto (4 tasti su 4).
- Correzione (src/18): la griglia `compiti2523` va a capo da sola (flex, metà larghezza, minimo il contenuto); le etichette delle sotto-schede (src/11 `Tabs`) vanno a capo senza uscire.
- Foto: `compiti-2523-testo-200.jpg` (sinistra prima, destra dopo).

## 2525 · PO-2752: informazioni ripetute (seguito della riga ripetuta delle scene)
Misurato a 384x758, testo 130%:
- nome del procuratore 3 volte nel suo riquadro (titolo, sotto la foto, «Rapporto con Sergio») → 1: titolo «Il procuratore ti dice», «Rapporto: positivo»;
- consiglio ripetuto: «Assegnami X» + «↑ Lo scegli in «Da fare ora»» + «★ consigliato da» → tolta la riga «Lo scegli in»;
- profili d'investimento scritti due volte (elenco col rischio, poi tre tasti col nome) → un tasto per riga col suo rischio;
- Staff: «non attivo» su 9 righe col preparatore spento → tolto dalle righe (lo dice la riga del preparatore).
- Foto: `doppioni-2525-procuratore.jpg`, `doppioni-2525-investimento.jpg` (sinistra prima, destra dopo).
- Non toccato: Ufficio in Primavera che ripete la classifica del Club (segnalato dal censimento, non riprodotto sul salvataggio di prova pro).

## Guardiano
`npm run doppioni-2525` (riga MAPPA src/01|1[178]): verde 0 difetti; rosso `__CPM_NO_G2525A` + `__CPM_NO_G2523` cade su 5 controlli
(nome ×3 · «Lo scegli in» · profili ×2 · «non attivo» ×9 · compiti fuori dal tasto ×4).
`testo-grande-400` ha le sei sotto-schede di Agente e Ufficio.

## Prove
test:logic 81/0 · save-compat 15/0 · design-system ok · mappa-unica 0 · career-critical e griglia-mobile: vedi messaggio al treno.
