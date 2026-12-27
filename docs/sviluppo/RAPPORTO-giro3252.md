# Giro 3252 (PO-3479): tiro o testa falliti, la porta non esce di lato

**Richiesta.** Avanzo del lavoro sui gesti (Antonio 27/12, parole riportate dal coordinatore: «la preparazione dei gesti in generale»): tiro-perso-3122 era rosso su gi61, tiro murato.
**Difetto.** Con un avversario a un passo la camera del finale sceglie un lato piu' aperto e la porta esce dal quadro (1,28 mezzi quadri dal centro). Dipende da dove si trovano i corpi: lo stesso banco da' due versioni.
**Correzione.** `src/12`, blocco O9: nei momenti che contano, tiro o testa falliti, lo sguardo si sposta verso la porta quanto basta (l'eroe va di lato, mai oltre 0,62 del semiquadro). La camera non cambia posto.
**Misura.** gi61: porta a 0,75, eroe a -0,47, tutti e due dentro. gi76 invariata (porta 0,57, eroe al centro).
**Guardiano.** `tiro-perso-3122` (verde piu' rosso del 3122). Interruttore `__CPM_NO_G3252`: un braccio rosso suo non c'e', perche' senza correzione la scena esce fuori solo nella versione col corpo vicino.
**Verdi.** tiro-perso-3122, parata-porta-2206, intercetto-porta-2970, passaggio-lungo-3168.
**Controlli adeguati.** contrasto-1978: il braccio rosso si giudica contro il verde (dal giro 3202 la camera alta sta a 0,20, limite vecchio 0,17). Le soglie del verde sono le stesse.
**Rossi non di questo giro.** contrasto-1978 gi155: in una delle due versioni della scena l'avversario battuto copre l'eroe per 11 fotogrammi (0,35 s). Non corretto: passa davanti in 0,2 s e per evitarlo la camera dovrebbe scattare.
