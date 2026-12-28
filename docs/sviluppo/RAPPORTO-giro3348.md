# Giro 3348 · PO-3575 — Vinto il contrasto, l'eroe porta via il pallone correndo

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili […] possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto** (partita vera, seme 476 az. 2, «Contrasto pulito» riuscito): da 0,8 a 1,6 s l'eroe andava a 3-8 u/s col pallone al piede e le gambe ferme nella posa dell'intervento, cioè scivolava in piedi sull'erba.
Il gesto in piedi durava fino a 1,7 s e `contrasto582` era fuori dalla regola del giro 2335, che ridà le gambe alla corsa.

**Correzione** (`src/12`, scelta del gesto dell'eroe): se il pallone è suo, il contatto è passato (metà della clip) e il corpo è già partito (oltre 1,8 u/s), la posa si scioglie e parte la corsa, con dissolvenza più svelta (9 invece di 4,5). Vale per i sei interventi in piedi. Traiettorie, esito e durata non cambiano.

**Misura** (seme 476 az. 2, fra 1,1 e 1,6 s, stessa strada 3,49 u): distanza massima fra i piedi 0,55 → 1,07 u.
Resta circa un quarto di secondo (0,9-1,1 s) in cui il corpo parte mentre le gambe stanno ancora entrando nella corsa.

**Guardiano**: `npm run vinto-corre-3348` (verde + rosso `__CPM_NO_G3348`, ~1 min).

**Verdi**: vinto-corre-3348, battuto-parte-3347, piede-pallone-3289, contrasto-terra-3202, guardia-contrasto-3297, recupero-dietro-3158, anticipo-riparte-3293, vincitore-2112, affondo-2335 (rosso insieme ad altri, 4 fotogrammi contro 3; verde da solo, 0), test:logic, mappa-unica.

**Non girati**: gate completo, partita-vera, allungo-605 (oltre 8 minuti), contrasto-1978 (instabile già prima).
