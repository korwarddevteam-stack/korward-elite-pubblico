# Giro 3626 · PO-3853 — da infortunato l'infermeria si monta nella Home

La settimana che stai per vivere passa dall'infermeria quando sei infortunato, e si sa già nella Home: ora la scena si monta lì, non dopo il tocco.
Banco CPU x2: chiuso il racconto della settimana si vede dopo 0,8 s invece di 7,7. È pronta dopo circa 6 s di Home; se guarisci prima, la copia si butta.
La condizione che decide se passare dall'infermeria è la stessa di prima, spostata in una funzione sola (`fisio3626`) usata da chi prepara e da chi apre.
Rosso `__CPM_NO_G3626`, controllo `pronta-3626` (riga di src/16 della mappa).

**Limite.** Se l'infortunio arriva mentre corri verso il prossimo momento la scena si monta ancora sul momento (3,9 s sul banco senza rallentamento).
Non girati: gate completo, partita-vera, mappa intera. Telefono vero non provato.
