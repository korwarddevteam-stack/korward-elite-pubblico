# Giro 3136 / PO-3363: sei controlli su tiri, muro e scivolata tornano affidabili

**Nota di versione:** controlli automatici dei tiri riparati (nessun cambiamento nel gioco).

`src/` non è toccato. In tutti i casi sbagliava la prova, non il gioco.

| Controllo | Perché era rosso | Riparazione |
|---|---|---|
| giro-vicino-2846, testa-lontana-2966 | dai giri 3053 e 3054 (fischio d'inizio, schede) la stessa partita campione porta ad altre azioni | `film-1700` spegne anche quei due cambi, come già 2822 e 2986 |
| distanza-tiro-2762 | la terza azione del seme 822 non è più uno scambio | tre scene del catalogo forzate (4, 8, 11): verde 14,8-14,9 u, rosso 12,8-12,9 |
| testa-murata-2933 | il rallentatore graduale (2959) copre da solo il difetto vecchio | il braccio rosso spegne anche il 2959: 4,8→8,9 e 3,0→6,1 u/s |
| scivolata-2684 | la festa a velocità umana (2749) fa partire prima la scivolata | il braccio rosso spegne anche il 2749: 0,43 s contro 3,43 |
| muro-1596 | tempo vero (coda 1,8 o 4,4 u secondo il carico) e corsa in pressing dopo essersi rialzato contata come scivolata | orologio finto, solo la clip della scivolata; limite del verde più stretto (coda 2 invece di 3) |

Verdi senza modifiche sulla 7.999.765: `parata-vicina-2712`, `difesa-343` (scena 65 giudicata nei due bracci).

Nota per chi scrive prove: chi aggiunge un cambio che sposta la sequenza di una partita spenga il suo cambio in `film-1700`, o i semi noti portano ad altre azioni.
