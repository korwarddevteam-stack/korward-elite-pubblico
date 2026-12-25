# Giro 2182 · PO-2409 — I modelli dei compagni tornano sotto il limite di peso

**Perche'.** Le dita rifatte del giro 2113 avevano portato i corpi oltre il limite di `maglia-1749` (il numero di triangoli di prima). La soglia non e' stata toccata.
**Che cosa cambia.** Solo i modelli (repo degli asset) e lo script che li rifa', `tools/mani-2113/rifai.mjs`. Nessuna riga del gioco.

| Corpo | Limite | Giro 2113 | Ora | Da dove |
|---|---|---|---|---|
| medio | 12.244 | 12.625 | 12.241 | gambe 1.652 -> 1.460 per lato; spostamento medio 0,03 mm, massimo 1,00 mm |
| leggero | 4.190 | 4.299 | 4.184 | braccia 360 -> 303 per lato, come prima del 2113 ma distribuiti sulla mano chiusa |

La prima prova toglieva i triangoli alle braccia del corpo medio: usciva uno spigolo sull'avambraccio, visto in foto, scartata.
Dita a pugno chiuso (`dita-2113`): medio 0,00 mm; leggero 2,43 mm (era 2,12, prima del 2113 4,65; limite 2,5: margine stretto).

**Verdi:** maglia-1749, dita-2113, dentino-2162, suola-1794, scarpe-1791, scarpini-1745, lacci-1842, scarpino-2025, gambe-1821, calze-2112, polsino-1836, polsino-2022, polsini-1105.
**eroe-gambe-1029:** braccio verde passato; il braccio rosso non ha finito entro il tempo.
**Rosso, non di questo giro:** ginocchia-1406 («rincorsa 0,79 u», ne vuole 3): stesso numero coi modelli 22398c2.
**Non girati:** gate, partita-vera, sentinelle, budget-1631 (tempo di disegno non misurato).

## I giri dei volti coi modelli vecchi
Provati sul commit 631e55bc con gli asset 8745f92 (prima delle dita). Verdi: tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, dentino-2162, volto-478, visi-493, teste-502, teste-568, rasati-2112, teste-470 (solo braccio verde).
Con quegli asset `dita-2113` e' rosso per forza: misura le dita nuove.
