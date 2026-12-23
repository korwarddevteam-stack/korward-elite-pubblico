# Giro 1425 (PO-1652) — match-sequence giudicato su GitHub Actions

Richiesta del coordinatore (23/12 01:45): far girare su GitHub Actions il controllo sulla sequenza della cronaca rimasto senza
verdetto dopo i giri 1397-1398 (in sessione una corsa era «CIECO: 1 confronti senza abbastanza righe», la seconda uccisa da un
riavvio dell'ambiente).

Workflow `.github/workflows/cronaca-1425.yml` (push sul ramo che tocca il file, o a mano): quattro lavori in parallelo,
`match-sequence` due volte, `commento-1398`, `voci-1397`, sul commit 9a00373 (= 9127a26 + il workflow).

Corsa 51221581315, tutti e quattro **verdi**:
- match-sequence ×2: 1x/1x, 2x/2x, 1x/2x prefisso identico 65/65 = 100% in entrambe; «le tre velocita' raccontano la stessa
  partita». Il «CIECO» della sessione era la macchina lenta (meno righe in tempo), non la seconda voce della cronaca.
- commento-1398 e voci-1397 verdi anche lassu'.
