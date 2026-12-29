# Giri 3617-3618 · PO-3844 e PO-3845 · Punizioni e rigori: rossi trovati su GitHub

Solo correzioni. Esiti, probabilita' e punteggi non cambiano.

| Che cosa si vedeva | Causa misurata | Correzione | Rosso | Guardiano |
|---|---|---|---|---|
| Alla punizione un avversario fuori barriera stava a 10,09 u dal pallone (limite 10,10) | la spinta fuori dal cerchio si fermava a 10,15 e i corpi, assestandosi, perdevano qualche centimetro | la spinta arriva a 10,25 | `__CPM_NO_G3617` | barriera-vera-439 |
| Sul gol da punizione a giro il pallone passava a 0,55 u dal bacino del portiere | la regola «il pallone del gol non sfiora i guanti» (3137) stimava l'arrivo in linea retta: con la curva sbagliava parte e spingeva il portiere di 0,9 u addosso al pallone | la stima conta la curva (punizione diretta e tiro a giro): ora 2,13 u | `__CPM_NO_G3617B` | punizione-tuffo-2403 |
| Rigore del compagno su telefono lentissimo: la scena si chiudeva prima dell'arrivo del pallone | l'esito aspettava il 3D al massimo 6 s veri | tetto a 12 s | `__CPM_NO_G3618` | rigore-lento-1441 |

## Prove riparate
- punizione-tuffo-2403, punizione-larga-2494, area-piazzato-2180: il film durava 3-5 s fissi e la scena della punizione ora comincia prima (3614, 3615): +1,2 s.
- punizione-62: il braccio rosso toglie anche 3615, 3614, 3211 e 3301, che da soli nascondevano il difetto vecchio.
- barriera-area-1769: nella prova del rosso l'arbitro della scena 13 conta sotto 1,6 u (era 1,2: sul runner lento il minimo filmato e' 1,40). Il limite del verde resta 2 u.

## Non girato in sessione
- barriera-vera-439 dura circa 20 minuti: si rifa' su GitHub Actions dopo la consegna.
