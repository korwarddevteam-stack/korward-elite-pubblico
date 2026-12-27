# Giro 3133 · PO-3360: lo stacco nero fra un rigore e l'altro si vede anche sul telefono lento

**Nota di versione:** Rigori: il cambio di tiratore ha sempre il suo stacco, anche sui telefoni lenti.

## Il difetto (del gioco)
Corsa GitHub 52039954449, `lotteria-191`, CPU ×6: 2 cambi di tiratore su 6 senza nero. Il nero durava 500 ms di orologio: quando la scheda grafica
consegna un fotogramma ogni 0,8 s può accendersi e spegnersi fra due fotogrammi, e il tiratore cambia di colpo.
Correzione: il nero si toglie solo dopo che il 3D ha disegnato un fotogramma sotto il nero di quel rigore (`nero3133`, src/12 e src/15), al massimo 1,5 s
in più. Rosso `__CPM_NO_G3133`.

| fotogrammi ogni 0,8 s | cambi col nero |
|---|---|
| prima | 2/6 e 3/6 (due corse) |
| dopo | 6/6 e 6/6 |

Sul banco la sola CPU rallentata (×6, ×16) non produce il difetto: la prova provoca i fotogrammi radi. Durata a fotogrammi normali invariata.

## Le prove riparate
| controllo | perché era rosso | correzione |
|---|---|---|
| lotteria-191 | a CPU ×6 usciva prima che la serie cominciasse (banco) | aspetta la serie; due bracci nuovi coi fotogrammi radi |
| fine-698 | a 2,5 fps 5,5 s di scena sono 44 s veri: scattava il tetto di sicurezza di 30 s | tetto lungo delle sonde lente (`__CPM_PARETE103`), giudizio invariato |
| camera-cut-mask | 21 aperture esenti e 0 stacchi d'esito in 21 scene vere: cieco | se i salti giudicati sono meno di 3 provoca scene con esito sbagliato; soglia e minimo invariati |

Verdi sul banco: lotteria-191 (tutti i bracci), fine-698 (due bracci), camera-cut-mask (4 salti coperti; rosso 797: 5 scoperti).

## Fuori da questo giro
- `momento-194` (Primavera, riepilogo) e `difetti-373` (Coppa delle Nazioni): carriera, passati al thread dei controlli fuori dal 3D.
- `fasce-364` e `camera-241`: difetti di camera già presi dal thread degli highlights dell'eroe.
