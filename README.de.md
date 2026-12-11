# Energiedashboard für Home Assistant

![Icon für Daily Energy Dashboard](docs/daily-energy-dashboard-icon.png)

[English](README.md)

Eine konfigurierbare Karte für PV-Ertrag, Netzbezug, Batterieladezustand, Momentanleistung und geschätzte Stromkosten. Karte und Editor übernehmen automatisch die Sprache aus dem Home-Assistant-Profil. Unterstützt werden Deutsch und Englisch. Bei anderen Sprachen erscheint Englisch.

![Energiedashboard mit Beispieldaten](docs/energiedashboard-vorschau.svg)

<!-- ha-marketplace:exclude-start -->
## Installation und Update

[![Daily Energy Dashboard im Home Assistant Marketplace öffnen](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mrtnbt&repository=daily-energy-dashboard-card&category=plugin)
[![Daily Energy Dashboard über HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mrtnbt&repository=daily-energy-dashboard-card&category=plugin)

- **HACS.** Installiere oder aktualisiere **Daily Energy Dashboard** in der Kategorie **Dashboard**. Falls die Karte in deinem Katalog fehlt, füge [das Repository](https://github.com/mrtnbt/daily-energy-dashboard-card) als benutzerdefiniertes Repository der Kategorie **Dashboard** hinzu.
- **Home Assistant Marketplace.** Installiere die Karte als Dashboard-Inhalt. Über **Über Link hinzufügen** kannst du dieselbe Repository-URL verwenden.
- **Manuelle Installation.** Kopiere die Release-Datei `daily-energy-dashboard-card.js` nach `www` und registriere `/local/daily-energy-dashboard-card.js` unter **Einstellungen → Dashboards → Ressourcen** als JavaScript-Modul. Für ein manuelles Update ersetze die bestehende Datei.

Lade Home Assistant nach der Installation oder dem Update im Browser neu. Neue Karten findest du unter **Karte hinzufügen → Daily Energy Dashboard**. Bestehende Karten behalten ihre Konfiguration. Wenn du von einer manuellen Installation zu HACS oder Marketplace wechselst, entferne den alten manuellen Ressourceneintrag, damit Home Assistant nur eine Kopie lädt. Für die volle Breite eignet sich eine Panel-Ansicht.

<!-- ha-marketplace:exclude-end -->

## Einrichtung

Gib einen eigenen Kartentitel ein, lass das Feld für **Daily Energy Dashboard** leer oder aktiviere **Titel ausblenden**, um die Überschrift vollständig zu entfernen.

- Wähle kumulative Energiezähler in Wh, kWh oder MWh. Verwende getrennte, aufwärts zählende Werte für Netzbezug, Einspeisung, Batterieladung und Batterieentladung.
- Leistungssensoren können W, kW oder MW liefern. Der Batterieladezustand wird in Prozent erwartet. Für die Kurven muss der Recorder die ausgewählten Entitäten erfassen.
- Wähle unter **Momentanleistung** eine Entität, deren Vorzeichen die Richtung angibt. Für getrennte Sensoren aktiviere **Zwei Entitäten für die Richtungen** und wähle je einen Sensor aus. Die Karte zieht den Betrag des negativen Sensors vom Betrag des positiven Sensors ab. Weise beispielsweise Netzbezug oder Batterieentladung der positiven Seite und Einspeisung oder Batterieladung der negativen Seite zu.
- Mit der Vorzeichenumkehr legst du pro Kurve fest, welche Richtung oberhalb der Nulllinie erscheint. Die Umkehr gilt auch für Tooltip, Legende und Leistungskachel.
- Aktiviere für jede gewünschte Kurve eine eigene Leistungskachel über **Leistung heute**. Die Kacheln zeigen den aktuellen Wert und den aufgezeichneten Tagesverlauf. Sie erhalten eigene Zeilen. Bei ungerader Anzahl nutzt die letzte Kachel die volle Zeilenbreite.
- Optional kannst du eine Forecast.Solar-Installation auswählen. Sie muss die Aktion `forecast_solar.get_forecast` bereitstellen. Die Prognosefläche endet an der Nulllinie.
- Gib Arbeitspreise und Einspeisevergütung in Eurocent pro kWh und den Grundpreis in Eurocent pro Tag an. Gleiche Start- und Endzeit bedeuten einen ganztägigen Standardtarif. Ein Nebentarif darf über Mitternacht laufen. Nicht benötigte Preise kannst du auf 0 setzen.
- Die Tageskosten sind eine Schätzung auf Basis der aufgezeichneten Zähleränderungen. An Tarifgrenzen werden Änderungen zeitanteilig aufgeteilt.

Voraussetzung ist Home Assistant 2026.11 oder neuer. Die Karte hat keine externen Laufzeitabhängigkeiten.

## Unterstützung

Wenn dir die Karte gefällt, kannst du dich [mit einer Spende per PayPal bedanken](https://paypal.me/mrtnbt).

[MIT-Lizenz](LICENSE)
