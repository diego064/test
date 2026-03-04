import { useState, useCallback } from "react";
import { PLUGINS, PluginManifest } from "./data";

export interface InstallRecord {
  name: string;
  version: string;
  installedAt: string;
}

export interface Store {
  installed: Record<string, InstallRecord>;
  installPlugin: (name: string) => { installed: string[]; skipped: string[] };
  uninstallPlugin: (name: string) => void;
  isInstalled: (name: string) => boolean;
  hasDependents: (name: string) => boolean;
}

function resolveDeps(name: string, installed: Record<string, InstallRecord>): string[] {
  const manifest = PLUGINS.find((p) => p.name === name);
  if (!manifest) return [];
  const toInstall: string[] = [];
  for (const dep of manifest.dependencies ?? []) {
    if (!installed[dep]) {
      toInstall.push(...resolveDeps(dep, installed), dep);
    }
  }
  return toInstall;
}

export function useStore(): Store {
  const [installed, setInstalled] = useState<Record<string, InstallRecord>>({});

  const installPlugin = useCallback(
    (name: string) => {
      const deps = resolveDeps(name, installed);
      const toInstall = [...deps, name];
      const installedNames: string[] = [];
      const skippedNames: string[] = [];

      setInstalled((prev) => {
        const next = { ...prev };
        for (const n of toInstall) {
          if (next[n]) {
            skippedNames.push(n);
          } else {
            next[n] = { name: n, version: "1.0.0", installedAt: new Date().toISOString() };
            installedNames.push(n);
          }
        }
        return next;
      });

      return { installed: installedNames, skipped: skippedNames };
    },
    [installed]
  );

  const uninstallPlugin = useCallback((name: string) => {
    setInstalled((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const isInstalled = useCallback((name: string) => !!installed[name], [installed]);

  const hasDependents = useCallback(
    (name: string) => {
      return PLUGINS.some((p) => installed[p.name] && p.dependencies?.includes(name));
    },
    [installed]
  );

  return { installed, installPlugin, uninstallPlugin, isInstalled, hasDependents };
}

export function getPlugin(name: string): PluginManifest | undefined {
  return PLUGINS.find((p) => p.name === name);
}
