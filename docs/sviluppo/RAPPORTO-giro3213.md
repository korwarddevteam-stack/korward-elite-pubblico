# Giro 3213 · PO-3440 — La rincorsa del rigore si vede tutta

## Nota di versione
Rigori: il tuo giocatore prende una rincorsa vera di cinque metri e la vedi tutta, col pallone fermo sul dischetto fino al colpo.

## Misura e causa
Scena gi5 a passo fisso: il calcio partiva 0,73 s dopo la scelta, e i primi 0,40 s sono coperti dallo stacco nero. Alla riapertura l'eroe era già a 1,2 u dal pallone: la rincorsa scritta nella clip (1,5 u) finiva sotto il nero.

## Correzione (rosso `__CPM_NO_G3213`, src/12)
Stessa leva della punizione (giro 3211): prima della clip 3,4 u di corsa in 1,15 s di scena. Volo del pallone, gesto, portiere e compagni aspettano. La clip del rigore parte da ferma: l'ultimo tratto di corsa si scioglie nel suo primo passo, altrimenti l'eroe esitava due fotogrammi davanti al pallone. Finita la corsa il tempo scende a 0,6 in un quarto di secondo e risale dopo il colpo: la clip gira a 1,73 volte la ripresa, prima il calcio cadeva dentro la risalita del rallentatore e si vedeva a velocità vera; senza questo il piede faceva 0,37 u a fotogramma e arrivava a 21 cm dal pallone. Ora 14 cm (soglia 20), pallone fermo, partenza nel fotogramma del contatto. Esito, punto d'arrivo e probabilità non cambiano. La scena dura circa 1,4 s in più. Le serie di rigori non passano da qui.

## Risultato (guardiano `rigore-rincorsa-3213`, ~1 min)
Alla riapertura l'eroe è a 4,8 u (prima 1,2), corre almeno 4,3 u in vista (prima 1,0-1,2), il pallone non si sposta, nessun fotogramma sotto 0,07 u negli ultimi 0,7 s (prima 0,02).

## Prove riparate, non il gioco
- `muro-capriola-2429`: il braccio rosso guardava la clip sorteggiata, che può essere quella giusta anche senza correzione; ora guarda il mazzo da cui il muro pesca.
- `esultanze-2374`: verde tre esultanze diverse su tre, rosso almeno due uguali (la voce unica non capita più dal giro 3211).
- `gesto-177`: leggeva 0 fotogrammi, perché dal giro 1950 il gioco aggiorna le matrici senza passare dalla scena. Ora misura di nuovo. Resta rosso su un solo punto, che c'era già: il piede d'appoggio scorre 3,8 cm a fotogramma (soglia 3; prima di questo giro 4,3).
- `legno-rete-1761`, braccio rosso A: il caso è coperto anche dal giro 3211, ora spento insieme.
- `guanti-gol-3137`: semi scelti di nuovo (16 e 17). Coi semi 9 e 10 il verde passa a 0,46-0,50 u dal corpo: vicino, non sulle dita.
- `intro-292`: aspetta la fine dell'intro invece di un tempo fisso.
- Restano rossi: `palo-2135` (camera: in 13 scene provate il caso non capita più nemmeno col braccio rosso), `duello-motore-2147` e `arriva-col-pallone-2320` (la partita campione non ha più il caso).
