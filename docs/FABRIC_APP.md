# Fabric app (internal estimator)

The **Simple Migration Calculator App** at [bichart.ai/cost-calculator](https://bichart.ai/cost-calculator?utm_source=github) is this repo: a three-step estimate anyone can run in a browser. Scenario saving is disabled here.

The **Fabric app** is the same pricing engine hosted as a Microsoft Fabric App. Use it when you need the estimator inside a customer workspace, with sign-in and saved scenarios.

Reference implementation: `C:\code\bichart\rayfin\myfirstapp` (Rayfin item name: **Calculator**).

## What you get vs this repo

| | Simple Migration Calculator App (this repo) | Fabric app |
|---|---|---|
| Audience | Prospects, GitHub, marketing site | Internal / customer Fabric workspace |
| Flow | Inventory → Team → Results | Inventory → Assumptions → Calculator |
| Auth | None | Fabric SSO via Rayfin |
| Scenarios | Disabled — no save/load | Saved scenarios (`CalculatorScenario` + `MigrationClient`) |
| Extra knobs | Hidden (defaults applied) | Rates, phase split, technology cost, load/save |

Both use `src/lib/pricing` (model v1). Change hours, rates, or BIChart savings there.

## How the Fabric app is put together

```
rayfin/rayfin.yml     # app name, auth, static hosting (serves dist/)
rayfin/data/          # TypeScript entities → Fabric SQL
  MigrationClient.ts
  CalculatorScenario.ts
src/lib/pricing/      # shared estimate engine
src/components/       # Inventory, Assumptions, Results
```

`rayfin up` deploys the data model, auth, and the built frontend into a Fabric workspace. The app item then runs in the Fabric portal — it is not meant to be opened as a bare `localhost` URL without the portal embed.

## Commands you will actually use

From the Fabric app repo, after Node.js is installed:

```bash
npx rayfin login
npx rayfin up            # deploy (or npm run fabric:deploy)
npx rayfin up status     # confirm the app URL
npm run dev              # local Vite UI
```

Local preview against a live workspace: start `npm run dev`, then open the Fabric app item with the portal embed (`devUri=http://localhost:5173`). The portal supplies the SSO token.

Do not edit the Fabric SQL database in the portal. Schema changes go in `rayfin/data/` and ship with `rayfin up`.

## When to use which

- **Share a link / GitHub / website** → Simple Migration Calculator App
- **Run the estimate with a customer in Fabric, save named scenarios** → Fabric app
