# Dirtline Trails
A browser-based GPS ride logger and GPX viewer. No accounts, map services or build step.

Open index.html in a desktop browser and select Sample loop or import sample.gpx. The 10-minute loop is synthetic. To test GPS, serve the folder on HTTPS or run python -m http.server 8000 and visit http://localhost:8000 on the same computer. For iPhone, host index.html over HTTPS and open it in Safari.

1. Record ride starts a new track on the first GPS fix. Keep the screen awake and browser visible. Stop when parked.
2. Save ride stores a snapshot in browser storage. Export a GPX backup before switching tracks or clearing browser data. Exports contain precise locations and times. Keep personal tracks out of public repositories.
3. Select a saved ride and choose Follow trail. The display points to the nearest recorded sample by straight-line bearing. It cannot determine a safe route, obstacles or trail access. Use a dedicated map for navigation.

Distance sums great-circle segments within each track segment. Average includes idle intervals. Idle counts intervals below 0.83 m/s. Peak is the fastest interval average. GPS drift can inflate readings. Missing or unordered times disable timing stats. GPX import supports track segments up to 10 MB per file. Export preserves coordinates, segments and times only.

## Development
All app logic and styling live in index.html. Run node smoke.cjs for simulated checks. For browser integration tests install Python Playwright with pip install playwright and playwright install chromium, then run python test.py. Contributions welcome with synthetic tracks and expected results.
