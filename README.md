# geco

Pagina di prova dell'ascolto per una nuova app di chitarra: dice se Chrome, su un telefono, sente bene note, tempo e bending. "Geco" è un nome provvisorio.

La pagina è in `docs/` e GitHub Pages la pubblica da lì. L'audio resta sul telefono.

| Cartella | Contiene |
|---|---|
| `ascolto/` | L'ascolto in Kotlin, ripreso da Fretta, con in più il clic, il confronto con le note attese e la nota tenuta |
| `docs/` | La pagina. `docs/ascolto/` è generata: non si modifica a mano |
| `registrazioni/` | 14 registrazioni di chitarra con le note suonate, usate dai test |
| `prove/` | La prova della pagina intera in Chromium |

## Comandi

```sh
./gradlew :ascolto:jvmTest     # i test dell'ascolto
./gradlew :ascolto:pubblica    # ricompila docs/ascolto
node prove/accordi.cjs /tmp/accordi   # la prova degli accordi in Chromium
node prove/suoni.mjs /tmp/suoni && node prove/pagina.cjs /tmp/suoni   # la pagina in Chromium (serve Playwright)
```

## Come funziona

- Il microfono passa per un AudioWorklet (`docs/cattura.js`) e arriva a un worker (`docs/lavoro.js`) che lo ascolta a blocchi di 10 ms.
- I clic e il microfono usano lo stesso orologio, quello dell'AudioContext. La pagina ritrova ogni clic nella registrazione e misura le note da lì, così il ritardo del telefono non conta.
- Il clic è un sibilo tra 6 e 10 kHz. Un filtro in più rispetto a Fretta (`clickLowPassOrder`) lo toglie prima di cercare le note: senza, il clic apre la nota al posto della corda e ne sposta l'inizio.
- La prova degli accordi (`#accordi` nell'indirizzo la mostra da sola) chiede triadi in posizioni vicine. `TriadJudge` confronta lo spettro con ogni triade possibile e con quella attesa spostata di una nota: è giusta se nessun'altra la spiega meglio e se si sentono tutte e tre le note. La pagina aspetta senza limiti di tempo: i rumori delle dita, che nessuna triade spiega, non contano, un accordo sbagliato si riprova e «Salta» passa al prossimo. Dei silenzi lunghi la registrazione tiene solo la fine.
