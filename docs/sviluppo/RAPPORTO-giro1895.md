# Giri 1895-1896 · PO-2122-2123 — ombre a terra e spogliatoio (seconda passata sugli ambienti fuori dal campo)

Richiesta di Antonio, 24/12: «spingi tanto sulla grafica soprattutto!». Base 7.999.679.

**Causa.** Fotografate 27 scene: nessuna aveva l'ombra vera di corpi e mobili (solo una macchia tonda sotto i piedi), quindi tutto pareva appoggiato sul pavimento. La stanza piu' povera era lo spogliatoio durante il discorso del mister: due muri grigi nudi.

**1895 · ombre.** Copie bianche dei corpi e degli arredi (stessa forma, stesse ossa) disegnate su nero dal punto della luce in una tela da 640 o 1024, un fotogramma ogni tre; un velo trasparente a terra la legge con nove campioni. Nessun materiale e nessuna luce cambia: la pelle resta quella tarata. Scene: spogliatoio, infermeria e fisioterapia, ufficio, firma, ospedale, spot, scuola calcio, bordo campo, galà, presentazione, autografi. In spogliatoio e infermeria anche gli angoli fra muri e soffitto piu' scuri. La prima stesura con le ombre di three.js e' stata scartata: toglieva dal 15 al 45% dei fotogrammi.

**1896 · spogliatoio.** Zoccolo di legno e bande del club sui due muri nudi, telaio alla porta, cornice alla lavagna, frigo delle bevande, baule da trasferta, pettorine.

**Misure** (banco senza scheda grafica, 384x758 a densita' 2, bracci alternati): ospedale 7,4 contro 8,6 fotogrammi/s, autografi 3,3 contro 3,8 (circa -12%, le due piu' pesanti); con la tela ogni due fotogrammi le altre stavano fra +4% e -9%. Memoria uguale entro il rumore; spogliatoio +0,7 Mpx di trame e +2 chiamate.

**Guardiano** `ombre-1895`: stesso fotogramma con e senza velo, punti scuriti. Verde: ombra dallo 0,5% al 10,8% dello schermo in 9 scene. Rosso (`__CPM_NO_G1895`, `__CPM_NO_G1896`): 0 in tutte.

**Controlli toccati.** `spot-1773`, `spogliatoio-1177` e `spogliatoio-1752` spengono i giri nuovi in entrambi i bracci (misurano zone e fotogrammi del loro giro). `lampeggi-1241` era rosso sul pullman: leggeva le bandiere a istanze (giro 1737) tutte nell'origine; ora le salta.

**Verdi:** test:logic, mappa-unica, spogliatoio-854/1026/1177/1752, infermeria-1018/1753, ospedale-1170/1772, scuola-1770, spot-1773, ufficio-1771, firma-1019/1754, autografi-1184/1719, bordocampo-876, gala-1757, gala-3d, presentazione-1758, revisione-1775, soffitto-sf2, pavimento-sf7, lampeggi-1241, ombre-1895.
**Rosso:** `pelle-240` solo nel braccio rosso630 («nessun viso oltre 12», gia' noto sul filo della soglia); i volti sono a posto. `autografi-1184` rosso una volta sui fotogrammi con altri controlli in corsa, verde da solo. **Non girato:** `presentazione-225` (20 minuti).

Foto: `docs/sviluppo/foto-giro1895-prima-dopo.jpg` (sopra prima, sotto dopo).
