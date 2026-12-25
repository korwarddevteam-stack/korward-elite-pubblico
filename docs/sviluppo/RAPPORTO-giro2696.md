# Giro 2696 · PO-2923 · cinque temi musicali

Richiesta (25/12): «Audio, musica e suoni fighi».

**Prima.** Fuori dalle cerimonie nessuna musica: vigilia, fine partita, scene di vita e ufficio erano muti (decisione dell'11/11 «solo nelle cerimonie»). Alla domanda se metterla anche altrove il proprietario ha risposto «Vanno bene» il 25/12 alle 18:02 ora di Roma.

**Ora.**
| Tema | Quando | Brano (CC0, opengameart.org, licenza letta il 25/12) |
|---|---|---|
| vigilia | prepartita e formazioni di derby, finali, partite di peso 8 o più | The Ancient Legend, vitalezzz |
| vittoria | fine partita vinta (anche ai rigori), una volta sola | A Legend Will Rise, CodeManu |
| sconfitta | fine partita persa, una volta sola | Sad Orchestral Theme, Gichco |
| vita | autografi, impegni, infermeria | At Home - Orchestral, Wolfgang_ |
| presidente | firma, trattativa, richiami, cessione, ufficio del mister | Prologue Theme, Cleyton Kauffman |

Pareggio e provino: nessun tema. Cerimonie, festa e inno hanno la precedenza. Codice: `AudioMgr.tema` e `useTema2696` (src/09).
Volume, muto e telefonate: stesso canale della musica. Ogni brano è a -20 LUFS, si scarica alla prima scena che lo usa e la memoria si libera quando smette.
Peso: 10 file, 6,7 MB (2,9 Opus + 3,8 MP3); il telefono ne scarica uno solo dei due formati. Generatore `tools/audio-2696/prepara.py`.

**Guardiano** `npm run temi-2696` (circa 3 minuti: apre le scene, un derby fino alla vigilia, una partita vinta 6-1 e una persa 0-2). Rosso `__CPM_NO_G2696`.
**Rifatti verdi:** mappa-unica, design-system, test:logic, licenze-184, crediti-254, audio-149, audio-161, audio-161b, musica-316, musica-menu-429, sw-cache-120. `audio-172` verde sul giro precedente (rosso una volta su due sul controllo della pausa, poi verde), non rifatto su questo.

**Per il treno:** aggiungere i cinque brani a `docs/governo/CREDITI-fonti.md`.
**Difetto trovato e corretto:** al trasferimento firma e visite mediche stanno sopra la schermata di presentazione già montata, e suonava il brano della presentazione. Ora parte quando la presentazione si vede.
**Scene aperte dal guardiano:** trattativa, ufficio del mister, impegno, firma, visite mediche, autografi, vigilia, vittoria, sconfitta.
**Non verificato:** non posso ascoltare; peso sulla memoria di un telefono vero non misurato.
