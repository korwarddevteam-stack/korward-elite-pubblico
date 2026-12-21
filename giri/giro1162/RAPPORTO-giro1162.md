# Giro 1162 · PO-1388: i legami dello spogliatoio fermi al 40% con la chimica a 100

**Voce:** Antonio, 21/12 alle 14:25, con la foto di Club > Lo spogliatoio: «Il nome mi sembra stranamente basso. 2 su 3. Boh.» Nella foto la chimica di squadra è 100/100. Leroy (Rivale interno) è all'87%, mentre Meunier (Capitano) e Brunet (Mentore) sono tutti e due esattamente al 40%, il valore di partenza.

## Causa (misurata nel codice)
Il legame di un compagno cresceva solo così:
- **Momento dello spogliatoio:** 12% delle settimane con partita, su un compagno pescato a caso fra tre; la scelta dà da +1 a +9.
- **Episodi «cena / sostegno / asse»:** al massimo uno ogni 3 settimane e ognuno una volta a stagione, quasi sempre al compagno d'attacco.
- **Cambio di stagione:** +7 (`portaLegame`).

La chimica invece sale di 2 a ogni vittoria (`onMatchEnd`). Così la squadra poteva essere al 100% con due compagni su tre mai toccati da un episodio, fermi a 40.

## Correzione
- `legameVittoria1162` e `legameVittoria1162Su` in src/08, chiamate da `onMatchEnd` (src/18) sullo stato finale della partita: ogni vittoria con la chimica ≥ 60 dà +1 a ognuno dei compagni dello spogliatoio.
- Se il legame raggiunge il traguardo 50 o 75, il bonus dell'archetipo scatta una volta, come per gli episodi, e il traguardo va nel diario.
- Le sconfitte e la chimica sotto 60 non muovono nulla.
- Ordine di grandezza: circa 20 vittorie a stagione portano un compagno da 40 a 60, cioè «Alleato», più gli episodi.
- Rosso `__CPM_NO_G1162`.

## Guardiano `legame-1162`
È una stagione «sulla carta» fatta con le funzioni vere del gioco: 20 vittorie e 8 sconfitte, chimica a 80.

| braccio | legami | traguardi | diario | bonus forma |
|---|---|---|---|---|
| verde | 60/60/60 | 50 per ognuno | 3 righe | +10 (Mentore 4, Rivale 6) |
| rosso | 40/40/40 | – | 0 | 0 |

Controlla anche che con la chimica a 55 non si muova niente e che `onMatchEnd` chiami la funzione.

## Altri controlli
- `career-critical` verde.
- `compagni-437` verde, e il suo rosso si vede.
- `test:logic` 81/81.
- `mappa-unica` 0.

## Fuori ambito
Il compagno a 87% nel salvataggio di Antonio è cresciuto con gli episodi. Il valore di 87 non l'ho toccato.
