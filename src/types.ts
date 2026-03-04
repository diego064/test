export interface PluginManifest {
  name: string;
  version: string;
  description: string;
  marketplace: string;
  dependencies?: string[];
  capabilities: PluginCapability[];
  tools: ToolDefinition[];
}

export interface PluginCapability {
  name: string;
  description: string;
}

export interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export interface MarketplaceSource {
  name: string;
  owner: string;
  repo: string;
  url: string;
  plugins: string[];
}

export interface InstalledPlugin {
  name: string;
  version: string;
  marketplace: string;
  installedAt: string;
  manifest: PluginManifest;
}

export interface MarketplaceRegistry {
  sources: MarketplaceSource[];
  installed: InstalledPlugin[];
}
