# Giro 3293 · PO-3520: anticipo vinto, l'eroe riparte e il pallone si vede

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili … possono diventare ancora più naturali».

**Difetto.** Dopo un anticipo o una pressione vinti in piedi l'eroe restava fermo 0,6-0,7 s col pallone già del compagno, come se dovesse rialzarsi da una scivolata. Nel finale, sotto la scritta «Pallone recuperato», il pallone non si vedeva: il compagno che lo aveva preso era alle spalle dell'eroe, dietro la camera.

**Correzione** (`src/12`): chi resta in piedi riparte subito (la scivolata tiene la sua attesa). Quando il pallone è alle spalle dell'eroe la camera del finale arretra fino a 16 u, dietro al compagno, e guarda a metà fra i due.

**Misura** (banco gi155 az.0 e gi32 az.1): fermo 0,63-0,69 → 0,3 s; pallone nel quadro del finale 0% → 100%.

**Guardiano** `npm run anticipo-riparte-3293`, rosso `__CPM_NO_G3293`.

**Verdi:** anticipo-riparte-3293, recupero-dietro-3158, area-finale-3156, finale-gira-2972, scivolata-riparte-3265, contrasto-terra-3202, piede-pallone-3289, porta-corpi-3290, lato-libero-2746, contrasto-1978, saltato-fuga-2640, viso-finale-2636, tiro-perso-3122, occasione-dietro-2820.

**Rosso non di questo giro:** recupero-viso-2783, solo il braccio rosso (già noto dal 3265).

**Non girati:** gate completo, partita-vera, mappa intera.
