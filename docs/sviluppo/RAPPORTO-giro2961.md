# Giro 2961 · PO-3188 · I capelli degli stempiati scendono davanti all'orecchio

- **Richiesta:** «migliora tutti i dettagli 3D» (Antonio).
- **Difetto:** nei giocatori stempiati l'attaccatura di lato tagliava in diagonale dalla fronte all'orecchio; la basetta restava una toppa staccata dai capelli.
- **Correzione:** `_tempia2961` (src/16, dentro la mappa dei capelli di `_modello470`): sulle tempie scoperte (oltre 9-14 mm) i capelli arrivano a una linea propria (`FRONTE2961`) che scende davanti all'orecchio fino alla basetta. Solo teste non rasate, cottura in piu' trascurabile, nessun triangolo ne' programma. Rosso `window.__CPM_NO_G2961` (nella firma della cottura).
- **Misura (striscia davanti all'orecchio coperta di capelli, figurine 336, 37, 822, 329):** 100 % contro 4-55 %; due teste di controllo (809, 663) identiche.
- **Guardiano:** `npm run tempia-capelli-2961` (~15 s, verde + rosso).
- **Taratura:** la curva sta dentro i due controlli che la misurano: teste-568 S1 30,0 mm (limite 32), tempia-2158 una testa su 40 oltre 3 mm (limite 2).
- **Prove verdi:** 51 guardiani sulle teste, fra cui teste-470 (tutti i bracci), teste-502, teste-568, visi-493, tempia-2089/2158/2358/2361, basetta-620/2359/2823, barba-589/2161/2768/2824, ricci-2090/2740, capelli-2230 (infermeria, spogliatoio, firma, presentazione, autografi, scuola, spot, ospedale), viso-intero-2622, visi-spogliatoio-2939, mappa-unica.
- **Rossi che ballano gia' prima, non dovuti a questo giro:** pelle-1043 (viso dell'eroe nello spot, limite 6): 6,2-6,3 con la correzione, 6,3 anche con la correzione spenta, 5,8 · 5,8 · 6,1 sulla versione precedente. viso-impegni-2663 (spot): rosso 3 volte su 3 sulla versione precedente, con questo giro rosso 2 e verde 3. Da rendere stabili nel prossimo giro.
- **Non girati:** attaccatura-414 (braccio notte gia' rosso prima), capelli-2230 su beneficenza/fisio/zonamista/bordocampo, gate completo, partita-vera, sentinelle.
