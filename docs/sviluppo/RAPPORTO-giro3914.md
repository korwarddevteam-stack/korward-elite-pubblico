# Giro 3914 · PO-4141 — Chi riceve l'assist spalle alla porta si gira col pallone, poi calcia

- **Richiesta** (Antonio, 30/12): «quando faccio un assist a un compagno ed è spalle alla porta, deve girarsi in maniera più naturale. Il movimento è poco fluido e molto meccanico.»
- **Difetto**: partite vere, semi 1001 e 1002, assist riusciti. Il compagno che riceve di spalle (123, 164 e 153 gradi da girare) resta inchiodato 0,5-0,8 s, poi ruota tutto d'un pezzo in 0,3-0,4 s mentre sta già calciando. In più restava sospeso sul prato mentre fermava il pallone.
- **Causa**: nessun gesto di girata: il corpo stava fermo sullo stop e a voltarlo era il calcio. La sospensione è il saltello di chi riceve (`_rcvT`, 0,35 u), pensato per i palloni alti e usato anche per quelli a terra; spegneva pure la regola dei passi.
- **Correzione** (`src/12`): oltre 65 gradi dalla porta il compagno ferma il pallone, si abbassa, apre spalle e testa per primi, ruota coi passi portando il pallone in due tocchi e arriva al calcio già rivolto alla porta. Si gira dal lato opposto al difensore; con un difensore addosso e un angolo grande parte con una finta di corpo dall'altra parte; sotto 65 gradi resta il tiro di prima intenzione. Niente saltello sul pallone a terra. Durata, esito e motore non cambiano. Rosso `__CPM_NO_G3914`.
- **Misura** (seme 1001 azione 3): girato prima del calcio 139 gradi contro 37; durante il calcio 24 gradi contro 113; piede più basso a 0,17 u contro 0,45; tempo fino al calcio uguale (0,63 s).
- **Eroe**: 12 azioni «spalle alla porta» nate in partita più gi69 e gi123: si gira in corsa prima del calcio, difetto non presente, nessuna modifica.
- **Guardiano**: `girata-compagno-3914` (verde + rosso).
- **Adeguati** (3914 spento nei due bracci, giudicano la scena di prima): gira-pallone-2934, stop-1891.
- **Verdi**: gira-pallone-2934, stop-1891, piede-pallone-1887, tiro-compagno-1888, doppio-calcio-1885, gira-passi-3763, consegna-1892, consegna-2140, compagno-sbaglia-2141, molla-compagno-3484, marcatore-vero-3169, tiro-centrocampo-3653, frozen-mate, finalizzatore-415, volano-366, accompagna-ripartenza-3913, mappa-unica, test:logic.
- **Non giudicato, uguale col giro spento**: arriva-col-pallone-2320 (nessun compagno riceve nella sua scena).
- **Non girati**: gate completo, partita-vera, career-critical.
