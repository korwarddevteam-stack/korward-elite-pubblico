# Giro 1666 — Nazionale e tornei d'estate per intero

Carriera vera di due stagioni (Italia, FC Bologna, OVR 80, sonda `misura-racconti-1480`, 185 passi), con la Coppa delle Nazioni
d'estate in S1 e le qualificazioni e la fase finale dell'Europeo in S2. La sonda ora annota anche i fatti della Nazionale
(presenze, `euroMondiale`, `natCup`).

## Difetti trovati e corretti
1. **Un avviso rimasto in coda usciva settimane dopo.** Alla 1ª settimana della S2 compariva «Italia · Qualificazioni Europeo ·
   giornata 4 di 8 (sim): 0–0 vs Turchia · Cap #9», la gara della sosta della settimana 35, dopo la Coppa delle Nazioni d'estate.
   Causa: gli avvisi trattenuti da un'intervista o da una scena a tutto schermo (`iv247`) non scadevano mai. Ora scadono se sono
   piu' vecchi della settimana prima (alla 1ª settimana, la settimana prima e' la 39 della stagione precedente). src/18 `_drainNotif`.
2. **In Home restava «siamo all'Europeo! La fase finale si gioca in estate» a fase finale finita.** Alla settimana 39 della S2,
   coi gironi giocati (1 punto su 9) e l'Italia fuori, la card dell'esito delle qualificazioni era ancora li'. Ora esce in Home solo
   finche' non si gioca la prima partita della fase finale; nel pannello Nazione resta. src/17 `CardCammino440`.

## Controllato e coerente
Coppa delle Nazioni (3 gare + finale, punti 3/6/9, «Girone: 9/9 punti · Finale 0–1»), qualificazioni 8 giornate e punti del
girone, «PROSSIMA · EUROPEO · GIRONE · GIORNATA n/3», «Punti gironi» che seguono le gare, presenze che salgono solo con le gare.

## Guardiano
`npm run testi-1666` (verde + rosso `__CPM_NO_G1666`): avviso di 3 settimane prima scartato, della settimana prima mostrato,
passaggio di stagione 35 → 1 scartato e 39 → 1 mostrato; card delle qualificazioni visibile appena qualificati, tolta dopo due gare
dei gironi e da eliminati. Gancio di sola sonda `__CPM_CAREER.toast1666`.
Verdi: testi-1666, testi-1664, testi-1665, toast-247, toast-intervista-247, toast-scena-1307, toast-scene-1308, cammino-440,
estate-723, save-compat, test:logic. Non girati: griglia-mobile, design-system.

Voce nuova: alla fine dei gironi persi dell'Europeo la Home non racconta l'eliminazione (solo i punti); da guardare nel prossimo giro.
