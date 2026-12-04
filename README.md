# Good Balance

A small, responsive budgeting education website built with plain HTML, CSS, and JavaScript. It includes two complete pages, an interactive monthly budget snapshot, and a mobile navigation menu.

## Pages
- `index.html` — introduction, budgeting principles, and the monthly planner.
- `guide.html` — a five-step, practical budgeting guide.

## Run locally
Open `index.html` in a browser, or serve this directory with any static web server. The site has no build step or external runtime dependencies.

## Publish on GitHub Pages
The workflow in `.github/workflows/pages.yml` publishes the repository root to GitHub Pages when changes are pushed to `main` and supports manual runs. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source if Pages has not been configured yet. When the workflow completes, GitHub Pages shows the live site URL in the same settings area.

## Accessibility and privacy
The pages include semantic landmarks, a skip link, visible keyboard focus, labeled inputs, responsive layouts, and reduced-motion support. The planner calculates in the browser; it does not transmit or store entries. The content is general education, not personalized financial advice.
