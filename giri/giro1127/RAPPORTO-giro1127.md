# Giro 1127 (PO-1358, numero provvisorio) — deviazione-796 cieco nel treno notturno: era lo strumento

**Sintomo (treno notturno):** «rosso: libro mastro identico, deviazioni uguali / ROSSO: NON CADE come deve — il guardiano e' cieco».

**Misura (banco):** il guardiano intero e' verde e il rosso cade (anche con `CPM_CPU_LENTO=3`), ma il rosso poggia su una sola deviazione
decisa dal 3D (54', palo di SCHRÖDER). Una seconda partita («Collaudo Deviazioni») da sola cade netta (2 deviazioni del 3D, libro mastro
diverso al 40'), ma con 6 pagine in parallelo e il dt reale la deviazione del 3D non arriva («deviazioni uguali»): la deviazione decisa
dal 3D dipende dal tempo dei fotogrammi, e sul runner conteso non arrivava. Nel verde la stessa partita e' identica fra corpi spenti e
accesi (il gioco e' coerente), solo senza deviazioni del motore entro il 68'.

**Correzione (solo guardiano):** dt di scena alterno `__CPM_DTALT503` in tutti i bracci (uguale su ogni macchina; ritirata
`CPM_NO_DTALT1127=1`) e il braccio rosso gioca anche «Collaudo Deviazioni» (`CPM_G796_NOME_R2`): cade se cade in almeno una delle due.
Il verde resta su «Collaudo Salienti».

**Dopo (6 pagine in parallelo):** VERDE passa (libro mastro identico, deviazione del motore 16' MÜLLER uguale nei due bracci); ROSSO
«Collaudo Salienti» deviazioni diverse (54' palo), ROSSO «Collaudo Deviazioni» libro mastro diverso alla voce 182 (61') → ✅.
Nessun codice di gioco toccato.
