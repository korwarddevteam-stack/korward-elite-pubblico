# Giro 3793 · PO-4020 · Una scena ferma a piu' passi si sblocca tutta
Prova: carriera giocata da un robot, ogni scena fuori partita fermata apposta appena parte (i disegni smettono).
Firma: chiusa dalla rete dopo 8 s. Infermeria, ufficio, autografi, staff: finiscono da sole coi loro tempi (1-8 s). Presentazione: la rete toccava «Avanti →» una volta sola e la scena restava ferma al passo dopo.
Correzione (src/16): la rete sceglie «Salta» quando c'e'; se manca, ritocca ogni 8 s finche' la scena e' ferma (al massimo 12 volte). Rosso `__CPM_NO_G3793`.
Guardiano `rete-passi-3793`: con «Salta» chiusa in 10 s; tre passi senza «Salta» in 27 s; rosso ferma dopo un passo.
Il fermo e' provocato: nessun blocco vero visto. L'ultimo passo della presentazione, senza «Salta», lo tocca il giocatore.
