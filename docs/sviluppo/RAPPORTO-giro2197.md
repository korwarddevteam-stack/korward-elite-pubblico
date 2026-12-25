# Giro 2197 · PO-2424 — la mappa delle ombre si ridisegna solo quando cambia qualcosa che fa ombra

**Causa misurata.** Sul telefono i corpi non fanno ombra (`castShadow` solo sul PC): le ombre vengono da 10 oggetti fermi
(4 bandierine e 6 pali, sotto lo stadio) e da un sole fermo. Three rifaceva comunque la mappa delle ombre a ogni fotogramma:
visita dell'albero visibile (a gi14: 1.779 nodi, 1.050 ossa), cambio di bersaglio e pulizia sulla scheda grafica.

**Correzione (src/12, `_ombre2197` dentro `_disegna1525`).** Solo nel disegno principale, solo con le matrici già aggiornate
(giro 1950): un'impronta di tutto ciò che decide la mappa (per ogni oggetto che fa ombra e visibile: matrice, geometria e sua
versione, intervallo, materiali con lato, alphaTest, mappe; per ogni luce con ombra: matrice, bersaglio, camera dell'ombra,
bias, dimensioni; tipo della mappa; strati della camera). Se l'impronta non cambia la mappa resta quella di prima. Rifatta
sempre se fa ombra un oggetto scheletrato, a morfologie, a istanze o con materiale di profondità proprio (sul PC i corpi:
lì non cambia niente), se qualcun altro ha disegnato le ombre nel frattempo, o se il contesto grafico è tornato.
Rosso `__CPM_NO_G2197`.

**Misure (banco, senza scheda grafica: indicative).**
- Telefono 412x915, gi14/50/79/161: mappa rifatta 21-22 volte su ~405 fotogrammi (prima: sempre).
- PC 1280x800: rifatta 145-159 volte su 145-159 (come prima).
- Pixel: 16 prove su 16 identici fra mappa tenuta e mappa rifatta, telefono e PC; in 8 prove telefono e 16 PC le ombre si
  vedono davvero nel quadro (togliendole i pixel cambiano).
- Tempo del disegno principale, gi14, CPU x4, finestre alternate da 2,5 s: mediana 22,7 ms con il giro, 24,0 ms senza
  (143/144 fotogrammi). Sul telefono vero il guadagno sta soprattutto sulla scheda grafica, che il banco non misura.

**Guardiano** `npm run ombre-2197` (verde + rosso). Riga della MAPPA src/12-13 e riga del file.
