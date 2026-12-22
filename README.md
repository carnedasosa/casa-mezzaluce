# Casa Mezzaluce

Il sito di una casa vacanze a Bari, in italiano e inglese. **La casa è inventata**: nome, stanze, foto e contatti non corrispondono a una struttura vera e non si può prenotare.

**[Apri la demo](https://casa-mezzaluce.vercel.app)**

![La pagina iniziale nelle ore della controra](docs/controra.jpg)

## L'idea

A Bari d'estate la casa segue il sole: la mattina si socchiudono le persiane, nella controra (il primo pomeriggio) si chiudono, la sera si riapre tutto. Il sito fa lo stesso. Parte dall'ora di Bari, si può scegliere un altro momento e cambiano foto e colori. La nuova foto compare tra le stecche di una persiana.

| Mattina | Sera |
|---|---|
| ![Il sito di mattina](docs/morning.jpg) | ![Il sito di sera](docs/evening.jpg) |

## Cosa c'è

- Stanze, pianta con i posti letto, servizi e galleria con filtri.
- Mappa dei dintorni con i tempi a piedi. Mostra una zona, non un indirizzo.
- Modulo di richiesta con controllo delle date. È una simulazione: mostra il messaggio che preparerebbe, ma non invia e non salva niente.
- Tutto si usa da tastiera e da telefono. Chi chiede al sistema meno animazioni non le vede.

## Scelte tecniche

- **JavaScript senza framework, con Vite.** È una pagina sola con poche parti interattive. Ogni sezione è un modulo con `render()` e, se serve, `mount()`.
- **Testi separati dal codice**, in `src/i18n`. Un test controlla che le due lingue abbiano le stesse voci e le stesse variabili.
- **Effetto persiana in CSS**: una maschera guidata da una proprietà animabile (`@property`), avviata da `src/core/slats.js`.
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

Ho sviluppato il progetto con Claude Code come assistente. Parte da un mio sito precedente per una casa vacanze, che resta privato: qui identità, testi, immagini e grafica sono nuovi.

## Immagini e licenze

- Le 12 foto della casa sono generate con l'intelligenza artificiale (Nano Banana, in Gemini di Google).
- Codice: licenza MIT, vedi [LICENSE](LICENSE).
- Mappa: [Leaflet](https://leafletjs.com) (BSD 2-Clause), dati © collaboratori di [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Caratteri: Bricolage Grotesque e Instrument Sans (SIL Open Font License 1.1).
