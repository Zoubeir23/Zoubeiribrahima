## What it is for

Claude Code skills are not only for developers. The ECC project publishes eight that encode the know-how of supply chain trades: transport, customs, energy, inventory, production, quality, returns. Each one describes working methods that the agent applies to your data.

This guide presents them, with a ready-to-paste prompt and a clear warning: they are analysis aids, not advice from a licensed professional.

## Where each piece comes from

Everything comes from ECC, the project of Affaan Mustafa under the MIT license: [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC). Descriptions rephrased from the repository, reviewed on November 29, 2026. The names cited exist in the repository at that date.

## 1. Install ECC only once

You need Node.js 18 or later, Git and Claude Code 2.1 or later.

```bash
npx ecc-universal@2.2.3 setup
```

Or, from Claude Code:

```text
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

One path only, never both. Installed as a plugin, ECC prefixes its items (`/ecc:...`).

## 2. The eight skills

| Skill | What it covers |
| --- | --- |
| `carrier-relationship-management` | Managing a portfolio of carriers: rate negotiation, performance tracking, allocation of shipments, calls for tender. |
| `customs-trade-compliance` | Customs documents, tariff classification, duty optimization, restricted party screening, multi-jurisdiction compliance. |
| `energy-procurement` | Buying electricity and gas: tariff optimization, peak charges, evaluation of renewable energy contracts. |
| `inventory-demand-planning` | Demand forecasting, safety stock, replenishment, effect of promotions for multi-site retailers. |
| `logistics-exception-management` | Delays, damage, losses and disputes with carriers. |
| `production-scheduling` | Scheduling, line balancing, changeovers, bottlenecks. |
| `quality-nonconformance` | Quality control, non-conformance investigation, root cause analysis, corrective actions, supplier quality. |
| `returns-reverse-logistics` | Return authorization, inspection, disposition decisions, refunds, fraud, warranties. |

The repository presents these skills as codified expertise, fed by professionals of the field: it is a starting point to structure your analysis, not regulatory advice.

## 3. The prompt to paste

```text
Here is my problem: [describe it: a carrier that is repeatedly late, a stock-out,
a supplier non-conformance...]. Here is the data: [paste an excerpt or give the file].

1. First ask me the questions you are missing, five at most.
2. Apply the method of the suitable skill and show each step of your reasoning.
3. Give three actions ranked by effect and by effort, with the expected figure
   and the assumption behind it.
4. Say what you cannot know without my real data.

Conclude nothing about legal compliance: only point out what needs to be checked.
```

## 4. Check before acting

Recompute a key figure yourself by hand or in your spreadsheet. For customs, tax or regulation, have it validated by the competent person: a wrong tariff classification costs a fine, not a warning.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
