# Giro 1141 (PO-1367, numeri provvisori da confermare col treno) · europa-530 rosso: strumento

Fonte: giro 1133 sez. D, «[A] il rollover legge postiEuropa530 in 1 punto su 2».
Causa: il controllo statico cercava `postiEuropa530(p.club?.lg)-1`; dal giro 717 il secondo punto del
rollover (src/18, `_epos<=postiEuropa530(_euC717?.lg)-1`) legge il club di fine stagione `_euC717`
(al rientro dal prestito e' il club d'origine). Il gioco usa ancora la regola unica: nessun difetto.
Correzione: la regex accetta anche `_euC717?.lg`. Nessun file di gioco toccato.
Misure: conteggio 2/2 (sostituendo quel punto con un numero fisso scende a 1 → rosso); europa-530 completo VERDE.
