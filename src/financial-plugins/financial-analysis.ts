import { PluginManifest } from "../types";

export const financialAnalysisManifest: PluginManifest = {
  name: "financial-analysis",
  version: "1.0.0",
  description: "Core financial analysis plugin providing foundational tools for financial modeling, valuation, and data analysis.",
  marketplace: "financial-services-plugins",
  capabilities: [
    { name: "financial-modeling", description: "Build and evaluate financial models (DCF, LBO, merger models)" },
    { name: "ratio-analysis", description: "Compute and interpret financial ratios from statements" },
    { name: "data-normalization", description: "Normalize and clean financial datasets across periods and geographies" },
  ],
  tools: [
    {
      name: "run_dcf_model",
      description: "Run a Discounted Cash Flow (DCF) valuation given projected free cash flows, WACC, and terminal growth rate.",
      inputSchema: {
        type: "object",
        properties: {
          free_cash_flows: { type: "array", items: { type: "number" }, description: "Projected FCFs in USD millions" },
          wacc: { type: "number", description: "Weighted average cost of capital (decimal, e.g. 0.10 for 10%)" },
          terminal_growth_rate: { type: "number", description: "Terminal growth rate (decimal)" },
          net_debt: { type: "number", description: "Net debt to derive equity value" },
          shares_outstanding: { type: "number", description: "Shares outstanding in millions" },
        },
        required: ["free_cash_flows", "wacc", "terminal_growth_rate"],
      },
    },
    {
      name: "compute_financial_ratios",
      description: "Compute standard financial ratios (liquidity, profitability, leverage) from income statement and balance sheet data.",
      inputSchema: {
        type: "object",
        properties: {
          revenue: { type: "number" },
          gross_profit: { type: "number" },
          ebitda: { type: "number" },
          net_income: { type: "number" },
          total_assets: { type: "number" },
          total_equity: { type: "number" },
          total_debt: { type: "number" },
          current_assets: { type: "number" },
          current_liabilities: { type: "number" },
        },
        required: ["revenue"],
      },
    },
    {
      name: "normalize_financial_data",
      description: "Normalize financial statement data across reporting periods and currencies.",
      inputSchema: {
        type: "object",
        properties: {
          data: { type: "array", items: { type: "object" }, description: "Raw financial data rows" },
          base_currency: { type: "string", description: "Target currency (e.g. USD)" },
          base_period: { type: "string", description: "Reference fiscal year (e.g. 2024)" },
        },
        required: ["data"],
      },
    },
  ],
};
