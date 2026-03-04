import { PluginManifest } from "../types";

export const wealthManagementManifest: PluginManifest = {
  name: "wealth-management",
  version: "1.0.0",
  description: "Wealth management plugin for portfolio construction, asset allocation, financial planning, and client reporting.",
  marketplace: "financial-services-plugins",
  dependencies: ["financial-analysis"],
  capabilities: [
    { name: "portfolio-construction", description: "Optimize portfolio allocation using MPT, Black-Litterman, and risk parity" },
    { name: "financial-planning", description: "Model retirement, tax, and estate planning scenarios" },
    { name: "client-reporting", description: "Generate performance attribution and client-ready reports" },
  ],
  tools: [
    {
      name: "optimize_portfolio",
      description: "Construct an optimal portfolio using mean-variance optimization or alternative frameworks.",
      inputSchema: {
        type: "object",
        properties: {
          assets: {
            type: "array",
            items: {
              type: "object",
              properties: {
                ticker: { type: "string" },
                expected_return: { type: "number", description: "Annualized expected return (decimal)" },
                volatility: { type: "number", description: "Annualized volatility (decimal)" },
              },
              required: ["ticker", "expected_return", "volatility"],
            },
          },
          correlation_matrix: {
            type: "array",
            items: { type: "array", items: { type: "number" } },
            description: "N x N correlation matrix for the assets",
          },
          method: {
            type: "string",
            enum: ["mean-variance", "risk-parity", "black-litterman"],
            description: "Optimization framework to use",
          },
          target_return: { type: "number", description: "Target portfolio return (optional)" },
          risk_tolerance: { type: "string", enum: ["conservative", "moderate", "aggressive"] },
        },
        required: ["assets", "method"],
      },
    },
    {
      name: "run_retirement_projection",
      description: "Project retirement savings adequacy and income sustainability.",
      inputSchema: {
        type: "object",
        properties: {
          current_age: { type: "number" },
          retirement_age: { type: "number" },
          current_savings: { type: "number", description: "Current investable assets (USD)" },
          annual_contribution: { type: "number", description: "Annual savings contribution (USD)" },
          expected_annual_return: { type: "number", description: "Expected portfolio return (decimal)" },
          inflation_rate: { type: "number", description: "Assumed inflation rate (decimal)" },
          desired_annual_income: { type: "number", description: "Desired retirement income in today's dollars (USD)" },
          life_expectancy: { type: "number" },
        },
        required: ["current_age", "retirement_age", "current_savings", "desired_annual_income"],
      },
    },
    {
      name: "generate_performance_report",
      description: "Generate a performance attribution report for a client portfolio.",
      inputSchema: {
        type: "object",
        properties: {
          client_name: { type: "string" },
          portfolio_value: { type: "number" },
          period_start: { type: "string" },
          period_end: { type: "string" },
          holdings: {
            type: "array",
            items: {
              type: "object",
              properties: {
                asset: { type: "string" },
                weight: { type: "number" },
                return: { type: "number" },
                asset_class: { type: "string" },
              },
              required: ["asset", "weight", "return"],
            },
          },
          benchmark_return: { type: "number" },
        },
        required: ["client_name", "portfolio_value", "period_start", "period_end", "holdings"],
      },
    },
  ],
};
