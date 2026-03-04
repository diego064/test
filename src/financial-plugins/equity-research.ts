import { PluginManifest } from "../types";

export const equityResearchManifest: PluginManifest = {
  name: "equity-research",
  version: "1.0.0",
  description: "Equity research plugin for stock analysis, earnings modeling, price target derivation, and research report generation.",
  marketplace: "financial-services-plugins",
  dependencies: ["financial-analysis"],
  capabilities: [
    { name: "earnings-modeling", description: "Build consensus and proprietary earnings models with segment breakdown" },
    { name: "price-target", description: "Derive price targets using multiple methodologies (DCF, EV/EBITDA, P/E)" },
    { name: "research-reports", description: "Generate structured equity research reports and investment theses" },
  ],
  tools: [
    {
      name: "build_earnings_model",
      description: "Build a multi-period earnings model with revenue drivers and margin assumptions.",
      inputSchema: {
        type: "object",
        properties: {
          company_name: { type: "string" },
          historical_periods: {
            type: "array",
            items: {
              type: "object",
              properties: {
                period: { type: "string" },
                revenue: { type: "number" },
                gross_margin: { type: "number" },
                ebitda_margin: { type: "number" },
                eps: { type: "number" },
              },
            },
          },
          forecast_years: { type: "number", description: "Number of years to forecast" },
          revenue_growth_assumptions: {
            type: "array",
            items: { type: "number" },
            description: "YoY revenue growth rates for each forecast year (decimal)",
          },
          margin_assumptions: {
            type: "object",
            properties: {
              gross_margin: { type: "number" },
              ebitda_margin: { type: "number" },
              net_margin: { type: "number" },
            },
          },
        },
        required: ["company_name", "historical_periods", "forecast_years"],
      },
    },
    {
      name: "derive_price_target",
      description: "Derive a 12-month price target using a blend of valuation methodologies.",
      inputSchema: {
        type: "object",
        properties: {
          company_name: { type: "string" },
          methodologies: {
            type: "array",
            items: {
              type: "object",
              properties: {
                method: { type: "string", enum: ["DCF", "EV_EBITDA", "PE", "PB", "EV_REVENUE"] },
                weight: { type: "number", description: "Weight in blended target (0-1)" },
                implied_price: { type: "number" },
              },
              required: ["method", "weight", "implied_price"],
            },
          },
          current_price: { type: "number" },
        },
        required: ["company_name", "methodologies"],
      },
    },
    {
      name: "generate_investment_thesis",
      description: "Generate a structured investment thesis for a company given analysis inputs.",
      inputSchema: {
        type: "object",
        properties: {
          company_name: { type: "string" },
          sector: { type: "string" },
          rating: { type: "string", enum: ["Buy", "Outperform", "Hold", "Underperform", "Sell"] },
          key_catalysts: { type: "array", items: { type: "string" } },
          key_risks: { type: "array", items: { type: "string" } },
          valuation_summary: { type: "string" },
        },
        required: ["company_name", "sector", "rating"],
      },
    },
  ],
};
