# Giro 3843 · PO-4070 · memoria-2483 a un passo dal tetto: era la partita appena finita

**Richiesta (coordinatore, 30/12):** spiegare la lettura di 257 MB (tetto 260) del giro 3797, contro 152-166 sul treno.

## Che cosa sono i 90-100 MB, e quando
Pulizia forzata della memoria ogni secondo dal ritorno nella Home, due corse insieme (oggetti + buffer, MB):

| Secondi nella Home | dopo la 1ª partita | dopo la 2ª |
|---|---|---|
| 0,6-2,9 (smontaggio a passi del giro 219 in corso) | 128+120 | 128+127 |
| 3,8 (smontaggio dichiarato finito) | 65+86 | **124+127 = 251** |
| 4,7 in poi | 65+86 = 151 | 68+96 = 164 |

È la partita appena finita: tiene la memoria finché lo smontaggio non è finito, e a volte fino a un secondo dopo. La prova leggeva proprio quando lo smontaggio si dichiarava finito.
Non è una perdita e non è memoria in più per un telefono: durante la partita in 2D se ne usano 250-265, negli highlight 360-485. 27 partite di fila misurate altrimenti:
152-198 MB, nessuna lettura alta. Spiega anche i 270-274 MB del giro 3796, dove l'istantanea arrivava a memoria già lasciata.
Le scene preparate e i volti non c'entrano: nelle letture normali ci sono già.

## Correzione (solo la prova, nessuna modifica al gioco)
Una lettura entro 60 MB dal tetto si ripete ogni 2 s per 20 s, e si stampano la prima e l'ultima. Il tetto resta 260: una memoria trattenuta davvero dopo 20 s è ancora lì.
- Provocata apposta (lettura senza aspettare lo smontaggio): prima 248, scesa a 151 dopo 5 s.
- `CPM_ROSSO=1`: 364 MB, resta a 364 dopo 27 s, rosso.

## Trovato strada facendo
Il braccio rosso `CPM_ROSSO=3463` non cadeva più (uscita 0 anche col file di prima, sul codice della 820): dal giro 3719 la controluce veste copie dei materiali e il modello
condiviso non porta più il legame con la scena (57 materiali guardati, 0 con il legame). Con anche `__CPM_NO_G3719` il legame torna: 1 scena ancora viva dopo 44 s, rosso.
Il braccio ora accende tutti e due.

Il robot, davanti alla finestra «Il seguito» (Impulso della settimana), girava le caselle del calendario per 45 passi e non arrivava alle due risposte, che erano libere e toccabili:
ora le caselle si saltano. Era un limite del robot, non un blocco del gioco.

## Controlli
memoria-2483 parte A verde; parte B verde due volte; `CPM_ROSSO=1` (parte B) rosso; `memoria-3463:rosso` rosso tre volte su tre per la scena trattenuta; mappa-unica verde; bimbi-quadro-3842
verde e rosso sopra la 820. Non girati: `CPM_ROSSO=1` parte A, le altre prove della mappa, il gate completo.
