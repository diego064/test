import { PluginManifest } from "../types";
import { financialAnalysisManifest } from "./financial-analysis";
import { investmentBankingManifest } from "./investment-banking";
import { equityResearchManifest } from "./equity-research";
import { privateEquityManifest } from "./private-equity";
import { wealthManagementManifest } from "./wealth-management";

interface MarketplaceDefinition {
  plugins: string[];
  manifests: Record<string, PluginManifest>;
}

export const KNOWN_MARKETPLACES: Record<string, MarketplaceDefinition> = {
  "anthropics/financial-services-plugins": {
    plugins: [
      "financial-analysis",
      "investment-banking",
      "equity-research",
      "private-equity",
      "wealth-management",
    ],
    manifests: {
      "financial-analysis": financialAnalysisManifest,
      "investment-banking": investmentBankingManifest,
      "equity-research": equityResearchManifest,
      "private-equity": privateEquityManifest,
      "wealth-management": wealthManagementManifest,
    },
  },
};

export {
  financialAnalysisManifest,
  investmentBankingManifest,
  equityResearchManifest,
  privateEquityManifest,
  wealthManagementManifest,
};
