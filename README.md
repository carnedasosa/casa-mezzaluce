# Casa Mezzaluce

Il sito di una casa vacanze a Bari, in italiano e inglese. **La casa è inventata**: nome, stanze, foto e contatti non corrispondono a una struttura vera e non si può prenotare.

**[Apri la demo](https://casa-mezzaluce.vercel.app)**

![La pagina iniziale, con il soggiorno e il pavimento di cementine](docs/apertura.jpg)

## L'idea

Il segno che torna in tutta la pagina è la **cementina**, la piastrella decorata dei pavimenti di molte case pugliesi. Fa da pavimento all'apertura, alle foto delle stanze e al modulo, e diventa il marchio. I colori vengono dalla casa: il bianco della calce, il mattone, il verde delle persiane e il senape della poltrona.

Nell'apertura la foto sta appoggiata sulle piastrelle e si allarga a tutto schermo mentre si scorre. Più sotto le stanze si raccontano una alla volta: il testo scorre, la foto resta ferma e cambia con la stanza.

| Le stanze | I dintorni |
|---|---|
| ![Il bagno nel racconto delle stanze](docs/stanze.jpg) | ![Luoghi vicini e mappa della zona](docs/dintorni.jpg) |

## Cosa c'è

- Stanze, pianta con i posti letto, servizi e galleria con filtri.
- Mappa dei dintorni con i tempi a piedi. Mostra una zona, non un indirizzo.
- Modulo di richiesta con controllo delle date. È una simulazione: mostra il messaggio che preparerebbe, ma non invia e non salva niente.
- Tutto si usa da tastiera e da telefono. Chi chiede al sistema meno animazioni non le vede.

## Scelte tecniche

- **JavaScript senza framework, con Vite.** È una pagina sola con poche parti interattive. Ogni sezione è un modulo con `render()` e, se serve, `mount()`.
- **Testi separati dal codice**, in `src/i18n`. Un test controlla che le due lingue abbiano le stesse voci e le stesse variabili.
- **Una sola animazione importante, senza librerie**: la foto che si allarga è un `clip-path` guidato da una variabile CSS, aggiornata allo scorrimento da `src/core/motion.js`.
- **Mappa caricata solo quando serve**: Leaflet arriva quando ci si avvicina alla sezione.
- **Date calcolate in UTC**, così il cambio dell'ora non aggiunge e non toglie notti.
- **Tempi a piedi stimati** dalla distanza in linea d'aria, allungata per tenere conto delle strade. Non sono percorsi veri.

## Avvio

Serve Node 22 o successivo.

```
npm install
npm run dev
```

## Test

```
npm test
npm run build
```

I test coprono date, messaggio della richiesta, distanze e completezza delle traduzioni. GitHub Actions li esegue, insieme alla build, a ogni push.

## Come è nato

Ho sviluppato il progetto con Claude Code come assistente. Parte dalla grafica di un mio sito precedente per una casa vacanze, che resta privato: qui nome, marchio, testi e immagini sono nuovi.

## Immagini e licenze

- Le 12 foto della casa sono generate con l'intelligenza artificiale (Nano Banana, in Gemini di Google).
- Codice: licenza MIT, vedi [LICENSE](LICENSE).
- Mappa: [Leaflet](https://leafletjs.com) (BSD 2-Clause), dati © collaboratori di [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Caratteri: Cormorant Garamond e Manrope (SIL Open Font License 1.1).
