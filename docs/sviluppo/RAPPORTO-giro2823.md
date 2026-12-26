# Giro 2823 · PO-3050 — basetta dei rasati senza macchia accanto all'orecchio

**Difetto.** Nei rasati con la barba, visti di lato, in cima alla basetta c'era una macchiolina grigio-scura.

**Causa.** La cima della basetta era piu' scura della ricrescita e, stando dentro la maschera dei capelli, prendeva la tinta dei capelli.

**Correzione** (src/16, `_g2823()`, solo preparazione della testa). In quel punto la barba sfuma nel colore vero della ricrescita accanto. Interruttore `window.__CPM_NO_G2823`.

**Misura** (10 teste, le piu' colpite di un censimento di 27). Toppa scura: mediana 23,3 % → 0 %.

**Guardiano.** `npm run basetta-rasati-2823` (due bracci), nella riga di src/16.

**Prove e limiti.** Le stesse del giro 2824, consegnato insieme: vedi `RAPPORTO-giro2824.md`. Foto: `giro2823-prima-dopo.jpg` (figurine 807, 299, 990).
