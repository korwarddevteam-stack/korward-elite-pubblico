# Giri 3261 / PO-3488 e 3262 / PO-3489: lancio e cross piu' naturali

**Richiesta** (Antonio 27/12, riportata dal coordinatore): «i tiri, colpi di testa ecc possono diventare ancora più naturali», «la preparazione dei gesti in generale». Solo difetti visti in partita vera.

## 3261: chi passa ha lo spazio per calciare
- **Difetto** (seme 431, secondo highlight «Lancio smarcante»): il marcatore era disegnato a 0,86 u dall'eroe e a 0,56 dal pallone nel momento del calcio.
- **Correzione**: lo spazio dei giri 2845/2848/3255 vale anche per passaggi (non uno-due) e cross. Solo disegno. Rosso `__CPM_NO_G3261`.
- **Misura**: 1,28 u dall'eroe e 0,91 dal pallone. Guardiano `spazio-passaggio-3261`.

## 3262: dopo il lancio e il cross la gamba si ferma all'anca
- **Difetto** (stessa scena): dopo il calcio il piede saliva a 1,93, sopra la testa (1,84). La tabella del giro 576 aggiungeva 45-50 gradi di coscia al tiro in corsa, che la porta gia' in orizzontale.
- **Correzione**: dal contatto in poi quel di piu' non c'e' e il ginocchio si piega. Caricamento, contatto e durata non cambiano. Rosso `__CPM_NO_G3262`.
- **Misura**: piede massimo 1,42; sopra il bacino 63 -> 25 cm (lancio), 51 -> 23 cm (cross). Guardiano `gamba-lancio-3262`.

**Verdi**: mappa-unica, passaggio-lungo-3168, cross-corsa-3203, intercetto-porta-2970, dopo-passaggio-3204, corsia-tiro-2849, marcatore-vero-3169, spazio-tiro-2845, largo-eroe-3255, passaggi-576 (braccio verde dopo l'adeguamento, rosso prima).

**Controllo adeguato**: `passaggi-576` pretendeva che nel lancio in corsa il piede salisse almeno 15 cm piu' che nel tiro, cioe' il difetto. Ora chiede fra 0 e 45 cm sopra il bacino (prima 63).
