# Gym · Trainingslogbuch

Persönliche Web-App für Krafttraining (Upper/Lower, 4 Einheiten pro Woche) und Ernährung. Läuft über GitHub Pages und wird auf dem iPhone über Safari → Teilen → „Zum Home-Bildschirm“ installiert. Danach funktioniert sie offline.

- Alle Trainings- und Ernährungsdaten bleiben im Browser-Speicher des Geräts (localStorage). Nichts davon liegt in diesem Repository.
- Backup: Einstellungen → „Export als Datei sichern“ (z. B. nach iCloud Drive), Import über Datei oder Text.
- Nach Änderungen an Dateien in `sw.js` die `VERSION` erhöhen, damit installierte Apps die neue Fassung laden.

## Quellen und Lizenzen

- **Lebensmittel** (`foods.json`): Max Rubner-Institut (2025): Bundeslebensmittelschlüssel (BLS), Version 4.0 – Deutsche Nährstoffdatenbank. Karlsruhe. DOI: 10.25826/Data20251217-134202-0. Lizenz [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Auszug über [@thereforejs/foods](https://github.com/thereforejs/foods); nicht vom Max Rubner-Institut veröffentlicht. Änderungen: nur Name, Protein, Kohlenhydrate und Fett je 100 g, auf 0,1 g gerundet; Energie (kcal) berechnet nach VO (EU) Nr. 1169/2011, Anhang XIV (Kohlenhydrate 4, Mehrwertige Alkohole 2,4, Protein 4, Fett 9, Alkohol 7, organische Säuren 3, Ballaststoffe 2 kcal/g). Lebensmittel ohne Angabe zu Protein, Kohlenhydraten oder Fett sind weggelassen.
- **Gescannte Produkte**: Nährwerte live von [Open Food Facts](https://world.openfoodfacts.org) (Open Database License, ODbL 1.0), nur bei Internetverbindung; gescannte Produkte werden lokal auf dem Gerät gemerkt.
- **Barcode-Erkennung**: [ZXing for JS](https://github.com/zxing-js/library) 0.21.3, MIT-Lizenz (`vendor/LICENSE-zxing.txt`).
- **Übungen** (`exercises.json`): [free-exercise-db](https://github.com/yuhonas/free-exercise-db), Public Domain (Unlicense). Nur Name, Gerät, Muskeln und Mechanik der Kraftübungen.
- **Schriften**: Barlow Condensed (auf lateinische Zeichen reduziert, als WOFF2) sowie IBM Plex Sans und IBM Plex Mono (unverändert) – SIL Open Font License 1.1, Lizenztexte in `fonts/`.
