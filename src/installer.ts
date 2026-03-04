import { InstalledPlugin, PluginManifest } from "./types";
import { addInstalledPlugin, getInstalledPlugin } from "./registry";
import { resolvePlugin, parsePluginRef } from "./marketplace";

function resolveDependencies(manifest: PluginManifest, visited: Set<string> = new Set()): PluginManifest[] {
  if (visited.has(manifest.name)) return [];
  visited.add(manifest.name);

  const deps: PluginManifest[] = [];
  for (const dep of manifest.dependencies ?? []) {
    const existing = getInstalledPlugin(dep);
    if (existing) continue;
    const depManifest = resolvePlugin(dep, manifest.marketplace);
    deps.push(...resolveDependencies(depManifest, visited), depManifest);
  }
  return deps;
}

export interface InstallResult {
  installed: string[];
  skipped: string[];
  errors: string[];
}

export function installPlugin(ref: string): InstallResult {
  const { plugin: pluginName, marketplace } = parsePluginRef(ref);
  const result: InstallResult = { installed: [], skipped: [], errors: [] };

  let manifest: PluginManifest;
  try {
    manifest = resolvePlugin(pluginName, marketplace);
  } catch (err) {
    result.errors.push(String(err));
    return result;
  }

  const deps = resolveDependencies(manifest);
  const toInstall = [...deps, manifest];

  for (const m of toInstall) {
    const existing = getInstalledPlugin(m.name);
    if (existing) {
      result.skipped.push(m.name);
      continue;
    }

    const record: InstalledPlugin = {
      name: m.name,
      version: m.version,
      marketplace: m.marketplace,
      installedAt: new Date().toISOString(),
      manifest: m,
    };
    addInstalledPlugin(record);
    result.installed.push(m.name);
  }

  return result;
}
