# Giro 3594 · PO-3821 — L'arrivo al primo club da professionista è pronto quando accetti

Antonio, 28/12: «Spingi tutta la notte!»

Il robot (21 carriere, CPU x2) ha trovato l'arrivo al club lento in tutte e tre quelle a fine Primavera: 3,4 · 4,9 · 5,5 s. Dalla Primavera si passa all'arrivo senza firma né visite davanti,
e nessuno preparava lo stadio.

Ora si monta mentre si leggono le offerte, col club dell'offerta principale (`preparaArrivo3594`, src/16). Il tema dell'arrivo dipende dalla stagione: si usa quella che sta per cominciare.
Chi sceglie un altro club lo apre come prima; chi resta in Primavera butta la copia. Rosso `__CPM_NO_G3594`.

Misure (banco, CPU x2): pronto dopo 6,5 s di lettura; accettando, visibile dopo 0,26 s contro 8,6 (bracci in parallelo; da solo il robot dava 3,4-5,5). Accettando in 4 s si apre a metà strada: 4,3 s.
Telefono vero non misurato.

Controllo: `npm run pronta-3594` (accetta · altro club · resta), verde e `:rosso`.
