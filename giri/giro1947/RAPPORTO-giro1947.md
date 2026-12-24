# Giro 1947 · PO-2174 — la decima settimana di fila contro la prima (solo rapporto)

Richiesta del coordinatore (24/12 13:07): confrontare la 10ª settimana giocata di fila con la 1ª: tempi delle schede, memoria, timer vivi.
Banco 412x915, CPU x4, salvataggio a inizio stagione 5 (fixture italia-s5-1868, settimana 2, 40 gare da giocare), «Avanza settimana»
dieci volte di fila sugli handler veri (`__CPM_CAREER`), con le partite simulate dal motore. Prima e dopo: le 9 schede toccate una a una
(tempo dal comando a due fotogrammi dopo), memoria dopo una raccolta forzata, nodi del documento, ascolti, intervalli vivi (contati
avvolgendo setInterval/clearInterval), lavoro a riposo in 5 s, peso del salvataggio. Sonda /tmp/sonde/w10.mjs.

| | prima | dopo 10 settimane |
|---|---|---|
| schede (ms, x4) | classifica 162 · calendario 130 · profilo 212 · club 178 · coppe 89 · nazionale 209 · ufficio 103 · procuratore 149 · Home 57 | 125 · 88 · 141 · 114 · 80 · 85 · 92 · 118 · 78 |
| memoria dopo raccolta | 20 MB | 24 MB |
| nodi del documento | 597 | 688 |
| ascolti | 209 | 221 |
| intervalli vivi | 1 | 2 |
| riposo in Home | 1 ms/s | 5 ms/s |
| salvataggio | 94 KB | 101 KB |

Settimana per settimana: «Avanza» 392-783 ms (la 1ª 711, la 10ª 514), di cui partita simulata 317-662 ms; salvataggio 2-6 ms;
compito più lungo 764 ms alla 2ª settimana, poi ≤ 478 ms.

Lettura: nessun peggioramento con le settimane. Le schede sono anzi più rapide alla seconda passata (codice già pronto), la memoria cresce
di 4 MB con la stagione che si riempie, i nodi di 91 (Home con più righe). L'intervallo in più dopo dieci settimane non l'ho attribuito.

Prova scartata: lo stesso confronto sul salvataggio della stagione 12 portato a settimana 8 non simula partite (calendario già giocato)
e alla settimana 39 si ferma sul galà 3D: non usarlo per questa misura. Lì il riposo di 200 ms/s a x4 sono i coriandoli del titolo,
ripartiti a ogni ritorno in Home (finiscono da soli dal giro 1943).

Non misurato: finestra aperta sopra una scena 3D fuori dalla partita. In partita, finestre del taccuino e dell'audio mettono la pausa e
dal giro 1944 la scena è ferma.

Non confermato sul telefono.

Voce nuova: nessuna.
