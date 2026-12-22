# Giro 1229 · PO-1456 · corpi-657 (rosso del treno)

**Esito: difetto dello strumento, non del gioco.** Nessuna modifica al codice di gioco.

## Cosa misuravo
`corpi-657` ha tre scene verdi (fallo da dietro gi120, finta gi110 riuscita e sbagliata) e un braccio rosso
(`__CPM_NO_G657`) che deve far tornare due difetti: **A** corpi compenetrati nel fallo da dietro, **B** finta
(«velo») sotto lo stacco nero.

## Misure
| Corsa | Verde | Rosso A | Rosso B |
|---|---|---|---|
| prima, CPU normale | 3/3 | visto | visto (6/9 al buio) |
| prima, `CPM_CPU_LENTO=6` (runner) | 3/3 | 1 su 3 (corpi 0,16 · 0,66 · 0,74) | **non visto** (8/9 fuori dal nero) |
| dopo, CPU normale | 3/3 senza difetti | 3 su 3 (una volta alla 3ª pagina) | 3 su 3 (8-9/29 al buio) |
| dopo, `CPM_CPU_LENTO=6` | 3/3 senza difetti | 3 su 3 (0,36 · 0,22 · 0,18) | 3 su 3 |

## Cause
- **B:** il velo nascosto dal nero dipende da quanti fotogrammi cadono dentro lo stacco (`_CUT471`, millisecondi
  reali): col processore lento ne cadono pochi. Il rosso B conta ora anche il meccanismo: finta tenuta mentre il
  nero e' vivo (`finta.buio >= 1` su almeno 3 fotogrammi), non solo la quota.
- **A:** il contatto a correzione spenta dipende da un volo non seedato: corpi a 0,14-0,37 in 7 corse su 11, a
  0,66-0,98 nelle altre, a qualunque ritmo. Due rimedi: tempo di scena a passo fisso (`__CPM_DT60`, 1/60 per
  fotogramma come sul telefono) e **ripetizione dichiarata** del solo rosso A fino a 3 pagine nuove (stampata
  «↻ ripetizione N di 3»). Il verde non si ripete piu' di prima. Nessuna soglia cambiata.

## Guardiano
- `npm run corpi-1229` = `CPM_NO_M1229=1` (sonda com'era: niente passo fisso, niente ripetizione, solo quota per B)
  col processore lento e solo il rosso: **deve uscire ≠0**, e lo fa.
- Riga MAPPA accanto a `corpi-657`.
