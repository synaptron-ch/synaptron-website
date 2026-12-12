# synaptron.ch

Offizielle Website der SYNAPTRON GmbH. Statische Seite ohne Framework und ohne externe Abhängigkeiten.

## So ist das Repository aufgebaut

| Ordner / Datei | Inhalt |
|---|---|
| `src/content/de.json`, `en.json`, `pl.json`, `sq.json` | **Alle Texte** der Website, je Sprache |
| `src/content/site.json` | Kontaktdaten, Adresse, Sprachen, Adressen der Leistungsseiten |
| `src/assets/` | Design (`site.css`), Interaktionen (`site.js`), Schrift, Bilder, Logo |
| `src/build.mjs` | Erzeugt aus Texten und Design die fertigen Seiten |
| `src/publish.mjs` | Kopiert das Ergebnis ins Hauptverzeichnis |
| Hauptverzeichnis (`index.html`, `en/`, `leistungen/` …) | **Automatisch erzeugt** – nicht von Hand bearbeiten |

## Texte ändern

1. Auf GitHub die passende Datei in `src/content/` öffnen und auf den Stift klicken.
2. Text ändern (Zeilenumbruch in Überschriften = `\n`), unten „Commit changes“.
3. Fertig: Die GitHub-Action **„Website bauen und veröffentlichen“** baut die Seite neu, nach 1–2 Minuten ist sie live.

## Lokal bauen (optional)

```bash
node src/build.mjs     # Ergebnis in dist/
node src/publish.mjs   # Ergebnis ins Hauptverzeichnis übernehmen
```

Benötigt nur Node.js 20 oder neuer.

## Seitenstruktur

- `/` Deutsch, `/en/`, `/pl/`, `/sq/`
- Leistungsseiten: `/leistungen/<leistung>/`, `/en/services/…`, `/pl/uslugi/…`, `/sq/sherbime/…`
- Rechtliches: `/rechtliches/`, `/en/legal/`, `/pl/informacje-prawne/`, `/sq/ligjore/`
- Alte Adressen der Vorgängerseite (`/#en/clarity` usw.) werden automatisch weitergeleitet.
