# Giro 3458 · PO-3685 · `momento-165b` torna a giudicare la Primavera

- Rosso sulla 790 e sulla 791 senza i giri di questo ramo: 2 punti su 22, sezione 4.
- Causa: dal giro 2254 nelle prime due partite di una carriera nuova «Vai al prossimo momento» non si mostra, per scelta. Il salvataggio di prova è proprio di quelle settimane, quindi il controllo cercava un tasto che non doveva esserci. Il gioco è a posto.
- Correzione: il controllo spegne il 2254 (`__CPM_NO_G2254`), perché qui si giudica il tasto e non chi lo vede. Nessuna soglia toccata, nessun file di gioco cambiato.
- Verifica: sezione 4 verde (3 su 3), braccio rosso `CPM_ROSSO165B=1` rosso come deve.
