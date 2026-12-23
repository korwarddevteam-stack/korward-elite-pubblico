# Giro 1465 · PO-1692 — rientro dalla partita: tempo dal fischio alla Home e memoria rilasciata (solo misura)

Coordinatore 23/12 06:26: «usa i numeri rimasti per i rientri dalla partita: tempo dal fischio finale alla Home e memoria rilasciata».
Banco col Chrome del runner (161), salvataggio S12, percorso vero (`__CPM_COMEVERO703`), corpi accesi, partita intera col pilota
automatico, poi ogni schermata del dopo partita toccata appena compare. Sonda fuori dal repo (`/tmp/sonde/rientro-1465.mjs`).

## Memoria: rilasciata. Nessuna correzione

`memoria-938` col 161: prima partita 286 MB, terza partita **334 MB** (tetto 400), **una scena sola**, verde.
⚠️ Con gli agganci della sonda ancora appesi le scene sembrano tre (1 → 2 → 3, oggetti 15.869 → 34.160 → 52.456, 286 → 492 →
673 MB): li tiene vivi lo strumento, e il guardiano li stacca apposta prima di giudicare («avvio-3-senza-__CPM»). Non e' una perdita.
Sulla Home dopo una partita: 192 MB, nessuna tela 3D rimasta.

## Tempo dal fischio alla Home: 10,4-10,7 s toccando subito (tre corse)

Premiazione (saltata) → tabellino → il tuo tabellino → riepilogo → classifica → «Torna alla Home» → Home con l'intervista.
Compiti lunghi del filo (longtask), in ordine:

| momento | durata | chi (profilo CPU) |
|---|---|---|
| premiazione | 0,9-1,1 s | partita che si chiude (LiveMatch, cerimonia) |
| tabellino | 0,4-1,0 s | `_p3_219`: rilascio a pezzi della scena 3D (giro 219), voluto |
| Home, sala stampa 3D | **1,9-2,1 s** | preparazione del corpo 0,7 s (`_vesti573` 0,5 s) + **primo fotogramma: 10 programmi grafici compilati, 1,1 s** |
| Home | 0,8 s | secondo fotogramma: 5 programmi nuovi (il corpo appena entrato) |
| Home | 0,6-0,8 s | terzo fotogramma: 1 programma nuovo |

Il filo fermo piu' lungo del rientro e' quindi la **compilazione dei programmi della sala stampa** (16 in tre fotogrammi, 2,4 s col
161), la stessa classe della prova del primo fotogramma all'avvio (giro 1463). Sul banco la scheda grafica e' simulata: quanto costa
davvero sul telefono non si sa. Non corretto: i programmi vengono dai materiali (disegno: non si tocca) e three r128 non ha la
compilazione asincrona. La preparazione del corpo (0,7 s) si potrebbe spezzare come al giro 1252, ma il guadagno e' piccolo rispetto alla
compilazione: mi fermo li', come chiesto.

## Voce nuova

Riga «compilazione grafica» nel riepilogo 📊 (giro 1466): per ogni scena, quanti programmi nuovi e quanto tempo dentro i fotogrammi
che li compilano. Serve a decidere sia la prova del primo fotogramma sia la sala stampa coi numeri del telefono.
