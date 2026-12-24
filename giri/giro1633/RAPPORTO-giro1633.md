# Giro 1633 — margine a immagine identica: dove va il fotogramma dell'highlight

Richiesta (coordinatore 24/12 notte): guadagnare margine dove l'immagine resta identica, prima che stadi e highlights «WOW»
aggiungano grafica. Esito: **nessuna correzione**: le due strade provate non danno margine a immagine identica. Solo rapporto.

## Dove va il fotogramma (banco, notte, gi14, conclusione con esito riuscito, CPU x4, profilo CPU di 8 s)
Del tempo occupato (3,4 s su 9,8):
- disegno three.js 1,39 s (40%): di cui renderBufferDirect 0,71 s, caricamento delle uniform 0,22 s;
- cottura delle teste in coda (_msg534, sfocature scatG e chioma _capelli474g) 0,66 s (19%);
- animazione dei corpi (_updateAvatarMixerLod) 0,49 s (14%), postura 0,21 s, passi 0,14 s.

Disegni per fotogramma in scelta: 238, di cui 107 corpi (22 giocatori, arbitro e panchina: ~5 pezzi ciascuno con materiale proprio),
83 stadio, 41 bordo campo e cartelloni, 5 sprite, 2 ombre; 49 trasparenti, 27 a istanze.

## Strade provate
1. **Stadio unito per materiale** (prova dalla sonda: 122 pezzi opachi fermi in 18 maglie): disegni 239 → 225 (i pezzi fuori dal
   quadro non si disegnavano già), JS mediana 42,6 → 41,0 ms (dentro il rumore del banco), e l'immagine non resta identica
   (34.858 pixel su 333.330 diversi oltre 2 livelli, a fotogramma fermo). Scartata.
2. **Animazione dei corpi**: c'è già una cadenza per distanza e per inquadratura (corpi fuori quadro 1 fotogramma su 4, lontani 1 su 3).
   Abbassarla ancora cambia il movimento: non è a immagine identica. Non toccata.

## Aperto
- La cottura delle teste gira anche durante la conclusione sul banco (19% del tempo). Sul banco le scene sono forzate una dopo l'altra
  e portano corpi nuovi; non ho misurato se capita anche nella partita vera. Se capita, rimandarla a fine azione cambierebbe solo
  quando la testa diventa definitiva, non l'immagine finale: da misurare prima di decidere.
- I 107 disegni dei corpi sono la voce più grande; ridurli vuol dire unire maglie e materiali dei vestiti, cioè toccare il disegno.

Sonde (non nel repo): /tmp/sonde/_m1633.mjs (conteggio disegni e profilo), /tmp/sonde/_u1633.mjs (prova di unione).
Non confermato sul telefono.
