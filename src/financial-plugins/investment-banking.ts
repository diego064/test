import { PluginManifest } from "../types";

export const investmentBankingManifest: PluginManifest = {
  name: "investment-banking",
  version: "1.0.0",
  description: "Investment banking plugin for M&A advisory, deal structuring, pitch book generation, and transaction analysis.",
  marketplace: "financial-services-plugins",
  dependencies: ["financial-analysis"],
  capabilities: [
    { name: "ma-analysis", description: "Mergers & acquisitions deal analysis, synergy modeling, and accretion/dilution" },
    { name: "deal-structuring", description: "Structure transactions including consideration mix and financing" },
    { name: "pitch-book-generation", description: "Generate structured pitch book content and comparable analysis" },
  ],
  tools: [
    {
      name: "run_accretion_dilution",
      description: "Model EPS accretion/dilution for an M&A transaction.",
      inputSchema: {
        type: "object",
        properties: {
          acquirer_eps: { type: "number", description: "Acquirer standalone EPS" },
          acquirer_shares: { type: "number", description: "Acquirer diluted shares outstanding (millions)" },
          target_net_income: { type: "number", description: "Target net income (USD millions)" },
          deal_value: { type: "number", description: "Total deal value (USD millions)" },
          cash_consideration_pct: { type: "number", description: "Percentage paid in cash (0-1)" },
          cost_of_debt: { type: "number", description: "Interest rate on deal debt (decimal)" },
          synergies: { type: "number", description: "After-tax annual synergies (USD millions)" },
          tax_rate: { type: "number", description: "Combined effective tax rate (decimal)" },
        },
        required: ["acquirer_eps", "acquirer_shares", "target_net_income", "deal_value"],
      },
    },
    {
      name: "build_lbo_model",
      description: "Build a leveraged buyout (LBO) model and compute investor returns.",
      inputSchema: {
        type: "object",
        properties: {
          entry_ebitda: { type: "number", description: "Entry year EBITDA (USD millions)" },
          entry_multiple: { type: "number", description: "EV/EBITDA entry multiple" },
          exit_multiple: { type: "number", description: "EV/EBITDA exit multiple" },
          hold_period_years: { type: "number", description: "Projected hold period in years" },
          leverage_ratio: { type: "number", description: "Total debt / EBITDA at entry" },
          ebitda_cagr: { type: "number", description: "Projected EBITDA CAGR (decimal)" },
          cost_of_debt: { type: "number", description: "Blended interest rate on debt (decimal)" },
        },
        required: ["entry_ebitda", "entry_multiple", "exit_multiple", "hold_period_years", "leverage_ratio"],
      },
    },
    {
      name: "comparable_company_analysis",
      description: "Run a comparable company analysis (comps) for a target company.",
      inputSchema: {
        type: "object",
        properties: {
          target: {
            type: "object",
            properties: {
              name: { type: "string" },
              revenue: { type: "number" },
              ebitda: { type: "number" },
              net_income: { type: "number" },
            },
            required: ["name", "revenue", "ebitda"],
          },
          comps: {
            type: "array",
            items: {
              type: "object",
              properties: {
                name: { type: "string" },
                enterprise_value: { type: "number" },
                revenue: { type: "number" },
                ebitda: { type: "number" },
                net_income: { type: "number" },
              },
            },
          },
        },
        required: ["target", "comps"],
      },
    },
  ],
};
