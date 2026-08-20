# Power BI migration cost calculator

Estimate Tableau-to-Power BI migration effort, duration, and cost.

**Try it:** [bichart.ai/cost-calculator](https://bichart.ai/cost-calculator?utm_source=github)

## What it estimates

- Total migration effort (hours)
- Project duration
- Traditional consulting / development cost

The inputs are things most Tableau teams already know: workbook count, published data sources, dashboard complexity, and team capacity.

## How it works

Three steps. No email gate.

1. **Inventory** — workbook range, total workbooks, share to migrate, published data sources, and complexity split (XS–XL)
2. **Team** — Power BI / Fabric maturity, dedicated professionals, and an editable hourly rate (starts at $100)
3. **Results** — hours, duration, and estimated cost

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

## Related

The public calculator is the lightweight version. The Fabric-hosted app is the internal estimator with saved scenarios and the same pricing engine — see [docs/FABRIC_APP.md](docs/FABRIC_APP.md).

## License

[AGPL-3.0](LICENSE)
