# Giro 3859 · PO-4086 — Il palo del compagno

**Difetto vero.** Quando un compagno tirava sul palo dopo un passaggio dell'eroe, il pallone si assestava dove si assesta un *passaggio perso*: dal legno (x 48,6) tornava fino a x 17 (gi28) e x 9,6 (gi29), cioè 31-39 u indietro, partendo a 33 u/s.
Ora ricade in area, 5-8 u dalla linea, come il palo dell'eroe (giro 346), e lo raccoglie il difensore più vicino. Misurato: minimo x 43,4 e 42,1.
Rosso `__CPM_NO_G3859`, guardiano `npm run palo-compagno-3859`.

| Prova rossa di notte | Causa | Correzione |
|---|---|---|
| `palo-compagno-2273` | I 14 fotogrammi giudicati venivano prima che il pallone uscisse dal quadro: i due bracci erano uguali. | Pallone lontano in entrambi i bracci (senza la 3859) e fotogrammi dal 51esimo: verde 14/14, rosso 0. |
| `tiro-346` | Contava come «pallone che torna dal legno» la costruzione dell'azione, se la scelta cade prima che finisca. | La finestra comincia col tiro. |
| `portiere-nostro-2036`, `scatto-1860` | Verdi sul banco; da confermare su GitHub. | — |

## Giro 3886 · PO-4113 — Parata sul compagno defilato

**Due difetti veri** (gi96, cross riuscito e tiro del compagno parato da vicino, sulla linea di fondo oltre il piano del portiere):
- il portiere saltava di lato di 1,3 u in un fotogramma: la distesa seguiva la strada del pallone, che era già oltre il suo piano, e valeva subito 1. Ora vuole almeno 0,24 s;
- il pallone gli attraversava il corpo e rimbalzava a 1,6 u dalle mani: il punto era limitato dentro i pali (|z| 3,2) mentre il portiere, uscito, era a z -4,35. Ora arriva ai guanti (0,3 u) e rimbalza dalla sua parte.

Rosso `__CPM_NO_G3886`, guardiano `parata-mani-2965` (terzo braccio).

| Prova | Causa | Correzione |
|---|---|---|
| `parata-mani-2965` | Cercava due partite vere: su GitHub 300 s non bastavano. | Parata provocata in tre cross del catalogo, un minuto. |
| `tuffo-740` | Partite vere in cerca di sei tiri: 32 minuti, e il rosso ne trovava 1 su 2. | Otto tiri provocati per braccio a passo fisso, 80 secondi. |

Esiti e probabilità non cambiano.
