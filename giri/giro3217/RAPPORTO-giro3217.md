# Giro 3217 · PO-3444 — Quanto ci mettono le scene 3D a comparire (solo misura)

Richiesta (Antonio 27/12 14:31): «ottimizza le prestazioni di caricamento delle scene 3D, ci vuole un pò prima che compaiano».
Questo giro misura e basta: nessuna riga di gioco cambiata. I tagli arrivano nei giri dopo, uno per voce.

## Come si è misurato
- Build del sito (`dist-web`, 7.999.768 + 3216), telefono 384x758 col tocco, **processore rallentato x4** (telefono lento), scheda grafica simulata.
- Sonda `carico-3033.mjs` (giro 3033), tutte le 34 scene fuori partita, con profilo del processore. Tre aperture per scena:
  **prima** (app mai aperta, modelli dalla rete a 2 MB/s, nessun volto sul disco), **seconda** (stessa scena riaperta), **app riaperta** (modelli già sul telefono, volti sul disco).
- Tempo = dal montaggio della scena alla prima immagine vista (tela disegnata, nessuna schermata d'attesa sopra).
- In partita: sonda `_bench3023` (percorso vero, preparazione accesa, volti sul disco), due partite.
- Il banco è rumoroso (lo stesso numero varia di 3-5 s fra due corse): ogni conclusione sotto è su più scene o più corse, mai su una.

## Le 34 scene
| Scena | Prima apertura | Seconda | App riaperta | Corpi in scena (app riaperta) |
|---|---|---|---|---|
| parata | 30,9 s | 17,6 s | 30,9 s | 11,9 s |
| firma | 23,1 s | 4,5 s | 18,7 s | 8,3 s |
| vita.matrimonio | 29,0 s | 7,0 s | 17,1 s | 5,0 s |
| spogliatoio | 19,1 s | 3,4 s | 16,0 s | 6,8 s |
| staff.piano-palla | 20,2 s | 5,2 s | 15,6 s | 5,6 s |
| tensione.contesta | 23,5 s | 9,8 s | 15,1 s | 8,5 s |
| autografi | 19,1 s | 12,2 s | 15,0 s | 2,9 s |
| gente.murale | 22,5 s | 8,3 s | 14,3 s | 6,7 s |
| ritiro | 14,6 s | 11,4 s | 14,2 s | 8,1 s |
| infermeria | 19,1 s | 4,5 s | 14,1 s | 5,9 s |
| ospedale | 17,4 s | 3,2 s | 13,4 s | 5,4 s |
| scuola | 16,5 s | 2,7 s | 13,4 s | 4,9 s |
| inv.su | 20,9 s | 3,5 s | 13,2 s | 6,3 s |
| presentazione | 16,2 s | 4,0 s | 13,1 s | 9,7 s |
| gente.campetto | 11,6 s | 2,8 s | 13,1 s | 6,2 s |
| staff.trainer2 | 19,5 s | 3,0 s | 12,4 s | 6,7 s |
| staff.prep1 | 19,3 s | 3,1 s | 11,7 s | 4,6 s |
| vita.pallone | 17,2 s | 2,3 s | 11,5 s | 4,9 s |
| sala | 17,6 s | 3,0 s | 11,0 s | 6,1 s |
| zonamista | 18,7 s | 2,7 s | 10,9 s | 5,9 s |
| staff.mental1 | 22,6 s | 3,1 s | 10,8 s | 5,0 s |
| tensione.lite | 15,8 s | 2,6 s | 10,7 s | 4,5 s |
| ufficio | 16,5 s | 2,1 s | 10,6 s | 4,1 s |
| spot | 16,2 s | 1,9 s | 10,5 s | 3,5 s |
| gente.accademia1 | 17,8 s | 2,6 s | 10,5 s | 5,4 s |
| estate.vacanza | 16,3 s | 2,8 s | 10,0 s | 4,3 s |
| bordocampo | 18,0 s | 2,7 s | 9,5 s | 4,8 s |
| vita.nascita | 16,6 s | 2,4 s | 9,3 s | 5,0 s |
| beni.casamare | 17,2 s | 2,7 s | 9,1 s | 5,3 s |
| estate.preparazione | 16,3 s | 1,9 s | 7,4 s | 3,6 s |
| pullman | 5,6 s | 2,9 s | 4,3 s | — |
| aereo | 3,0 s | 0,8 s | 4,1 s | — |
| gala | 2,7 s | 2,0 s | 4,0 s | 7,0 s |
| sorteggio | 2,4 s | 0,4 s | 1,3 s | — |

Lettura:
- **Ad app riaperta**, il caso più comune (chi gioca apre l'app e vede la prima scena della giornata), quasi tutte stanno fra **10 e 16 s**; la parata 31 s.
- **Alla seconda apertura** nella stessa sessione le scene normali scendono a **2-5 s**. Restano lente le scene **con la folla**: parata 17,6 · autografi 12,2 · ritiro 11,4 · contestazione 9,8 · murale 8,3 s.
- Rete: con la rete istantanea la prima apertura resta 17-20 s (provato su 4 scene): **la rete non è la causa** (come già nel giro 3033).
- Fra «corpi in scena» e «scena visibile» passano 5-8 s: il velo aspetta che tutti siano vestiti, coi volti e coi materiali pronti.

## Per causa (app riaperta, somma delle 34 scene, profilo del processore fino alla prima immagine)
| Causa | Quota |
|---|---|
| lavoro nativo (in gran parte la scheda grafica simulata che disegna e carica le trame) | 22% |
| disegno, quasi tutto attesa della compilazione dei materiali (`guarda` → `getProgramParameter`, 1,4-4,6 s per scena) | 20% |
| non attribuito (`traverse`, funzioni anonime) | 15% |
| **vestiti** (maniche, trame di braccia e gambe, calzettoni, maglie) | **14%** |
| **modelli** (lettura e ritocchi dei corpi: `_va1942`, `_sotto1740`, `_tondo2186`) | **10%** |
| ciclo della scena | 7% |
| trame caricate sulla scheda | 5% |
| volti | 1% (sono già sul disco) |

Cosa vale per il telefono e cosa no:
- Compilazione dei materiali e lavoro nativo sono la scheda grafica **simulata**: sul banco costano molto più che su un telefono, e Chrome sul telefono tiene i programmi compilati sul disco fra una sessione e l'altra. **Non confermato sul telefono.**
- Vestiti e modelli sono lavoro del processore: valgono anche sul telefono.

## Tre misure che decidono i tagli
1. **Una scena aperta prima non aiuta la successiva** (ufficio e poi spogliatoio/firma/infermeria/ospedale, rete istantanea): 15,7-21,3 s contro 17-20 s. Si risparmia solo la lettura dei modelli (1,2 → 0,02 s). Motivo trovato nel codice: **ogni scena si crea la sua scatola di vestiti** (`kitCG489(new Map())`, 30 chiamate in src/16) e tutte le trame dipinte (braccia, gambe, calzettoni, scritte) si rifanno a ogni apertura. Restano condivise solo la forma delle maniche e le maschere delle mani (giro 2908).
2. **Modelli preparati prima** (`prepara233('partita')`, come fa la carriera entrando): lettura dei modelli 1,6 → 0,8-0,95 s, totale dentro il rumore.
3. **Scene con la folla alla seconda apertura**: 2,7-4,8 s di cottura volti (`_msg534`/`_cuoci470g`) e 1,7-2,9 s di vestiti dei tifosi, anche se la stessa scena è appena stata aperta.

## In partita
- Ingresso in campo, dal tocco alla scena: **14,0 e 11,6 s** (due partite). Prima del tocco sono già fatti formazione (2,8-3,6 s) e gesti; dopo il tocco: panchina 1,5-1,7 s, compilazione 1,1-1,3 s, trame 0,3 s, e la prova del primo fotogramma 7,1-7,2 s, che è la scheda grafica simulata (giri 2485, 3027). Non confermato sul telefono.
- Highlights: nessun secondo caricamento visibile durante la partita (misurato anche dal thread di prova sul percorso vero, 27/12).

## Classifica delle più lente fra quelle viste spesso
1. **Sala stampa, zona mista, bordocampo, ufficio, infermeria** (dopo partite e in settimana): 10-14 s ad app riaperta, 2-5 s dopo. Il guadagno possibile sta nei vestiti dipinti di nuovo a ogni apertura.
2. **Spogliatoio, firma** (derby, finali, trasferimenti): 16-19 s.
3. **Scene con la folla** (autografi, ritiro, parata): lente anche alla seconda apertura; metà del tempo sono i volti dei tifosi.
4. **Ingresso in campo**: 11,6-14 s, quasi tutto la prova del primo fotogramma.

## Tagli proposti, in ordine
1. **Una sola scatola di vestiti per la sessione** (giro dopo): le trame dipinte di braccia, gambe e calzettoni si tengono fra una scena e l'altra, con un tetto di memoria, e si riprendono invece di ridipingerle. Immagine identica (verifica a impronta dei pixel), interruttore per spegnerlo.
2. **Volti dei tifosi ricotti alla seconda apertura**: passati al thread «Far trovare i volti già pronti nelle scene 3D», che lavora sulla stessa fila.
3. Compilazione e lavoro nativo: non si toccano dal banco (simulati); restano da confermare sul telefono.

## File
- Dati grezzi e sonde: `/mnt/project-files/misure/giro3217/` (cens3217.json, sonda-x3217.mjs con `CPM_ALTRA` = scena aperta prima e `CPM_PREP` = modelli preparati prima, bins/win/sub3217.py per il profilo).
