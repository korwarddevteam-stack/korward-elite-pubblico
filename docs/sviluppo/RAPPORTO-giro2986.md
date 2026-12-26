# Giro 2986 · PO-3213 — fra due momenti si vede il campo, poi subito la scena 3D

**Richiesta (Antonio, 26/12 17:56 e 18:01, dal telefono con la 747):** «Tra un momento saliente e un altro continuano apparentemente a non vedere il campo 2D e prima […] compare una schermata rossa e verde tutto e poi viene caricata la scena» · «dopo le azioni 2D le vedo, però viene sovrapposto con la schermata rossa e verde».

**Causa misurata** (partita vera, corpi 3D accesi, processore a metà, `misura-2986.mjs --rosso`): all'apertura di un momento il campo si smontava subito; al suo posto il velo coi colori del club (`prima2756`) e poi lo stacco d'ingresso dello stesso colore, finché il 3D non era pronto. Colori da 2,1 a 7 s a passaggio; nel tratto 5'-10' il campo si vedeva 1,0-1,2 s.

**Correzione** (src/15, rosso `__CPM_NO_G2986`):
- il campo resta sopra la tela finché la scena è pronta e ferma (3 fotogrammi, pallone al suo posto, stacco finito, 600 ms e 8 fotogrammi di quiete) e finché si è visto 2,5 s; tetto 12 s. La scena sotto si prepara come prima, lo stacco resta nella pagina (il 3D ne legge l'animazione) ma sotto il campo;
- testo d'apertura e suo tempo partono quando la scena si vede;
- in partita niente più velo né stacco coi colori del club; le altre attese 3D (presentazione, ufficio, ingresso in campo…) non cambiano;
- nei soli salienti i primi 5 minuti di ogni tratto durano 0,4 s l'uno, poi 0,14 s come prima.
Vale nei salienti e nella partita sul campo 2D. Non tocca il seguito di un'azione, le scene forzate e la partita tutta in 2D.

**Dopo:** colori 0 ms in tutti i passaggi; campo nel tratto 5'-10' 7,4 s nei salienti (banco lento). Motore: stessi battiti.

**Costo:** su un apparecchio veloce ogni momento si apre circa 1 secondo più tardi (stima dal codice: stacco più 0,6 s di quiete), di più se il campo non si è ancora visto 2,5 s.

**Limiti:** se la scena non è pronta entro 12 s (visto alla prima scena sul banco carico) si passa comunque. Resta lo stacco nero di ~0,3 s fra la fine di un'azione e il campo.

**Controlli:** `campo-2986` verde e rosso, `salienti-2987` verde e rosso, `mappa-unica`, `design-system`, `check-src`. Non girati: gate completo, partita-vera, consegna-lenta-1567, nero-2756. Filmato: project-files giri/2986/prima-dopo.mp4.

**Aggiunta:** `passaggio-476`: risultato e libro mastro identici (258 voci, 2-1); la voce C era rossa perché durante l'attesa il tasto è ancora quello del campo: prova aggiornata, non rigirata dopo il ritocco. `battito-264` ROSSO, ma identico sulla 748 senza questo giro (stesso confronto, fatto in parallelo): al 1' il gesto di una recita è a volte «tackle» invece di «pass» nei soli salienti, scene e risultato uguali. Aperto, non corretto qui.
