# Changelog

## v1.2.0

### English

- Four square cards join the original dashboard card. Choose the rotating card or add Overview, Power, and Balance & Costs individually.
- Choose which pages rotate and how long each page stays visible. The default is 30 seconds. A manual selection restarts the interval, and a single selected page stays visible.
- The square Power card supports optional power tiles and touch interaction to inspect readings in today's chart.

The square layout was tested in Home Assistant at a 480 × 480 browser viewport. The original card keeps its existing configuration.

### Deutsch

- Vier quadratische Karten ergänzen das bisherige Energiedashboard. Du kannst die Wechselkarte verwenden oder Übersicht, Leistung sowie Bilanz & Kosten einzeln hinzufügen.
- Wähle die Seiten und ihre Anzeigedauer. Standard sind 30 Sekunden. Nach einem manuellen Wechsel beginnt das Intervall neu. Eine einzelne ausgewählte Seite bleibt sichtbar.
- Die quadratische Leistungskarte unterstützt optionale Leistungskacheln und zeigt beim Antippen des Diagramms die historischen Werte an.

Das quadratische Layout wurde in Home Assistant bei 480 × 480 Pixeln im Browser geprüft. Bestehende Karten behalten ihre Konfiguration.

## v1.1.0

### English

- Each power series supports one signed entity or two separate directional entities. Optional sign inversion applies to the chart, tooltip, legend and tile.
- Optional power tiles show the current value and today's history. They use only the rows they need, with a full-width tile at the end when the count is odd.
- The title can be hidden entirely. The card editor's native Home Assistant entity picker adapts to the available width.

Existing cards keep their entities. Update the card in HACS or Home Assistant Marketplace, then reload Home Assistant in your browser.

### Deutsch

- Pro Leistungskurve kannst du eine Entität mit Vorzeichen oder zwei getrennte Entitäten für die Leistungsrichtungen auswählen. Das Vorzeichen lässt sich pro Kurve umkehren, auch für Tooltip, Legende und Kachel.
- Optionale Leistungskacheln zeigen Momentanwert und Tagesverlauf. Sie füllen nur die benötigten Zeilen. Bei ungerader Anzahl belegt die letzte Kachel die volle Breite.
- Der Kartentitel lässt sich vollständig ausblenden. Die native Home-Assistant-Entitätsauswahl passt sich im Karteneditor an die verfügbare Breite an.

Bestehende Karten behalten ihre Entitäten. Aktualisiere die Karte in HACS oder im Home Assistant Marketplace und lade Home Assistant anschließend im Browser neu.

## v1.0.1

**English:** The power chart now holds the last reported PV, home, grid, battery and EV charging value until the next reading. In particular, an idle charger stays at 0 kW until charging actually begins. The solar forecast still uses linear interpolation.

**Deutsch:** Das Leistungsdiagramm hält den letzten gemeldeten Wert für PV, Haus, Netz, Batterie und Ladepunkt bis zur nächsten Messung. Ein inaktiver Ladepunkt bleibt dadurch bis zum tatsächlichen Ladestart bei 0 kW. Die PV-Prognose wird weiterhin linear interpoliert.
