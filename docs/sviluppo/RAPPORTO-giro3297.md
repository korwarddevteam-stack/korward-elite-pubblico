# Giro 3297 · PO-3524: prima del contrasto l'eroe si abbassa in guardia

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili … possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto.** Nei contrasti in piedi e negli anticipi l'eroe restava dritto e fermo per 0,3-0,45 s dopo la scelta, poi si apriva di colpo e teneva la posa larga quasi immobile. In più, dal collaudo della 7.999.781: dopo un anticipo vinto (banco gi155 az.0) il pallone entrava nel quadro solo a 2,2 s (`anticipo-riparte-3293` rosso, 0,75 contro 0,8).

**Correzione** (`src/12`). I sei interventi in piedi (contrasto, chiusura, anticipo, spalla, allungo e allungo corto) cominciano dalla guardia: ginocchia piegate, busto avanti, braccia larghe. La posa del contatto si tiene meno e il rialzo porta già avanti la gamba dietro. L'istante del contatto non cambia. Quando il pallone è alle spalle dell'eroe, la camera del finale comincia a girare prima e un poco più svelta (2,4 invece di 2 rad/s).

**Misura.** Bacino fra 0,1 e 0,35 s: 0,98 → 0,89 (semi 459 hl 1 e 458 hl 3). Pallone nel quadro fra 2,0 e 2,8 s: 0,75 → 0,92, tre giri su tre. Soglia invariata.

**Guardiano** `npm run guardia-contrasto-3297` (~45 s; `CPM_CASI=1` per il secondo caso), rosso `__CPM_NO_G3297`.

**Verdi** (dopo l'unione della 7.999.782): guardia-contrasto-3297, anticipo-riparte-3293, contrasto-terra-3202, contrasto-perso-2761, contrasti-2379, contrasto-1690, gesti-difesa-2321, allungo-2431, anticipo-2530, recupero-dietro-3158, dribbling-perso-3251, scivolata-riparte-3265, frustata-testa-3296, test:logic, mappa-unica, check-src.

**Verdi prima dell'unione, non rifatti dopo:** piede-pallone-3289, difesa-582, braccia-contrasto-1696.

**Al limite:** affondo-2335, prima dell'unione e prima del ritocco alla camera, rosso in un giro insieme ad altri controlli (4 fotogrammi contro 3 ammessi) e verde (0) rifatto da solo.

**Non girati:** gate completo, partita-vera, mappa intera, allungo-629, spalla-1599.
