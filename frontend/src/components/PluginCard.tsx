import React from "react";
import { PluginManifest, PLUGIN_ICONS, PLUGIN_COLORS } from "../data";

interface Props {
  plugin: PluginManifest;
  installed: boolean;
  selected: boolean;
  onSelect: () => void;
  onInstall: () => void;
  onUninstall: () => void;
  canUninstall: boolean;
}

export function PluginCard({ plugin, installed, selected, onSelect, onInstall, onUninstall, canUninstall }: Props) {
  const colors = PLUGIN_COLORS[plugin.name] ?? { bg: "#f9fafb", border: "#e5e7eb", badge: "#6b7280" };
  const icon = PLUGIN_ICONS[plugin.name] ?? "🔌";
  const isCore = !plugin.dependencies || plugin.dependencies.length === 0;

  return (
    <div
      onClick={onSelect}
      style={{
        background: selected ? colors.bg : "#fff",
        border: `1.5px solid ${selected ? colors.badge : colors.border}`,
        borderRadius: 12,
        padding: "16px 18px",
        cursor: "pointer",
        transition: "all 0.15s ease",
        boxShadow: selected ? `0 0 0 3px ${colors.badge}22` : "0 1px 3px rgba(0,0,0,0.06)",
        position: "relative",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 8 }}>
        <span style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>{icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
            <span style={{ fontWeight: 600, fontSize: 14, color: "#111827" }}>
              {plugin.name}
            </span>
            <span style={{
              fontSize: 11,
              fontFamily: "'JetBrains Mono', monospace",
              color: "#6b7280",
              background: "#f3f4f6",
              padding: "1px 6px",
              borderRadius: 4,
            }}>
              v{plugin.version}
            </span>
            {isCore && (
              <span style={{
                fontSize: 10,
                fontWeight: 600,
                color: colors.badge,
                background: colors.bg,
                border: `1px solid ${colors.border}`,
                padding: "1px 6px",
                borderRadius: 4,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}>
                Core
              </span>
            )}
          </div>
        </div>
        {installed && (
          <span style={{
            fontSize: 10,
            fontWeight: 600,
            color: "#16a34a",
            background: "#f0fdf4",
            border: "1px solid #bbf7d0",
            padding: "2px 8px",
            borderRadius: 20,
            flexShrink: 0,
          }}>
            ✓ Installed
          </span>
        )}
      </div>

      {/* Description */}
      <p style={{ fontSize: 13, color: "#4b5563", margin: "0 0 12px", lineHeight: 1.5 }}>
        {plugin.description}
      </p>

      {/* Capabilities */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
        {plugin.capabilities.map((cap) => (
          <span key={cap.name} style={{
            fontSize: 11,
            color: colors.badge,
            background: colors.bg,
            border: `1px solid ${colors.border}`,
            padding: "2px 8px",
            borderRadius: 20,
          }}>
            {cap.name}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {plugin.dependencies && plugin.dependencies.length > 0 && (
            <span style={{ fontSize: 11, color: "#9ca3af" }}>
              Requires: {plugin.dependencies.join(", ")}
            </span>
          )}
        </div>
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          {installed ? (
            <button
              onClick={(e) => { e.stopPropagation(); onUninstall(); }}
              disabled={!canUninstall}
              title={!canUninstall ? "Other installed plugins depend on this" : "Uninstall"}
              style={{
                fontSize: 12,
                fontWeight: 500,
                padding: "5px 12px",
                borderRadius: 6,
                border: "1px solid #fca5a5",
                background: canUninstall ? "#fff" : "#f9fafb",
                color: canUninstall ? "#dc2626" : "#9ca3af",
                cursor: canUninstall ? "pointer" : "not-allowed",
              }}
            >
              Uninstall
            </button>
          ) : (
            <button
              onClick={(e) => { e.stopPropagation(); onInstall(); }}
              style={{
                fontSize: 12,
                fontWeight: 600,
                padding: "5px 14px",
                borderRadius: 6,
                border: "none",
                background: colors.badge,
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Install
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
