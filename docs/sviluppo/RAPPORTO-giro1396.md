# Giro 1396 — morale sempre a 92-100: solo misura (nessuna modifica al gioco)

Richiesta del coordinatore (23/12 00:15): da cosa viene il morale, se succede anche nelle carriere che vanno male
o con scelte sbagliate, 2-3 tarature simulate con l'effetto su una stagione. La taratura la sceglie Antonio.

## Come si e' misurato
- Sonda `tests/visual/misura-morale-1396.mjs`: una stagione vera coi gestori veri (`__CPM_CAREER.step`), morale prima
  e dopo ogni passo. Nessuna scelta: i pop-up si chiudono.
- Attribuzione: copia della pagina in cui ogni scrittura `morale: clamp(...)` del codice (138 punti) annota
  chi scrive e di quanto (`__MLOG`, env `MROOT`). La copia vive fuori dal repo; il gioco non cambia.
- Tre carriere: «buona» (club p74, OVR 70, morale 72), «male» (club p52, OVR 55, fiducia 40, morale 50: 4V 4N 26P,
  riserva), «panca» (club p86, OVR 58, fiducia 35, morale 45: fuori squadra).

## Da dove viene
Su una stagione (somma dei movimenti, prima del tetto a 100):

| fonte | buona | male | panca |
|---|---|---|---|
| allenamento automatico, sessione di recupero (+6 l'una, src/18 r.3171) | **+95** (49 volte) | **+180** (45) | **+128** (49) |
| esito delle gare simulate (moD) | +34 / -24 | +12 / -50 | +51 / -18 |
| eventi della settimana | +19 / -5 | +17 / -11 | +6 / -14 |
| ritorno verso 60 (5% a settimana) | -70 | -54 | -61 |
| motivazione (mindDriver) | +4 / -32 | 0 / -40 | +1 / -50 |

La causa e' una sola: quando l'eroe e' stanco l'allenamento automatico mette 1-3 sessioni di **recupero**, e ognuna
da' **+6 di morale**. Dopo ogni gara la fatica sale, quindi quasi ogni settimana arrivano 2-3 recuperi = +12/+18,
contro un ritorno verso 60 di 2-3 punti e una sconfitta che vale -2. Non dipende dai risultati: la carriera con
26 sconfitte su 34 arriva a 97 alla settimana 8.

## Scelte sbagliate
Sui 130 impulsi settimanali con scelta, la scelta peggiore vale in media **+0,5** di morale (minimo -6); nello
spogliatoio +2 (minimo -2). Le scelte sbagliate non lo abbassano in modo visibile: il recupero le copre.

## Tarature simulate (una stagione vera per carriera, stesso codice con una sola costante cambiata)

| taratura | buona media (min-max) | male | panca | settimane >=90 |
|---|---|---|---|---|
| oggi: recupero +6 | 96 (70-100) | 89 (48-100) | 89 (43-99) | 27-36 su 39 |
| A recupero 0 | 60 (49-72) | 39 (27-51) | 49 (37-60) | 0 |
| B recupero +2 | 93 (70-100) | 76 (48-90) | — | 1-30 |
| C recupero solo fino a 65 | 75 (65-93) | 63 (48-74) | 74 (43-88) | 0-1 |
| D recupero solo fino a 55 | 70 (57-80) | 61 (53-81) | — | 0 |

Avvertenza: una stagione per braccio, eventi casuali non seminati: le medie si muovono di circa ±10 fra due giri.

## Consigliata
**D** (il recupero rialza chi e' giu' fino a 55, poi il morale lo fanno risultati ed eventi): nessuno resta a 100,
una carriera che va male non sprofonda sotto 50 per colpa del solo riposo, una buona sta sui 70-80. Correzione di
una riga in `weeklyGrowthFields` (src/18), con guardiano su tre carriere. **Da decidere con Antonio.**
