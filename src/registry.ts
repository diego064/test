import * as fs from "fs";
import * as path from "path";
import { MarketplaceRegistry, MarketplaceSource, InstalledPlugin } from "./types";

const REGISTRY_DIR = path.join(process.env.HOME || "~", ".claude", "plugins");
const REGISTRY_FILE = path.join(REGISTRY_DIR, "registry.json");

function ensureRegistryDir(): void {
  if (!fs.existsSync(REGISTRY_DIR)) {
    fs.mkdirSync(REGISTRY_DIR, { recursive: true });
  }
}

export function loadRegistry(): MarketplaceRegistry {
  ensureRegistryDir();
  if (!fs.existsSync(REGISTRY_FILE)) {
    return { sources: [], installed: [] };
  }
  const raw = fs.readFileSync(REGISTRY_FILE, "utf-8");
  return JSON.parse(raw) as MarketplaceRegistry;
}

export function saveRegistry(registry: MarketplaceRegistry): void {
  ensureRegistryDir();
  fs.writeFileSync(REGISTRY_FILE, JSON.stringify(registry, null, 2), "utf-8");
}

export function addMarketplaceSource(source: MarketplaceSource): void {
  const registry = loadRegistry();
  const existing = registry.sources.findIndex((s) => s.name === source.name);
  if (existing >= 0) {
    registry.sources[existing] = source;
  } else {
    registry.sources.push(source);
  }
  saveRegistry(registry);
}

export function getMarketplaceSource(name: string): MarketplaceSource | undefined {
  const registry = loadRegistry();
  return registry.sources.find((s) => s.name === name);
}

export function addInstalledPlugin(plugin: InstalledPlugin): void {
  const registry = loadRegistry();
  const existing = registry.installed.findIndex((p) => p.name === plugin.name);
  if (existing >= 0) {
    registry.installed[existing] = plugin;
  } else {
    registry.installed.push(plugin);
  }
  saveRegistry(registry);
}

export function getInstalledPlugin(name: string): InstalledPlugin | undefined {
  const registry = loadRegistry();
  return registry.installed.find((p) => p.name === name);
}

export function listInstalledPlugins(): InstalledPlugin[] {
  return loadRegistry().installed;
}

export function listMarketplaceSources(): MarketplaceSource[] {
  return loadRegistry().sources;
}
