# Giro 2028 · PO-2255 · Dopo il gol il portiere resta a terra, si rialza con le mani alla testa

Richiesta: Antonio 23/12 «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri»; 24/12 «Spingi».

- **Difetto misurato:** Finito il tuffo si rialzava e tornava in guardia come se niente fosse; un giocatore che passava sul punto logico della clip lo spingeva di 0,5 u in un fotogramma mentre era a terra.
- **Correzione (src/12):** A terra piu' a lungo, poi clip del disappunto (1 s); chi non si e' tuffato porta le mani alla testa 0,5 s dopo la rete. Nel blocco D5 il portiere conta dov'e' il bacino e cedono gli altri.
- **Misura:** A terra 92-106 fotogrammi (prima 57-70); mani alla testa 49-50 fotogrammi (prima 0).
- **Guardiano:** `npm run battuto-2027`; rosso `__CPM_NO_G2028`.
- **Invariati:** esiti, probabilita', salvataggi. Non provato sul telefono.
