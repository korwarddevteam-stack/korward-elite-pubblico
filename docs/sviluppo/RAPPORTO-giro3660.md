# Giri 3660-3662 · PO-3887-3889 — scene della settimana, secondo passaggio

Banco: processore a meta', scheda grafica simulata. Telefono vero non misurato. Robot `censo-3559` su sei carriere.

| Giro | Difetto | Causa | Dopo |
|---|---|---|---|
| 3660 / PO-3887 | «P.passo is not a function» nel pullman del ritiro (2 carriere su 6): compagni e autista fermi | la pulizia 3398 di un'ALTRA scena che si chiude (l'intervista preparata) toglieva le funzioni al testimone del pullman vivo; il 3605 copriva solo due pullman insieme | 0 errori in 4 corse sulle due carriere; la fila sale |
| 3661 / PO-3888 | riunione tecnica lenta per chi tocca «Gioca» appena rientrato | `dopoVelo3441` voleva 3,6 s di Home ferma prima di cominciare | 1,2 s. Secondo avvio, «Gioca» dopo 4 s: 10,1 e 10,4 -> 2,4 e 2,1 s; dopo 7 s: 4,1 e 1,7 -> 0,3-0,4 s (una volta 3,0) |
| 3662 / PO-3889 | l'arrivo al club nuovo buttato a meta' dalla scena di una scelta | la scelta passava davanti nella fila | l'arrivo tiene il posto, la scelta aspetta |

`dopoVelo3441` vale per tutte le scene preparate nella Home (conferenza, fascia, presentazione...).

Interruttori: `__CPM_NO_G3660`, `__CPM_NO_G3661`, `__CPM_NO_G3662`. Guardiani (verde e rosso): `pullman-pulizia-3660`, `pronta-3661`, `fila-3662`.

Provato e scartato: preparare la scena che si apre durante il salto di settimane (2,0-4,2 s). L'attesa sarebbe uguale, e il salto resterebbe in pausa senza una scena davanti (regola del 2120).

Non coperto: primo avvio assoluto, coi volti ancora da preparare: la riunione puo' chiedere piu' di 10 s.
