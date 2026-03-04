import React, { useState, useCallback, useEffect } from "react";
import { PLUGINS, PLUGIN_COLORS } from "./data";
import { useStore } from "./store";
import { PluginCard } from "./components/PluginCard";
import { PluginDetail } from "./components/PluginDetail";
import { InstalledPanel } from "./components/InstalledPanel";

interface Toast {
  id: number;
  message: string;
  type: "success" | "info" | "error";
}

let toastId = 0;

export default function App() {
  const store = useStore();
  const [selectedPlugin, setSelectedPlugin] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [search, setSearch] = useState("");

  const addToast = useCallback((message: string, type: Toast["type"] = "success") => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  const handleInstall = useCallback((name: string) => {
    const result = store.installPlugin(name);
    if (result.installed.length > 0) {
      const depMsg = result.installed.length > 1
        ? ` (+ ${result.installed.slice(0, -1).join(", ")})`
        : "";
      addToast(`Installed: ${name}${depMsg}`);
    } else {
      addToast(`${name} is already installed`, "info");
    }
  }, [store, addToast]);

  const handleUninstall = useCallback((name: string) => {
    store.uninstallPlugin(name);
    if (selectedPlugin === name) setSelectedPlugin(null);
    addToast(`Uninstalled: ${name}`, "info");
  }, [store, selectedPlugin, addToast]);

  const filtered = PLUGINS.filter((p) =>
    search === "" ||
    p.name.includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase()) ||
    p.capabilities.some((c) => c.name.includes(search.toLowerCase()))
  );

  const selectedManifest = selectedPlugin ? PLUGINS.find((p) => p.name === selectedPlugin) : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f9fafb",
      fontFamily: "'Inter', system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Top bar */}
      <header style={{
        background: "#fff",
        borderBottom: "1px solid #e5e7eb",
        padding: "0 24px",
        height: 56,
        display: "flex",
        alignItems: "center",
        gap: 16,
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <span style={{ fontSize: 22 }}>🧩</span>
          <div>
            <span style={{ fontWeight: 700, fontSize: 15, color: "#111827" }}>Claude Plugin Marketplace</span>
            <span style={{
              marginLeft: 8,
              fontSize: 10,
              color: "#6b7280",
              background: "#f3f4f6",
              border: "1px solid #e5e7eb",
              padding: "1px 6px",
              borderRadius: 4,
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              anthropics/financial-services-plugins
            </span>
          </div>
        </div>

        <div style={{ flex: 1, maxWidth: 340 }}>
          <input
            type="text"
            placeholder="Search plugins..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "6px 12px",
              border: "1px solid #e5e7eb",
              borderRadius: 6,
              fontSize: 13,
              outline: "none",
              background: "#f9fafb",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginLeft: "auto", fontSize: 13, color: "#6b7280" }}>
          {Object.keys(store.installed).length} / {PLUGINS.length} installed
        </div>
      </header>

      {/* Main layout */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden", height: "calc(100vh - 56px)" }}>
        {/* Plugin grid */}
        <main style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 24px",
        }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: 48, color: "#9ca3af" }}>
              No plugins match "{search}"
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: 14,
            }}>
              {filtered.map((plugin) => (
                <PluginCard
                  key={plugin.name}
                  plugin={plugin}
                  installed={store.isInstalled(plugin.name)}
                  selected={selectedPlugin === plugin.name}
                  onSelect={() => setSelectedPlugin(plugin.name === selectedPlugin ? null : plugin.name)}
                  onInstall={() => handleInstall(plugin.name)}
                  onUninstall={() => handleUninstall(plugin.name)}
                  canUninstall={!store.hasDependents(plugin.name)}
                />
              ))}
            </div>
          )}
        </main>

        {/* Detail panel */}
        {selectedManifest && (
          <div style={{ width: 420, flexShrink: 0, overflowY: "auto", borderLeft: "1px solid #e5e7eb" }}>
            <PluginDetail
              plugin={selectedManifest}
              installed={store.isInstalled(selectedManifest.name)}
              onInstall={() => handleInstall(selectedManifest.name)}
              onUninstall={() => handleUninstall(selectedManifest.name)}
              canUninstall={!store.hasDependents(selectedManifest.name)}
              onClose={() => setSelectedPlugin(null)}
            />
          </div>
        )}

        {/* Installed panel */}
        <div style={{ width: 240, flexShrink: 0, borderLeft: "1px solid #e5e7eb", overflowY: "auto" }}>
          <InstalledPanel
            installed={store.installed}
            onSelect={(name) => setSelectedPlugin(name)}
            onUninstall={handleUninstall}
            selectedName={selectedPlugin}
          />
        </div>
      </div>

      {/* Toast notifications */}
      <div style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 100,
        pointerEvents: "none",
      }}>
        {toasts.map((toast) => (
          <div key={toast.id} style={{
            padding: "10px 20px",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 500,
            color: "#fff",
            background: toast.type === "success" ? "#16a34a" : toast.type === "error" ? "#dc2626" : "#4b5563",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            animation: "fadeIn 0.2s ease",
            whiteSpace: "nowrap",
          }}>
            {toast.message}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 3px; }
      `}</style>
    </div>
  );
}
