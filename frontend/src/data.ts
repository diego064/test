export interface PluginCapability {
  name: string;
  description: string;
}

export interface ToolParam {
  type: string;
  description?: string;
  enum?: string[];
  items?: { type: string };
}

export interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: string;
    properties: Record<string, ToolParam>;
    required?: string[];
  };
}

export interface PluginManifest {
  name: string;
  version: string;
  description: string;
  marketplace: string;
  dependencies?: string[];
  capabilities: PluginCapability[];
  tools: ToolDefinition[];
}

export const PLUGINS: PluginManifest[] = [
  {
    name: "financial-analysis",
    version: "1.0.0",
    description:
      "Core financial analysis plugin providing foundational tools for financial modeling, valuation, and data analysis.",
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
            free_cash_flows: { type: "array", description: "Projected FCFs in USD millions" },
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
            data: { type: "array", description: "Raw financial data rows" },
            base_currency: { type: "string", description: "Target currency (e.g. USD)" },
            base_period: { type: "string", description: "Reference fiscal year (e.g. 2024)" },
          },
          required: ["data"],
        },
      },
    ],
  },
  {
    name: "investment-banking",
    version: "1.0.0",
    description:
      "Investment banking plugin for M&A advisory, deal structuring, pitch book generation, and transaction analysis.",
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
            target: { type: "object", description: "Target company data" },
            comps: { type: "array", description: "Comparable companies" },
          },
          required: ["target", "comps"],
        },
      },
    ],
  },
  {
    name: "equity-research",
    version: "1.0.0",
    description:
      "Equity research plugin for stock analysis, earnings modeling, price target derivation, and research report generation.",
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
            historical_periods: { type: "array", description: "Historical financial periods" },
            forecast_years: { type: "number", description: "Number of years to forecast" },
            revenue_growth_assumptions: { type: "array", description: "YoY revenue growth rates (decimal)" },
            margin_assumptions: { type: "object", description: "Gross/EBITDA/net margin targets" },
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
            methodologies: { type: "array", description: "Valuation methods with weights and implied prices" },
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
            key_catalysts: { type: "array", description: "Bullish catalysts" },
            key_risks: { type: "array", description: "Downside risks" },
            valuation_summary: { type: "string" },
          },
          required: ["company_name", "sector", "rating"],
        },
      },
    ],
  },
  {
    name: "private-equity",
    version: "1.0.0",
    description:
      "Private equity plugin for fund management, portfolio monitoring, IRR analysis, and investment committee materials.",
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
            cash_flows: { type: "array", description: "Capital calls (negative) and distributions (positive)" },
            nav: { type: "number", description: "Current NAV (USD millions)" },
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
            entry_assumptions: { type: "object", description: "Revenue CAGR, EBITDA margin, exit multiple targets" },
            actuals: { type: "array", description: "Actual period-by-period financials" },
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
            investment_thesis: { type: "array", description: "Thesis bullet points" },
            key_risks: { type: "array", description: "Risk factors" },
          },
          required: ["company_name", "deal_type", "sector", "deal_summary"],
        },
      },
    ],
  },
  {
    name: "wealth-management",
    version: "1.0.0",
    description:
      "Wealth management plugin for portfolio construction, asset allocation, financial planning, and client reporting.",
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
            assets: { type: "array", description: "Assets with expected return and volatility" },
            correlation_matrix: { type: "array", description: "N×N correlation matrix" },
            method: { type: "string", enum: ["mean-variance", "risk-parity", "black-litterman"] },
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
            desired_annual_income: { type: "number", description: "Desired retirement income in today's dollars" },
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
            holdings: { type: "array", description: "Holdings with weight, return, and asset class" },
            benchmark_return: { type: "number" },
          },
          required: ["client_name", "portfolio_value", "period_start", "period_end", "holdings"],
        },
      },
    ],
  },
];

export const PLUGIN_ICONS: Record<string, string> = {
  "financial-analysis": "📊",
  "investment-banking": "🏦",
  "equity-research": "📈",
  "private-equity": "💼",
  "wealth-management": "🏛️",
};

export const PLUGIN_COLORS: Record<string, { bg: string; border: string; badge: string }> = {
  "financial-analysis": { bg: "#f0f9ff", border: "#bae6fd", badge: "#0ea5e9" },
  "investment-banking": { bg: "#fdf4ff", border: "#e9d5ff", badge: "#a855f7" },
  "equity-research": { bg: "#f0fdf4", border: "#bbf7d0", badge: "#22c55e" },
  "private-equity": { bg: "#fff7ed", border: "#fed7aa", badge: "#f97316" },
  "wealth-management": { bg: "#fefce8", border: "#fde68a", badge: "#eab308" },
};
