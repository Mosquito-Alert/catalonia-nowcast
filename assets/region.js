/* The region the pages show: written from regions/catalonia.yml by scripts/regions/build_portal.sh. */
window.PORTAL_REGION = {
  "id": "catalonia",
  "tz": "Europe/Madrid",
  "data": "../catalonia-nowcast-data/",
  "languages": ["en", "ca", "es"],
  "pages": ["index.html", "municipalities.html", "map100.html", "about.html"],
  "measures": ["smart_trap_catch"],
  "season_measure": null,
  "inputs": ["weather", "smart_traps"],
  "basemap": "icgc",
  "funding_footer": true,
  "first_day": "2025-01-01"
};
