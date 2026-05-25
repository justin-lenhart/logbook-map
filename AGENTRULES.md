# logbook-map-block — Agent Rules
#### General Info
## Project Purpose

Minimal Airtable custom block that embeds the logbook flight map
into an Airtable Interface page as an iframe.

The map lives at: https://justin-lenhart.github.io/logbook/
It is maintained by a separate repo (logbook-tools) and auto-updates
via a Python CLI + GitHub Pages pipeline. This block does NOT own
or replicate that logic.

Primary goal:

​```text
Display the finished map inside Airtable. Nothing more.
​```

---

## What This Block Is NOT

- Not a data pipeline
- Not a map renderer — the map is already built
- Not querying Airtable data directly
- Not a replacement for the GitHub Pages map

---

## Architecture

​```text
Airtable Interface page
  └── Custom Block (this repo)
        └── iframe → https://justin-lenhart.github.io/logbook/