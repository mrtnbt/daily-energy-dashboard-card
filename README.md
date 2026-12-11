# Daily Energy Dashboard

![Daily Energy Dashboard icon](docs/daily-energy-dashboard-icon.png)

[Deutsch](README.de.md)

A configurable Home Assistant dashboard card for daily solar production, grid import, battery charge, instantaneous power and estimated electricity cost. The card and its visual editor follow the language selected in your Home Assistant profile. German and English are supported. Other languages fall back to English.

![Daily Energy Dashboard with sample data](docs/energy-dashboard-preview.svg)

<!-- ha-marketplace:exclude-start -->
## Install or update

[![Open Daily Energy Dashboard in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mrtnbt&repository=daily-energy-dashboard-card&category=plugin)
[![Open Daily Energy Dashboard through HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mrtnbt&repository=daily-energy-dashboard-card&category=plugin)

- **HACS.** Install or update **Daily Energy Dashboard** under **Dashboard**. If it is missing from your catalog, add [the repository](https://github.com/mrtnbt/daily-energy-dashboard-card) as a custom repository with category **Dashboard**.
- **Home Assistant Marketplace.** Install the card as Dashboard content. You can also use **Add from link** with the same repository URL.
- **Manual installation.** Copy the release asset `daily-energy-dashboard-card.js` to your Home Assistant `www` directory and register `/local/daily-energy-dashboard-card.js` as a JavaScript module under **Settings → Dashboards → Resources**. For a manual update, replace the existing file.

After installing or updating, reload Home Assistant in your browser. New cards are available under **Add card → Daily Energy Dashboard**. Existing cards keep their configuration. If you switch from manual installation to HACS or Marketplace, remove the old manual resource entry so Home Assistant loads a single copy. Use a panel view for a full-width card.

<!-- ha-marketplace:exclude-end -->

## Configure

Enter a custom title, leave the title field empty to use **Daily Energy Dashboard**, or select **Hide title** to remove the heading entirely.

- Choose cumulative meters in Wh, kWh or MWh. Use separate increasing totals for import, export, battery charge and battery discharge.
- Select power sensors in W, kW or MW and battery state of charge in percent. Enable Recorder history for the selected entities to display their charts.
- Under **Instantaneous power**, select a single entity whose sign indicates direction, or enable **Two entities for the directions** and select a sensor for each direction. In two-entity mode the card subtracts the magnitude of the negative sensor from the magnitude of the positive sensor. For example, assign grid import to positive and export to negative, or battery discharge to positive and charging to negative.
- Enable sign inversion on any series to swap which direction appears above zero. This also changes the value in the tooltip, legend and power tile.
- Enable a power tile for each series you want above **Power today**. Each tile shows the current value and today's recorded curve. Tiles use their own rows, and the last tile spans the full row when the count is odd.
- Optionally choose a Forecast.Solar installation. It must provide the `forecast_solar.get_forecast` action. The forecast appears above the zero line.
- Enter prices and export credit in euro cents per kWh and the fixed charge in euro cents per day. Equal off-peak start and end times enable a flat standard rate. Off-peak periods can span midnight. Enter 0 for unused prices.
- The daily cost is an estimate based on recorded meter changes. Changes spanning a tariff boundary are allocated in proportion to time.

Requires Home Assistant 2026.11 or newer. The card has no external runtime dependencies.

## Support

If the card is useful to you, you can [say thanks with a donation via PayPal](https://paypal.me/mrtnbt).

[MIT license](LICENSE)
