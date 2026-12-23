# Giro 1515 — valori fermi a un estremo: solo misura (gioco NON toccato)

Richiesta del coordinatore (23/12 16:05 Roma): come il morale, cercare valori che restano fermi e quindi non contano.
Popolarita' esclusa (gia' decisa, giro 1511).

## Come
Sonda `tests/visual/misura-valori-1515.mjs` (= misura-morale-1396 + fatica, intesa, preparatore, vice-mister, presidente
`rapporto1008`, OVR): tre stagioni vere coi gestori veri, gare simulate, nessuna scelta. Tre carriere: buona (p74, OVR 70),
cattiva (p52, OVR 55, fiducia 40: 23-27 sconfitte a stagione), panchina (p86, OVR 58, fiducia 35). Una stagione per giro,
eventi non seminati: le medie si muovono di qualche punto fra due giri.

## Oggi (media per stagione S1 · S2 · S3)
| valore | buona | cattiva | panchina | giudizio |
|---|---|---|---|---|
| forma | 69 · 68 · 67 | 70 · 66 · 71 | 72 · 70 · 70 | **ferma**: uguale con 13 o 5 vittorie |
| preparatore | 64 · 91 · **100** | 63 · 90 · **100** | 64 · 91 · **100** | **fermo a 100** dalla meta' della 2a stagione |
| vice-mister | 51 · 52 · 52 | 50 · 50 · 50 | 50 · 50 · 50 | **fermo a 50** |
| fatica | 39 · 38 · 35 | 39 · 39 · 36 | 39 · 37 · 36 | si muove (10-58) |
| fiducia del mister | 63 · 71 · 55 | 42 · 49 · 53 | 35 · 31 · 36 | si muove |
| intesa coi compagni | 55 · 69 · 80 | 40 · 28 · 37 (8 settimane a 0) | 73 · 83 · 88 | si muove |
| presidente | 0 | 0 | 0 | si muove solo con promesse, cessioni, conferenza, rinnovo: neutro, non a un estremo |

## Perche'
- **Forma** (src/18 r.~5194, gara simulata): sale di 2 sotto 68, scende di 2 sopra 82, il risultato non conta. In una gara
  giocata dal vivo conta (+8 vittoria, +2 pari, -5 sconfitta, r.~5809). Chi simula ha sempre forma 68-70.
- **Preparatore** (`weeklyStaffRel`, r.~5010): +1 ogni settimana con fatica <= 45; l'allenamento automatico tiene la fatica a
  35-45, quindi sale sempre. Effetto a 100: -5 di fatica a settimana in piu' e recupero anticipato dagli infortuni, per tutti.
- **Vice-mister**: +1 solo con forma >= 72 E fiducia >= 60; simulando la forma non arriva a 72. Si muove solo col voto di una
  gara dal vivo (>= 7,5 / <= 5).

## Tarature simulate (copia locale, stesso codice con una regola cambiata; media S1 · S2 · S3)
| opzione | forma buona | forma cattiva | preparatore buona | preparatore cattiva |
|---|---|---|---|---|
| oggi | 69 · 68 · 67 | 70 · 66 · 71 | 64 · 91 · 100 | 63 · 90 · 100 |
| A forma come dal vivo (+8/+2/-5) · preparatore +1 solo con fatica <= 30, -1 oltre 60 | 83 · 77 · 81 (tocca 95) | 57 · 60 · 69 | 54 · 60 · 68 (sale piano) | 55 · 62 · 71 |
| B forma a meta' (+4/+1/-3) · preparatore torna verso 60 come fiducia e intesa | 76 · 72 · 76 | 66 · 49 · 62 | 62 · 75 · 80 (si ferma a ~80) | 62 · 76 · 78 |

Il vice-mister resta a 49-53 in tutte le prove: con la regola di oggi (forma >= 72 e fiducia >= 60) serve anche una sua
taratura. Decide Antonio. Le opzioni stanno nel messaggio al coordinatore.
