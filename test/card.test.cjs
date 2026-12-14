const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

class Element {
  constructor() {
    this.children = [];
    this.style = {};
    this.isConnected = false;
  }
  set innerHTML(value) { this.html = value; this.children = []; }
  get innerHTML() { return this.html; }
  appendChild(child) { child.parentElement = this; this.children.push(child); }
  insertBefore(child, reference) { this.children.splice(this.children.indexOf(reference), 0, child); }
  attachShadow() { return this.shadowRoot = new Element(); }
  querySelector(selector) {
    this.nodes ||= new Map();
    if (!this.nodes.has(selector)) this.nodes.set(selector, { addEventListener() {} });
    return this.nodes.get(selector);
  }
  querySelectorAll() { return []; }
  addEventListener() {}
  getRootNode() { return { host: this.host }; }
}

function load(timers = {}) {
  const elements = new Map();
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../dist/daily-energy-dashboard-card.js'), 'utf8'), {
    window,
    ...timers,
    HTMLElement: Element,
    document: { createElement: () => new Element() },
    customElements: {
      get: key => elements.get(key),
      define: (key, value) => elements.set(key, value),
      whenDefined: () => Promise.resolve(),
    },
  });
  return { elements, window };
}

test('German, English and unsupported languages format live data and costs', () => {
  const { elements } = load();
  const Card = elements.get('configurable-energy-dashboard-card');
  const start = +new Date(2026, 0, 1);
  const end = +new Date(2026, 0, 2);
  const rows = Array.from({ length: 11 }, () => [
    [start, 0], [start + 4 * 3600000, 4], [start + 6 * 3600000, 6],
  ]);
  for (const [language, heading, cost, number] of [
    ['de-AT', 'Leistung heute', 'Nettokosten', '1,80'],
    ['en-GB', 'Power today', 'Net cost', '1.80'],
    ['fr', 'Power today', 'Net cost', '1.80'],
  ]) {
    const card = new Card();
    card.hass = { language, states: {} };
    card.setConfig({
      off_peak_start: '22:00', off_peak_end: '05:00',
      off_peak_price: 10, standard_price: 30, feed_in_price: 0, daily_fee: 100,
    });
    card.render(rows, [], start, end);
    assert.ok(card.innerHTML.includes(heading));
    assert.ok(card.innerHTML.includes(cost));
    assert.ok(card.innerHTML.includes('≈ ' + number + ' €'));
  }
});

test('picker sample images and editor fields follow the profile language', () => {
  const { elements, window } = load();
  const Card = elements.get('configurable-energy-dashboard-card');
  const Editor = elements.get('configurable-energy-dashboard-editor');
  assert.equal(window.customCards[0].preview, true);
  for (const [language, title, field] of [
    ['de', 'Energiedashboard mit Beispieldaten', 'PV-Ertrag gesamt'],
    ['en', 'Energy dashboard with sample data', 'Total solar production'],
  ]) {
    const card = new Card();
    card.host = { localName: 'hui-card-picker' };
    card.hass = { language };
    card.setConfig(Card.getStubConfig());
    card.connectedCallback();
    assert.equal(card.children[0].alt, title);
    assert.ok(decodeURIComponent(card.children[0].src).includes(title));

    const editor = new Editor();
    editor.hass = { language };
    editor.build();
    assert.equal(editor.controls.pv_energy.label, field);
  }
});

test('card title defaults when blank and renders custom text literally', () => {
  const Card = load().elements.get('configurable-energy-dashboard-card');
  const card = new Card();
  card.hass = { language: 'de', states: {} };
  const rows = Array.from({ length: 11 }, () => []);
  const start = +new Date(2026, 0, 1);
  const end = +new Date(2026, 0, 2);
  for (const [title, expected] of [
    [undefined, 'Daily Energy Dashboard'],
    ['  ', 'Daily Energy Dashboard'],
    ['  My <energy>  ', 'My <energy>'],
  ]) {
    card.setConfig({ title });
    card.render(rows, [], start, end);
    assert.equal(card.querySelector('.card-title').textContent, expected);
    if (title?.includes('<')) assert.ok(!card.innerHTML.includes('<energy>'));
  }
});

