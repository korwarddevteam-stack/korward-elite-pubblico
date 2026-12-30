# Giro 3739 · PO-3966 · gala di fine stagione preparato a pezzi

Richiesta: Antonio 29/12 «ora spingi sul gioco!». Il numero 3739 era stato usato solo per una prova scartata (vedi RAPPORTO-giro3736.md): vale questo.

- Causa: a fine stagione il palco del gala si costruisce dietro la Home in un colpo unico, e un tocco in quel momento aspetta la fine.
- Misura su `dist-web`, CPU x4, scheda grafica simulata: prima 1493-1889 ms. Braccio rosso dello stesso codice 1200+382 e 768+722 ms. Ora il pezzo più lungo è circa 250 ms, in una sola corsa utile (nell'altra il gioco ha preparato un'altra scena): apertura del contesto grafico e primo disegno, che non si dividono da qui.
- Correzione (src/16): il montaggio di una scena può essere un generatore (`_monta3739` dentro `_useScena3474`); `GalaStage3D`, `_gala1175g` e `_gala1757g` cedono fra un pezzo e l'altro. Solo se la scena è preparata dietro un'altra schermata; aperta subito si costruisce d'un fiato come prima.
- Scena chiusa a metà: si finisce e si smonta intera.
- Rosso `__CPM_NO_G3739`. Guardiano `npm run gala-dietro-3739`: passo più lungo 56 contro 859 ms (CPU x2), palco 63/63 pezzi identici, chiusura a metà senza errori.
- Il tempo totale per avere il gala pronto non cala. Telefono vero non misurato.

Visto e non toccato: in una corsa la Home preparava invece la scena di un incontro, con pezzi da 0,6-0,8 s (`_vesti573g`, `_maniSu1884`): è delle scene della settimana.

Guardiano `dietro-3736`, controllo A corretto: nella catena del 3739 è uscito rosso una volta (37 contro 18 ms) e verde alla seconda. Causa: la maschera di mani e scarpe e la ricetta restano in memoria, quindi se un'altra scena le ha già usate il braccio rosso trova il lavoro già fatto. Ora è provocato e senza orologio: ricetta e tinta nello stesso passo 0 volte, col rosso 3 (due corse uguali). I millisecondi restano stampati e non giudicano più.
