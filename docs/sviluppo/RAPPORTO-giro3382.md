# Giro 3382 · PO-3609 · I bambini biondi non sembrano più rasati

**Difetto:** in ospedale e alla scuola calcio i bambini biondi avevano capelli della stessa luce della pelle: della testa si vedeva solo la coda, appesa a una nuca che sembrava nuda.

**Causa:** il materiale dei bambini non ha trama; il biondo di `HAIR_COLS` sulla pelle chiara vale 0,83-1,0 volte la luce della pelle.

**Correzione:** `_chiari3382` in `src/16`: il capello di un bambino sta al massimo a 0,76 volte la luce della sua pelle, stessa tinta, più satura. Chi era già sotto non cambia. Nessun oggetto né trama in più. Rosso `__CPM_NO_G3382`.

**Misura sull'immagine** (`npm run biondi-3382`, luce media dei capelli divisa per quella del viso, 14 bambini):

| bambino di pelle chiara coi capelli chiari | prima | dopo |
|---|---|---|
| ospedale, FC Wolverhampton, 2° | 0,97 | 0,64 |
| ospedale, Verdemar, 3° | 0,81 | 0,58 |
| scuola calcio, Verdemar, 4° | 0,82 | 0,72 |

Un bambino di pelle scura coi capelli chiari come il viso passa da 1,04 a 0,89. Gli altri dieci sono identici.

**Provato e lasciato: parata e ritiro con meno passaggi di disegno.** Ogni corpo è fatto di sette pezzi. Togliendo del tutto un braccio e una gamba a ogni corpo (il massimo che si otterrebbe unendoli) il tempo di un disegno sul banco scende da 13,1 a 12,6 ms nella parata e da 6,8 a 6,5 ms nel ritiro, circa il 4%: non vale il rischio. Misura del processore sul banco, non del telefono.

**Controlli:** biondi-3382, mappa-unica, orlo-pigiama-3288, maniche-fasce-3306, fascia-bambini-3351, bimbi-pelle-1880, bimbo-1108, bimbo-1109, figlio-2575, ospedale-1170, ospedale-1772, scuola-1770 verdi. Non girati: gate, partita-vera, sentinelle.
