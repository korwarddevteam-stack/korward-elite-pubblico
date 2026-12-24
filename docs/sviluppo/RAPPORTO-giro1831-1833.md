# Giri 1831-1833 — testi contro fatti: il mister nuovo, il secondo patto con la curva, il compagno che perde lo scontro (PO-2058-2060)

Base: giri 1828-1830. Tre carriere nuove con `misura-racconti-1480`, 3 stagioni ciascuna: Olanda/FC Dorset (Premier, OVR 66, due
esoneri), Belgio/FC Normandia (Ligue Nationale 2, OVR 72, due esoneri), Croazia/FC Manchester → FC Rossoneri a inizio S2 (OVR 82,
distorsione di 6 settimane alla S3 W8; KCC e Lega A vinte in S2, Coppa Nazionale in S3).

| Giro | Fatto contro testo | Correzione | Rosso |
|---|---|---|---|
| 1831 | Ogni esonero (4 su 4): «Esonero: arriva Mister Conti · ti mette sotto esame» e nella stessa settimana «Il mister: cambio di clima · Qualcosa si è raffreddato: ti parla meno, ti corregge di più», detto di un mister appena arrivato. La fiducia riparte da 48 (soglia 50) | al tasto dell'esonero il clima col mister nuovo parte da «freddo» (`stanceSeen.mister`): il cambio di clima arriva solo se la fiducia sale fino a «esempio» | `__CPM_NO_G1831` |
| 1832 | Due patti mantenuti con la stessa curva nella stessa stagione (FC Dorset S2 W1 e W7, FC Normandia S3 W1 e W5), tutti e due chiusi da «Da oggi il tuo nome è nei cori» | dal secondo patto mantenuto con quella curva: «Il tuo nome nei cori … c'era già: stavolta lo cantano più forte» (conta i patti mantenuti nel diario, `gia1832`) | `__CPM_NO_G1832` |
| 1833 | FC Dorset S3: W9 «Peter Campbell non ti saluta più come prima», W10 «Legame 75% con Peter Campbell» | da legame 60 in su il perdente dello scontro «con te però non ce l'ha»; il resto dello spogliatoio e gennaio restano come prima (`amico1833`). Nessun numero cambia | `__CPM_NO_G1833` |

Guardiano: `npm run testi-1831` (A esonero vero dalla card della Home + `stanceShift`, B `pattoApplica872`, C `amico1833` + ancora nel file).
Verdi anche: patto-872, patto-880, spogliatoio-871, cessione-878, esonero-1014, maldestro-1245 (caso esonero), testi-1828,
career-invariants, save-compat, test:logic.

Visti senza difetti: campionato e KCC vinti nel diario alla chiusura della stagione (giri 1788/1825), «Ancora dietro» (1828), retrocessione
evitata, prima maglia della Nazionale, Europeo da qualificata e fuori ai gironi col gol dell'eroe, cessione e nuovo arrivato di gennaio.