test('measured power holds its state between changes while the forecast stays linear', () => {
  const Card = load().elements.get('configurable-energy-dashboard-card');
  const card = new Card();
  card.hass = { language: 'en', states: {} };
  card.setConfig({ ev_power: 'sensor.charger', pv_power: 'sensor.solar', forecast_entry: 'demo' });
  const start = +new Date(2026, 0, 1);
  const end = start + 24 * 3600000;
  const rows = Array.from({ length: 11 }, () => []);
  const samples = [[start, 0], [start + 12 * 3600000, 6000], [start + 18 * 3600000, 0]];
  for (let i = 6; i <= 10; i++) rows[i] = samples;
  card.render(rows, samples, start, end);
  const measured = card.innerHTML.match(/d="M0\.00 220\.00H320\.00V0\.00H480\.00V220\.00"[^>]+stroke=/g);
  assert.equal(measured.length, 5);
  assert.match(card.innerHTML, /d="M0\.00 220\.00L320\.00 0\.00L480\.00 220\.00L[^"]+Z" fill="#fade2a"/);
});

test('split directional power, inversion, optional tile and hidden title', () => {
  const Card = load().elements.get('configurable-energy-dashboard-card');
  const card = new Card();
  const start = +new Date(2026, 0, 1), end = start + 86400000;
  card.hass = { language: 'en', states: {
    'sensor.import': { state: '2', attributes: { unit_of_measurement: 'kW' } },
    'sensor.export': { state: '-300', attributes: { unit_of_measurement: 'W' } },
  } };
  card.setConfig({
    grid_power: 'sensor.import', grid_power_negative: 'sensor.export',
    grid_power_split: true, grid_power_invert: true, grid_power_tile: true, hide_title: true,
  });
  const rows = Array.from({ length: 16 }, () => []);
  rows[8] = [[start, 2000], [start + 7200000, 0]];
  rows[13] = [[start, 300], [start + 3600000, 1000]];
  card.render(rows, [], start, end);
  assert.match(card.innerHTML, /Grid <b>-1\.70 kW/);
  assert.match(card.innerHTML, /class="tiles power-tiles"><article><div>Grid<\/div><strong>-1\.70 kW/);
  assert.match(card.innerHTML, /H26\.67V[^H]+H53\.33V[^"]+"[^>]+stroke="#f2495c"/);
  assert.doesNotMatch(card.innerHTML, /<h2 class="card-title">/);
});

test('square variants share pages and rotation skips disabled pages after a manual switch', () => {
  const timers = new Map();
  let nextTimer = 0;
  const { elements, window } = load({
    setTimeout(callback, ms) {
      timers.set(++nextTimer, { callback, ms });
      return nextTimer;
    },
    clearTimeout(id) { timers.delete(id); },
  });
  const type = 'configurable-energy-dashboard-card-square';
  assert.equal(window.customCards.length, 5);
  const rows = Array.from({ length: 16 }, () => []);
  const start = +new Date(2026, 0, 1);
  const config = { square_power: false, hide_title: true };
  const rotation = new (elements.get(type))();
  rotation.setConfig(config);
  rotation.isConnected = true;
  rotation.render(rows, [], start, start + 86400000);
  assert.match(rotation.innerHTML, /square-page square-overview/);
  assert.doesNotMatch(rotation.innerHTML, /data-page="power"/);
  const firstTimer = rotation.rotationTimer;
  rotation.showSquarePage('balance');
  assert.equal(timers.has(firstTimer), false);
  assert.match(rotation.innerHTML, /square-page square-balance/);
  const timer = timers.get(rotation.rotationTimer);
  assert.equal(timer.ms, 30000);
  timer.callback();
  assert.match(rotation.innerHTML, /square-page square-overview/);
  rotation.disconnectedCallback();
  assert.equal(timers.size, 0);

  const power = new (elements.get(type + '-power'))();
  power.setConfig({ hide_title: true, pv_power: 'sensor.pv', pv_power_tile: true });
  power.render(rows, [], start, start + 86400000);
  assert.match(power.innerHTML, /square-page square-power/);
  assert.match(power.innerHTML, /class="legend"><\/div><div class="tiles power-tiles">/);
  assert.doesNotMatch(power.innerHTML, /data-page=/);

  const singlePage = new (elements.get(type))();
  singlePage.setConfig({ square_overview: false, square_power: false });
  singlePage.isConnected = true;
  singlePage.render(rows, [], start, start + 86400000);
  assert.match(singlePage.innerHTML, /square-page square-balance/);
  assert.doesNotMatch(singlePage.innerHTML, /data-page=/);
  assert.equal(timers.size, 0);
});
