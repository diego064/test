import { PluginManifest } from "../types";

export const privateEquityManifest: PluginManifest = {
  name: "private-equity",
  version: "1.0.0",
  description: "Private equity plugin for fund management, portfolio monitoring, IRR analysis, and investment committee materials.",
  marketplace: "financial-services-plugins",
  dependencies: ["financial-analysis", "investment-banking"],
  capabilities: [
    { name: "fund-analytics", description: "Track fund-level metrics: DPI, TVPI, IRR, MOIC across vintages" },
    { name: "portfolio-monitoring", description: "Monitor portfolio company performance vs. entry underwriting" },
    { name: "ic-materials", description: "Generate investment committee memos and deal summaries" },
  ],
  tools: [
    {
      name: "compute_fund_metrics",
      description: "Compute fund-level performance metrics (IRR, MOIC, DPI, TVPI, RVPI).",
      inputSchema: {
        type: "object",
        properties: {
          fund_name: { type: "string" },
          cash_flows: {
            type: "array",
            items: {
              type: "object",
              properties: {
                date: { type: "string", description: "ISO 8601 date" },
                amount: { type: "number", description: "Negative = capital call, positive = distribution" },
              },
              required: ["date", "amount"],
            },
          },
          nav: { type: "number", description: "Current net asset value (USD millions)" },
          total_committed: { type: "number", description: "Total committed capital (USD millions)" },
        },
        required: ["fund_name", "cash_flows", "nav", "total_committed"],
      },
    },
    {
      name: "monitor_portfolio_company",
      description: "Monitor a portfolio company's actual performance against entry underwriting assumptions.",
      inputSchema: {
        type: "object",
        properties: {
          company_name: { type: "string" },
          entry_date: { type: "string" },
          entry_assumptions: {
            type: "object",
            properties: {
              revenue_cagr: { type: "number" },
              ebitda_margin_target: { type: "number" },
              exit_multiple: { type: "number" },
              hold_period_years: { type: "number" },
            },
          },
          actuals: {
            type: "array",
            items: {
              type: "object",
              properties: {
                period: { type: "string" },
                revenue: { type: "number" },
                ebitda: { type: "number" },
              },
            },
          },
        },
        required: ["company_name", "entry_date", "entry_assumptions", "actuals"],
      },
    },
    {
      name: "draft_ic_memo",
      description: "Generate a structured investment committee memo for a new deal or follow-on investment.",
      inputSchema: {
        type: "object",
        properties: {
          company_name: { type: "string" },
          deal_type: { type: "string", enum: ["buyout", "growth", "carve-out", "add-on", "recap"] },
          sector: { type: "string" },
          deal_summary: { type: "string" },
          investment_thesis: { type: "array", items: { type: "string" } },
          key_risks: { type: "array", items: { type: "string" } },
          financial_summary: { type: "object" },
          return_analysis: { type: "object" },
        },
        required: ["company_name", "deal_type", "sector", "deal_summary"],
      },
    },
  ],
};
