# Publish an update

1. Review the bilingual release notes in [CHANGELOG.md](../CHANGELOG.md) and the English and German READMEs. Check the green icon in both READMEs and verify that the GitHub **Sponsor** button uses the PayPal link from `.github/FUNDING.yml`.
2. Run `node --test` and `node --check dist/daily-energy-dashboard-card.js`. After pushing the approved changes, wait for both jobs in the GitHub **Validate** workflow, including the HACS check for category `plugin`.
3. Create the GitHub release for the approved tag and attach `dist/daily-energy-dashboard-card.js` as `daily-energy-dashboard-card.js`. The release workflow can attach it after publication. Check that the downloadable file matches the tested card.
4. Update an installation through HACS and reload Home Assistant. Verify that existing entities still show, the visual editor opens and the new options are available. HACS lists the repository under **Dashboard** and shows the English README on the repository detail page.

The PNG icon is used in the README. The layout image in Home Assistant's card picker is a separate preview. Dashboard repositories have no icon field in `hacs.json`.

[HACS dashboard packaging](https://hacs.dev/docs/publish/plugin/) · [Home Assistant Marketplace manifest fields](https://contributors.home-assistant.io/marketplace/reference/hacs-json/)
