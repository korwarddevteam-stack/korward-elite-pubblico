# Giro 1010 (PO-476): musica all'inno a centrocampo

**Prima:** l'inno nell'ingresso in campo (squadre schierate, ~7 s) era senza musica.
**Ora:** parte «Aeitian National Anthem» (autore Spring, CC0, opengameart.org/content/aeitian-national-anthem, letta il 15/12/2026; sha256 sorgente nel registro). Usati i primi 9 s con dissolvenza finale, loudnorm -18 LUFS, ogg 90 KB + mp3 109 KB di riserva.

**Come:** `AudioMgr.inno(on)` (src/09, sul modello di `festa882`): caricato solo alla prima volta, bus «music» (rispetta muto e cursore Musica, SILENT), una sola riproduzione anche se chiamato due volte, dissolvenza in uscita. In src/15 un effetto lo guida con la scritta dell'inno (`inno206`, alzata dalla scena 3D) e lo spegne al cleanup (salto dell'ingresso o fine partita). Nessun Math.random. Rosso `__CPM_NO_G1010`.

**Guardiano** `npm run inno-1010`: statico (file, registro CC0, Crediti, aggancio) + browser sul sito: verde PASS (1 riproduzione ~9 s, no loop, spegnimento, ripartenza), rosso cade su 6-7.
**Riferimento** `audio-161`: identico alla base senza le modifiche (4-7 verdi, 9 verde; il 8 è «non giudicato» già prima: la partita di prova 2-0 non ha gol subiti).

**Non girati:** gate completo, catena. Non toccato GAME_VERSION. Da collaudare dal vivo: tempi dell'inno sul telefono (non misurabile in headless).
