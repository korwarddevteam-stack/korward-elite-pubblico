# Giro 1266 · PO-1493 — Una sola testata per le finestre di chi ti parla

**Perché.** Il censimento del giro 1246 ha trovato teste diverse per finestre dello stesso tipo (chi ti parla + cosa succede):
l'impulso della settimana con l'occhiello sopra e la casella a sinistra, la verifica trimestrale del mister centrata con l'emoji
nell'occhiello, «Il mister ti cerca» col volto a 52 e il nome colorato.

**Cosa cambia.** Nuovo pezzo del kit `TestaFinestra1266` (src/11): a sinistra il volto o l'icona (44), a destra occhiello maiuscolo
piccolo, titolo, riga di dettaglio colorata. Lo usano impulso/spogliatoio della settimana, verifica trimestrale (ora allineata a
sinistra, con «Forma ottima / nella media / bassa» come riga di dettaglio, gli stessi tre esiti del diario) e «Il mister ti cerca» /
colloquio col mister. L'occhiello dell'impulso dice solo «Settimana N» (il club è già in testa alla Home; a 360 px col testo grande
andava su due righe). Testi, scelte ed effetti non cambiano. Rosso `__CPM_NO_G1266`: le teste di prima.

**Misure** (guardiano `testa-1266`, tre finestre vere a 360/130% e 412/100%): 6/6 teste comuni, prima cosa della finestra, volto
44 px, a sinistra, titolo intero; occhiello/titolo uguali fra le tre (15,6/22,1 px a 130%, 12/17 px a 100%). Rosso: 0/6.

**Controlli girati:** testa-1266 verde+rosso · mister-1248 · scelte-201 · procuratore-984 · test:logic 81/81 · design-system ·
griglia-mobile.

Foto: giri/giro1266/testa-prima-dopo.jpg (nei file di progetto).
