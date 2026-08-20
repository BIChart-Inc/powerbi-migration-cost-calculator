# Simple Migration Calculator App

This is a basic version of our migration cost calculator that we built in **Fabric Apps + Rayfin**.

Rather than an Excel spreadsheet, we use the calculator as an app to create and analyze different scenarios. This version is a good starting point to estimate your own unique environment and constraints.

**Try it:** [bichart.ai/cost-calculator](https://bichart.ai/cost-calculator?utm_source=github)

**Read the article:** [Tableau to Power BI migration cost calculator](https://bichart.ai/blog/tableau-to-power-power-bi-migration-cost-calculator)

## What we built

The full calculator is a Microsoft Fabric App, deployed with Rayfin. Teams run estimates in the workspace, adjust assumptions, and compare named scenarios — the same job a spreadsheet used to do, without the shared-file mess.

This public app is the simplified front door:

- **Inventory** — workbook range, total workbooks, share to migrate, published data sources, and complexity split (XS–XL)
- **Team** — Power BI / Fabric maturity, dedicated professionals, and an editable hourly rate (starts at $100)
- **Results** — hours, duration, and estimated cost

No email gate. Scenario save/load is disabled here; drafts stay in the browser only. The Fabric-hosted app is where named scenarios live — see [docs/FABRIC_APP.md](docs/FABRIC_APP.md).

Inputs are things most Tableau teams already know: workbook count, published data sources, dashboard complexity, and team capacity.

## Local development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

```bash
npm test
npm run typecheck
```

## License

[AGPL-3.0](LICENSE)
