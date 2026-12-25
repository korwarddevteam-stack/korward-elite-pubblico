# Giro 2535 · PO-2762 · Chi aspetta il pullman sulla piazza

**Difetto.** Nell'arrivo del pullman metà dello schermo era piazza vuota: le uniche persone erano le figure leggere dall'altra parte della strada.

**Cosa cambia** (`src/16`, `gente2535` dentro `Pullman1020`). Dodici tifosi veri di spalle fra panchine, fioriere e paletti, metà con la sciarpa del club: esultano e girano il corpo col pullman che passa. A pullman fermo muso, nome sulla fiancata e insegna restano liberi. A metà corsa (3,5 s) uno passa per un attimo davanti al nome.
- Pelle e abiti: questa scena esce in lineare e le trame dei corpi sono sRGB (mani color mattone, pantaloni quasi neri). La scena usa copie sue dei materiali con la trama letta com'è.
- La cronologia li aspetta al massimo 1,4 s dopo il primo fotogramma; chi arriva tardi entra solo dove la camera non guarda.

**Costo.** Da 26 a 72 mila triangoli in più e 32-85 disegni in più: la scena arriva a 105 mila triangoli nell'istante peggiore (la parata ne ha circa 350 mila).

**Guardiano.** `npm run pullman-gente-2535` (verde e rosso `CPM_ROSSO=1`, `__CPM_NO_G2535`): gente pronta e nel quadro, corpi interi, posti, leggibilità a pullman fermo, sciarpe, colori, costo, modelli lenti. Il tetto dei triangoli (80.000) è stato fissato dopo la misura. `foto-1020.mjs` ora accende i corpi, aspetta la gente e accetta `CPM_FLAGS`.

**Controlli.** Verdi: pullman-gente-2535 (verde e rosso), pullman-1020, -1029, -1180, -1361, -1362, -1401, pullman-tifo-1738, mappa-unica, test:logic. pullman-1020 e i vecchi guardiani girano per lo più a corpi spenti: dicono che il resto della scena non è cambiato. Non girati: sentinelle e mappa intera (al treno), un telefono vero. Giorno, tramonto e notte guardati in foto.
