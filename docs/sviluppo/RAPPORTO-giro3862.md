# Giro 3862 · PO-4089 · «Nazionale» senza rifare le rose al tocco

**Difetto misurato** (dist-web, processore x4, salvataggio S12): il primo tocco su «Nazionale» (scheda Tu) ferma la pagina 0,42-0,61 s (3 aperture).
Profilo: ~0,33 s in `_candidati947`, che genera le rose di tutti i club (252 passi) per scegliere i convocabili.

**Correzione**: la passata e' un generatore, un passo per club (`_candG3862`, src/09); `scaldaConv3862` la porta avanti a tratti da 8 ms ogni 50 ms,
da 5 s dopo l'apertura della Home, mai in partita, a pagina nascosta o col dito appena sceso (effetto in src/18). Chi la vuole prima la finisce da dove
e' arrivata. Se cambiano stagione, club dell'eroe o cessioni la passata riparte (stessa chiave di prima). Rosso `__CPM_NO_G3862`.

**Dopo**: 0,24-0,33 s (3 aperture) contro 0,51-0,60 (2 aperture alternate). Quello che resta e' disegno e impaginazione della scheda.
**Uguaglianza**: convocabili di 5 stagioni identici alla versione precedente (2.214.060 caratteri, stessa impronta).
**Guardiano** `npm run conv-3862`: U tratti/interrotti/in un colpo identici · C cambio di club a meta' · P pronti da soli · T rose generate al tocco 5 contro 257 nel rosso.

Censimento dei tocchi (4 schede, 98 tasti, 3D acceso): gli altri tempi alti («Notizie e voci» 1,46 s, «Investimento» 0,59, «‹ Conto» 0,49) non si ripetono
toccandoli da soli a pagina ferma (0,06-0,17 s): era lavoro delle scene preparate dietro. «Festeggia con la squadra» 0,60 s apre una scena.

**memoria-2483**: parti A e B verdi col ramo dei giri 3860-3861 (Home dopo 1 e 2 partite sotto il tetto). Il suo braccio rosso 3463 non cade piu' (151 MB, scene 0):
stesso risultato sulla 820 senza questi giri (150 MB, scene 0). Quella controprova va rifatta da chi segue il guardiano; causa non cercata qui.

**Catena sopra la 820** (giri 3860, 3861, 3862 insieme): 25 su 25 verdi al primo tentativo.
