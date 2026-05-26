# logbook-map

Airtable Custom Block that displays the Leaflet flight map inside the Airtable logbook base.

## What it is

This block is a thin iframe wrapper — it renders the map hosted at https://justin-lenhart.github.io/logbook/ inside the Airtable interface. All map data and logic lives in the [`logbook` repo](https://github.com/justin-lenhart/logbook).

```
logbook-map/
└── leaflet_map/
    ├── block.json          # Airtable block manifest
    └── frontend/
        └── index.js        # Renders the iframe
```

## Map data

The map reads `map_data.geojson` from GitHub Pages at load time (`cache: "no-cache"`). To update the map with new flight data, use the `logbook-import` CLI in the `logbook` repo:

```sh
# From logbook/logbook-tools, with venv active:
logbook-import export-map --update
```

Or as part of a flight import:

```sh
logbook-import import-actual --role pic --commit --update-map
```

See the [logbook repo README](https://github.com/justin-lenhart/logbook) for full setup and command details.

## Development

```sh
cd leaflet_map
npm install
npx block run    # starts local dev server, opens in Airtable
```

```sh
npx block release   # deploy to Airtable
```
