# Giro 1750 · PO-1977 — Coppe cesellate e metalli che riflettono
Antonio, 24/12 00:28: «migliora tutti i dettagli 3D».

**Difetto misurato.** Nessun materiale del gioco aveva un ambiente da riflettere (zero `envMap` in `src/`): ogni metallo mostrava solo il puntino delle luci e tendeva all'oliva (rosso/verde 1,09-1,16). La coppa era un cono con tre cilindri, il piatto un disco liscio.

**Cosa cambia.**
- `riflessi1750` (src/11): ambiente di sei facce da 64 px disegnate, uno per lo stadio e uno per gli interni.
- `coppa1750`: un pezzo tornito (zoccolo d'ebano, piede, nodo, calice a costolature, fascia incisa con alloro e stelle, manici a S, nastri coi colori del club). `piatto1750`: bordo ondulato, alloro, stella, corona di stelline.
- Dove: premiazione (campionato, coppa, internazionale), parata (piatto e coppa), galà, vetrina del presidente (oro e argento).
- Ingombro invariato: le forme vecchie restano come sagoma non disegnata, quindi presa delle mani, appoggio e trespolo misurano gli stessi vertici.

**Misure** (384x758, corpi accesi): contrasto sull'oro 163 contro 121 (coppa), 116 contro 83 (piatto), 161 contro 116 (internazionale); rosso/verde 1,31-1,36 contro 1,09-1,16; premiazione 10-11 fotogrammi/s contro 10,5-11,5 sul banco (entro il rumore del banco).

**Guardiano** `npm run coppe-1750` (verde e rosso), rosso `__CPM_NO_G1750`. `coppa-oro-941`: il suo braccio rosso ora spegne anche il 1750.
**Vicini verdi**: coppe-1161, alza-1584, trofeo-376, coppa-mani-191, alzata-trofeo, coppa-oro-941, gala-1175, firma-1178, premiazione-1186, mappa-unica, griglia-mobile, design-system, test:logic, save-compat, career-critical. Non girato: parata-1193, gate completo.
Foto: `coppe-1750-prima-dopo.jpg`. Il censimento delle scene ora accetta `CPM_VP=384x758` e ha anche sala stampa e sconfitta.
