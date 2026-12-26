# Giri 2945-2947 · PO-3172, 3173, 3174 — il tifo parla la lingua del suo Paese

Richieste di Antonio, 26/12: «Occhio che alcune coreografie durante la partita sono sempre in italiano» e «Occhio ovviamente a non modificare
solo il nome ma anche ciò che ne consegue, coreografie ecc ecc». Contiene già l'unione dei nomi nuovi dei club (f1522e77).

## 2945 · lingua (rosso `__CPM_NO_G2945`)
- Causa: bandieroni, teli, scritte delle coreografie, settore ospiti, Nazionali, serata, parata, ritiro, ospedale, campetto e addio avevano
  frasi fisse in italiano; solo gli striscioni dei club seguivano la lingua. I cori belgi erano in italiano.
- Ora `TIFO2945` (src/10) ha le frasi in 8 lingue (it, en, es, de, fr, pt, nl, tr); le Nazionali hanno nome e motti propri (`NAZ_TIFO2945`,
  16 lingue). Chi aggiunge una scritta dei tifosi passa da `frase2945` / `motto2945`, mai da un testo fisso.
- La curva ospite non dice mai «questa è casa nostra»; una Nazionale non ha anno di fondazione; l'insegna di una Nazionale è nella sua lingua.

## 2946 · nomi nuovi (rosso `__CPM_NO_G2946`)
- Causa: la curva usava la parola più lunga del nome. Rennes e Brest erano entrambe «BRETAGNA», il Monte Carlo «MONTE», Parigi «ÎLE-DE-FRANCE».
- Ora `tokenCitta2946` dice la città (RENNES, BREST, PARIS) o il nome intero se le parole stanno insieme (SAN SEBASTIÁN, MONTE CARLO).
  Sciarpe e coreografie non usano mai abbreviazioni col punto (`nomeCurva2946`).
- Guardati in foto con FC Concarneau Bretagna, FC San Sebastián e FC Lione: coreografia, bandierone, striscioni, tabellone, insegna, pullman.
  Il tabellone in alto usa il nome corto già esistente («SAN SEBAS.»).

## 2947 · motto leggibile (rosso `__CPM_NO_G2947`)
- Con colori vicini (blu e rosso, rosso e verde, oro su bianco) sigla e motto del bandierone, sigle delle bandiere e nomi sulle sciarpe si perdevano. Sotto 3,3 a 1 di contrasto
  diventano bianchi o quasi neri.

## Prove
Guardiano `lingua-tifo-2945` (regola su tutti i club e le Nazionali, più 6 partite), verde e rosso. Ganci di prova: `__CPM_SQ2945F`,
`CPM_SQUADRE=casa,ospiti` in `foto-1670.mjs` e `film-ingresso-2471.mjs`. Elenco dei guardiani rifatti nel messaggio al treno.
`tifo-1730` contava i triangoli mentre i calciatori attraversavano il quadro e ballava sulla stessa build: ora misura a scena ferma.
`presentazione-2559` è rosso anche sulla 7.999.738 (tele oltre il 2%), non viene da questi giri.
Non eseguiti: mappa intera e 17 sentinelle (al treno). Le frasi in giapponese, coreano, arabo e nelle altre lingue delle Nazionali non sono state
rilette da un madrelingua.
