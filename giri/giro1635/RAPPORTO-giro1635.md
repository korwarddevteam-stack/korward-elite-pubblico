# Giro 1635 — l'attesa prima del fischio: rimisurata, nessuna differenza fra 667 e 672 (solo rapporto)

Richiesta (coordinatore 24/12 04:05): riportare vicino a prima l'attesa «velo tolto» salita da 5,1 a 6,9 s nel giro 1634, con almeno
3 corse per lato. Esito: **la salita non c'e'**. Il 5,1 → 6,9 del 1634 era una corsa per lato, e il banco su questa misura va da 5 a 14 s.

## Misura (percorso vero __CPM_COMEVERO703, banco v2 412x915, corpi accesi, CPU x2, 6 s di prepartita + 3 s di formazioni, poi «Ingresso»)
Tempo dal tocco al velo tolto:
- 7.999.667 (d88fdacf), 8 corse: 5,1 · 7,1 · 7,1 · 6,7 · 8,4 · 9,9 · 12,8 · 7,8 → mediana 7,45 s
- 7.999.672 (1651900c / ede53288), 11 corse: 7,6 · 11,5 · 14 · 6,9 · 5,8 · 11,6 · 7,3 · 6,3 · 7,3 · 11,2 · 8,6 → mediana 7,6 s
Programmi: 52-56 contro 68-72. Le attese lunghe (oltre 11 s) ci sono su tutte e due le versioni.

## Dove va il tempo dopo il tocco (672, una corsa tracciata)
Il prepartita monta la scena nascosta 3,6 s dopo l'apertura; corpi della formazione 2,2 s e panchina 0,8 s; compilazione 0,9-1,3 s;
la «prova» (un disegno pieno per combinazione di materiale, 86, e 2.458 disegni vuoti che caricano geometrie) parte ~1-2 s prima del
tocco e finisce 6-8 s dopo. I programmi si legano quasi tutti prima del tocco; dopo il tocco il tempo e' attesa della scheda grafica
simulata (readPixels), che sul banco gira sullo stesso processore. Non giudicabile dal banco quanto pesi sul telefono.

## Prove fatte, nessuna tenuta
1. Prova dello stadio subito, mentre si vestono i corpi (stessi oggetti, immagine uguale): con 8,4 · 11,8 · 11,3 s, senza 5,8 · 11,6 · 7,3 s.
   Sul banco la scheda grafica simulata usa lo stesso processore, quindi non si sovrappone. Tolta.
2. Qualita' ridotta forzata (__CPM_QUAL1632): 66 programmi invece di 68, 9,4 · 8,8 · 13,3 s. Il giro 1675 (prato e ringhiere spenti in
   ridotta, ramo claude/project-thread-c8eyn1) non era ancora su main: da rimisurare quando c'e'.

## Correzione al giro 1634
La riga «velo tolto 5,1 → 6,9 s» del rapporto 1634 era una corsa per lato: non e' una differenza. Il resto del 1634 resta.
Nessun codice di gioco cambiato. Non confermato sul telefono.
