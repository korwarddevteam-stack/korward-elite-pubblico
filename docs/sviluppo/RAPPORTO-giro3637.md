# Giro 3637 · PO-3864 — Le giacche sul telefono si buttano solo quando cambia chi le dipinge

**Richiesta** (PO, 28/12): «il caricamento è molto lento, a volte diversi secondi».

## Causa misurata
L'impronta degli abiti (3436) prendeva il testo di tutto `kitCG489`: divise, scarpe, stemmi, pantaloni. Nelle ultime 40 versioni quel blocco e' cambiato 11 volte, il pittore degli abiti 4. Sette volte le giacche gia' pronte si sono buttate per niente, e la prima scena le ridipingeva.

## Correzione
`_firma3436` usa `_firma3636('abiti')`: solo i pezzi del pittore (`_giaccaTexG573`, `_shirtGeoMap`, `_liscia581`, `_hexRGB`) e le funzioni di modulo che chiama. Nessun disegno cambia. Il processo a parte (3435) resta com'era.

## Guardiano
`npm run firme-3637`: S (statico) niente di cio' che il pittore usa resta fuori dall'impronta; A cambiati `_vesti573g` e `_applyHyperKit` l'impronta degli abiti resta; B cambiato ognuno dei 13 pezzi di pittore, cambia l'impronta giusta e solo quella. Rosso `__CPM_NO_G3637`.

## Non girati
gate, partita-vera, sentinelle, career-critical: al treno.
