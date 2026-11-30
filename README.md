# Casa Cammeo — minisito promozionale

Minisito statico (HTML/CSS/JS, nessuna build) per l'affitto del bilocale di Via Federico Cammeo 13, Roma (Aurelio). Target: professionisti e coppie; i testi sono riutilizzabili per Booking.com e Airbnb (`ANNUNCIO.md`).

## Pagine

| File | Contenuto |
|---|---|
| `index.html` | Hero, target, video tour, galleria con filtri e lightbox, planimetria interattiva, dotazioni, mappa servizi con distanze, contatti |
| `roma.html` | Monumenti di Roma con itinerario bus + metro disegnato in mappa, tempi stimati e link a Google Maps in tempo reale. `roma.html?meta=N` apre direttamente la meta N (0 = Musei Vaticani) |
| `en/index.html`, `en/roma.html` | Versione inglese (registro americano comprensibile anche nel Regno Unito; distanze in metri e piedi/miglia). Selettore lingua con bandierine in alto a destra |

**Lingue.** I testi delle pagine sono nell'HTML di ciascuna lingua; i testi generati dal JavaScript (didascalie, stanze, servizi, itinerari) sono in `assets/*.js` con la funzione `t("italiano", "english")`. La lingua viene letta da `<html lang>`. Se modifichi una pagina italiana, aggiorna a mano anche la gemella in `en/`.

## Contatti

Compila `assets/config.js` (WhatsApp, email, telefono, link Booking/Airbnb). I pulsanti compaiono solo per i campi non vuoti.

## Provarlo in locale

```bash
python3 -m http.server 8787
```

poi apri http://localhost:8787

## Fonti dei dati

- **Planimetria e dati catastali**: planimetria catastale allegata all'atto di compravendita (2012). Sul sito: composizione, altezza 3,05 m, categoria A/3 classe 3ª, 2,5 vani, zona censuaria 5ª. Gli identificativi catastali (foglio, particella, subalterno) sono stati **volutamente omessi** dalla versione pubblica.
- **Servizi vicini**: OpenStreetMap (Nominatim), novembre 2026. Distanze in linea d'aria dal punto medio di Via Federico Cammeo; minuti a piedi = distanza × 1,25 / 80 m/min.
- **Fermate e linee bus**: Aurelia/Da Rosate (246, 246P, 247) e Gregorio XI/Dusi (546), da romamobile.it e romaatac.altervista.org (fonti non ufficiali ATAC).
- **Commissariato P.S. Aurelio, Via Aurelia 660**: da elenchi telefonici online, non da fonte ufficiale Polizia di Stato.
- **Raccordo Anulare**: ~4,8 km / ~6 min, routing OSRM senza traffico.
- **Tempi verso i monumenti**: stime calcolate (fermata a piedi + 5 min attesa + 8 min bus 246 fino a Cornelia + 3 min accesso + 2 min per fermata di metro + tratto a piedi). Non sono orari ATAC: per quello c'è il link a Google Maps.

## Limiti noti

- La planimetria è uno schema ridisegnato, non in scala.
- Coordinate delle stazioni metro da OpenStreetMap; Baldo degli Ubaldi è la meno certa.
- Wi-Fi, lavatrice, frigorifero, parcheggio e numero massimo di ospiti non risultano dalle fonti: non sono dichiarati sul sito.
- Le tile della mappa sono di OpenStreetMap: adatte a un sito a basso traffico; con molto traffico serve un fornitore di tile dedicato.
