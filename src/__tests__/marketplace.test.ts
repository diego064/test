import { parseMarketplaceRef, parsePluginRef } from "../marketplace";
import { KNOWN_MARKETPLACES } from "../financial-plugins/index";

describe("parseMarketplaceRef", () => {
  it("parses a valid owner/repo reference", () => {
    expect(parseMarketplaceRef("anthropics/financial-services-plugins")).toEqual({
      owner: "anthropics",
      repo: "financial-services-plugins",
    });
  });

  it("throws on invalid format", () => {
    expect(() => parseMarketplaceRef("invalid")).toThrow();
  });
});

describe("parsePluginRef", () => {
  it("parses a valid plugin@marketplace reference", () => {
    expect(parsePluginRef("financial-analysis@financial-services-plugins")).toEqual({
      plugin: "financial-analysis",
      marketplace: "financial-services-plugins",
    });
  });

  it("throws on invalid format", () => {
    expect(() => parsePluginRef("invalid")).toThrow();
  });
});

describe("KNOWN_MARKETPLACES", () => {
  const marketplaceRef = "anthropics/financial-services-plugins";

  it("contains the financial-services-plugins marketplace", () => {
    expect(KNOWN_MARKETPLACES[marketplaceRef]).toBeDefined();
  });

  it("lists all expected plugins", () => {
    const expected = [
      "financial-analysis",
      "investment-banking",
      "equity-research",
      "private-equity",
      "wealth-management",
    ];
    expect(KNOWN_MARKETPLACES[marketplaceRef].plugins).toEqual(expected);
  });

  it("has manifests for all listed plugins", () => {
    const { plugins, manifests } = KNOWN_MARKETPLACES[marketplaceRef];
    for (const name of plugins) {
      expect(manifests[name]).toBeDefined();
      expect(manifests[name].name).toBe(name);
    }
  });
});
