import {
  financialAnalysisManifest,
  investmentBankingManifest,
  equityResearchManifest,
  privateEquityManifest,
  wealthManagementManifest,
} from "../financial-plugins/index";

const allPlugins = [
  financialAnalysisManifest,
  investmentBankingManifest,
  equityResearchManifest,
  privateEquityManifest,
  wealthManagementManifest,
];

describe("financial plugin manifests", () => {
  for (const plugin of allPlugins) {
    describe(plugin.name, () => {
      it("has required fields", () => {
        expect(plugin.name).toBeTruthy();
        expect(plugin.version).toBeTruthy();
        expect(plugin.description).toBeTruthy();
        expect(plugin.marketplace).toBe("financial-services-plugins");
      });

      it("has at least one capability", () => {
        expect(plugin.capabilities.length).toBeGreaterThan(0);
      });

      it("has at least one tool", () => {
        expect(plugin.tools.length).toBeGreaterThan(0);
      });

      it("each tool has name, description, and inputSchema", () => {
        for (const tool of plugin.tools) {
          expect(tool.name).toBeTruthy();
          expect(tool.description).toBeTruthy();
          expect(tool.inputSchema).toBeDefined();
        }
      });
    });
  }

  it("investment-banking depends on financial-analysis", () => {
    expect(investmentBankingManifest.dependencies).toContain("financial-analysis");
  });

  it("private-equity depends on both financial-analysis and investment-banking", () => {
    expect(privateEquityManifest.dependencies).toContain("financial-analysis");
    expect(privateEquityManifest.dependencies).toContain("investment-banking");
  });
});
