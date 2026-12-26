# Giro 2963 · PO-3190 — La barba vista di lato

**Difetto.** Chi ha la barba l'aveva folta davanti e, andando verso l'orecchio, sbiadita in una nuvola chiara, spesso arancione (figurine 37, 336, 286). Misurato sulla trama cotta: davanti all'orecchio restava il 55-65 % dello scuro della barba davanti.

**Causa.** Il ritratto è di fronte e il lato si ricostruisce. Il giro 620 schiariva la basetta riducendo il logaritmo del colore, e un colore di pelle scurito a metà è più carico: arancio. Il giro 2768 scuriva la mandibola moltiplicando la pelle, con lo stesso effetto. La grana era una nuvola, non peli.

**Correzione (src/16, solo cottura della testa).** Il colore dei peli si prende dalla barba che il ritratto mostra dalla bocca in giù (`_pelo2963`); di lato la barba va verso quel colore, schiarito mescolando peli e pelle (`_sfuma2963`), con peli corti che scendono verso il mento (`_peli2963`). Sotto la bocca comincia presto, sopra sfuma sulla guancia (`_avanti2963`). Sui rasati a zero la basetta sfuma salendo. Rosso `__CPM_NO_G2963`, dentro la firma della cache delle teste.

**Risultato.** Di lato resta il 74-85 % dello scuro davanti. Rasati, baffi sottili, pizzetti e chi non ha barba: identici punto per punto. I tempi di cottura nei due bracci differiscono da -13 a +24 % da testa a testa (misura con altri controlli in corso, quindi rumorosa); in una corsa precedente da sola erano pari. `teste-502` verde.

**Guardiano.** `npm run barba-lato-2963` (circa 1 minuto, due bracci, 6 barbe e 4 teste di controllo), nella riga di src/16. Le soglie sono state fissate dopo la misura e riscritte una volta durante il giro, prima della consegna: la prima stesura (85-96 %) faceva una basetta troppo scura secondo `basetta-620`.

**Guardiani cambiati, solo nella prova al contrario.** `barba-angolo-2824`, `barba-bordo-2161` e `basetta-620` nel braccio rosso spengono anche il 2963, che ridipinge la stessa zona e copriva il vecchio difetto. Le soglie sono quelle di prima. In `barba-angolo-2824` la stampa regge una testa rossa non misurabile.

**Controlli verdi sulla versione finale.** barba-lato-2963, barba-angolo-2824, barba-bordo-2161, barba-collo-2768, barba-589, basetta-620, basetta-2359, basette-1844, basetta-rasati-2823, mandibola-2160, stacco-guancia-2503, tempia-capelli-2961, tempia-curva-2358, tempia-pelle-2361, orecchio-2360, aloni-guancia-2362, attaccatura-tinta-2767, rasati-uniformi-2766, raccolti-chiari-2936, crespi-2935, riccioli-1841, cucitura-2741, collo-puntini-2960, pelle-1043, viso-impegni-2663, visi-spogliatoio-2939, teste-502, teste-568, teste-470 (bracci verde e rosso), teste-488, volto-478, mappa-unica. barba-2231 è uscito rosso una volta su tre (1,09 contro 1,15): balla già da prima.
**Non eseguiti:** gate, partita-vera, sentinelle, pelle-240, memoria.

**Resta.** Nelle barbe corte dei rasati (119) davanti la barba del ritratto è un po' più chiara che di lato.

Foto: `giro2963-prima-dopo.jpg`.
