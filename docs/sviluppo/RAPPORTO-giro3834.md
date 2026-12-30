# Giro 3834 (PO-4061) — Chi devia il tiro non rotola nelle gambe dell'eroe

**Richiesta** (Antonio): «i tiri, colpi di testa ecc possono diventare ancora più naturali»; «cura le scene 3d».

**Difetto.** Partita vera, seme 642 hl 3 «Tiro di potenza»: Okoro devia il tiro in scivolata e poi rotola con la testa dentro le gambe dell'eroe che ha appena calciato.

**Causa.** Chi devia il tiro pescava a caso fra le scivolate. `mx-soccer-tackle-3` e' un tuffo con rotolamento, `mx-soccer-tackle` cade all'indietro: chi devia arriva a un passo da chi calcia, quindi il corpo gli finisce addosso.

**Correzione** (`src/12`, `_scegliGesto23` e `_arma628`). Chi mette il piede sul tiro scivola a gamba distesa (`mx-soccer-tackle-2`), come gia' chi mura (giro 2429). Rosso `__CPM_NO_G3834`. Esito, pallone e durata uguali.

**Misura.** Distanza minima fra testa o schiena del difensore e gambe dell'eroe: da 0,19-0,21 u a 0,89-1,02 u (tre prove). Scena riguardata con la camera vera. Resta: rialzandosi il difensore passa per un attimo davanti all'eroe.

**Guardiano.** `npm run deviatore-gambe-3834` (~90 s, verde + rosso).

**Guardiano adeguato.** `deviazione-628`: i due bracci 675 provano la gamba alzata delle altre due scivolate, che chi devia non usa piu'; li' il 3834 e' spento. Soglie invariate.

**Verdi.** deviatore-gambe-3834, deviazione-628 (bracci verde e rosso675, giocati separati), muro-capriola-2429, fallo-763, strada-libera-3833, tiro-passato-2318 (rosso una volta accanto a un altro guardiano, verde da solo; verde anche prima), angolo-642, mappa-unica, test:logic.

**Non girati.** Gate completo, partita-vera, career-critical; bracci rosso e verde675 di deviazione-628.

**Dopo l'unione con la 7.999.819.** Verdi: deviatore-gambe-3834, muro-compagno-3832, continua-corsa-3831, mappa-unica. strada-libera-3833 e' uscito rosso una volta (una prova verde a 1,18 u contro 1,6 chiesti); in altre 34 prove del solo braccio verde, anche a macchina carica, sempre 4,2 u o piu'. Causa della prova isolata non trovata; soglia invariata.
