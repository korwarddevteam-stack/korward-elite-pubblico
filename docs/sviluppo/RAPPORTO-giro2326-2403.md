# Giri 2326 (PO-2553) e 2403 (PO-2630): il portiere dopo la parata e sulle punizioni

## 2403 — punizione diretta: il tuffo parte col pallone in volo
- Difetto (collaudo 7.999.708, gi81): il portiere restava in piedi finché il pallone non l'aveva superato.
- Causa misurata: il punto d'arrivo del gol era a 1,1 u da lui, cioè a portata. Il giro 2027, per non fargli toccare un gol, lo teneva fermo: partiva 0,36 s dopo il passaggio. Con «Tiro a girare sul palo» il bersaglio era il centro della porta.
- Correzione (`src/12`, prima del ritocco del giro 410): il gol su punizione diretta arriva ad almeno 2,5 u dal portiere, dentro i pali, stessa parte; la durata del volo cresce con la strada in più. Rosso `__CPM_NO_G2403`.
- Dopo: parte 0,63-0,76 s prima del passaggio su gi13, gi78, gi81 (azioni 0 e 2); pallone a 1,1-1,4 u dal bacino. Parata, fuori e palo guardati su gi78 e gi81: partono già in tempo.
- Guardiano `punizione-tuffo-2403` (circa 1 minuto).

## 2326 — la reazione dopo la parata
- Misurato: dopo 9 parate su 9 il portiere tornava in guardia come se nulla fosse.
- Ora, una volta sola per scena: grinta (pugno), ordini ai compagni, calma con le mani. Sceglie il tipo di gesto fatto e l'impronta della scena (nessun sorteggio). Smette se il pallone torna vicino. Sul tiro fuori o sul palo richiama i suoi. La disperazione sul gol c'era già (2028, 2036).
- `CHIAVI2326` e `_rea26t` in `src/12`. Rosso `__CPM_NO_G2326`, guardiano `reazione-portiere-2326` (circa 2 minuti). `__CPM_REA26_FORZA` solo collaudo.

Limite: dopo la parata la camera spesso va sull'eroe, quindi la reazione non si vede in tutte le scene. Non provato sul telefono.

## Giro 2404 / PO-2631 — la respinta coi pugni

- **Misurato prima:** 3 cross parati su 3 finivano con la stessa presa alta, anche quando la frase diceva «Pugni del portiere».
- **Ora:** se la frase parla di pugni, il volo si chiude sopra le spalle vere del portiere dalla parte da cui arriva il pallone, le mani colpiscono insieme e il pallone vola via con due o tre rimbalzi. Frasi del riquadro e della cronaca nello stesso ordine (blocca · pugni · presa alta · pugni).
- **Misure (`pugni-2404`):** gi16 e gi46 mani-pallone 0,32 e 0,24 u, mani fra loro 0,22 e 0,20 u, pallone a 14,8 e 15,6 u dopo 1,2 s. Rosso `__CPM_NO_G2404`: 0,11 u.
- **Controlli vicini rigiocati su 2326+2403:** verdi portiere-punizione-1765, rigore-verso-2035, battuto-2027, punizione-1272, barriera-area-1769, rialzo-portiere-1688, punizione-746, braccia-portiere-2323, barriera-salta-1760, test:logic.
- **Non girato fino in fondo:** portiere-702 (oltre 25 minuti sul banco).
- **Rosso già presente sulla 7.999.708:** portiere-fluido-2268, braccio rosso, misura D (2,34 senza queste modifiche, 0,79 e 3,35 con; attesa >= 8). Il braccio verde passa.
