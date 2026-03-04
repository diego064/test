import { MarketplaceSource, PluginManifest } from "./types";
import { addMarketplaceSource, getMarketplaceSource } from "./registry";
import { KNOWN_MARKETPLACES } from "./financial-plugins/index";

export function parseMarketplaceRef(ref: string): { owner: string; repo: string } {
  const parts = ref.split("/");
  if (parts.length !== 2) {
    throw new Error(`Invalid marketplace reference "${ref}". Expected format: owner/repo`);
  }
  return { owner: parts[0], repo: parts[1] };
}

export function parsePluginRef(ref: string): { plugin: string; marketplace: string } {
  const parts = ref.split("@");
  if (parts.length !== 2) {
    throw new Error(`Invalid plugin reference "${ref}". Expected format: plugin-name@marketplace-name`);
  }
  return { plugin: parts[0], marketplace: parts[1] };
}

export function addMarketplace(ref: string): MarketplaceSource {
  const { owner, repo } = parseMarketplaceRef(ref);
  const name = repo;

  const known = KNOWN_MARKETPLACES[ref];
  const source: MarketplaceSource = {
    name,
    owner,
    repo,
    url: `https://github.com/${owner}/${repo}`,
    plugins: known?.plugins ?? [],
  };

  addMarketplaceSource(source);
  return source;
}

export function resolvePlugin(pluginName: string, marketplaceName: string): PluginManifest {
  const source = getMarketplaceSource(marketplaceName);
  if (!source) {
    throw new Error(
      `Marketplace "${marketplaceName}" not found. Add it first with: claude plugin marketplace add <owner>/${marketplaceName}`
    );
  }

  const marketplaceRef = `${source.owner}/${source.repo}`;
  const knownMarketplace = KNOWN_MARKETPLACES[marketplaceRef];
  if (!knownMarketplace) {
    throw new Error(`No plugin definitions found for marketplace "${marketplaceRef}"`);
  }

  const manifest = knownMarketplace.manifests[pluginName];
  if (!manifest) {
    throw new Error(
      `Plugin "${pluginName}" not found in marketplace "${marketplaceName}". Available: ${source.plugins.join(", ")}`
    );
  }

  return manifest;
}
