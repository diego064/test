import React from "react";
import { InstallRecord } from "../store";
import { PLUGIN_ICONS, PLUGIN_COLORS, PLUGINS } from "../data";

interface Props {
  installed: Record<string, InstallRecord>;
  onSelect: (name: string) => void;
  onUninstall: (name: string) => void;
  selectedName: string | null;
}

function hasDependents(name: string, installed: Record<string, InstallRecord>): boolean {
  return PLUGINS.some((p) => installed[p.name] && p.dependencies?.includes(name));
}

export function InstalledPanel({ installed, onSelect, onUninstall, selectedName }: Props) {
  const records = Object.values(installed);

  return (
    <div style={{
      background: "#fff",
      borderLeft: "1px solid #e5e7eb",
      display: "flex",
      flexDirection: "column",
      height: "100%",
    }}>
      <div style={{
        padding: "16px 20px 12px",
        borderBottom: "1px solid #f3f4f6",
        background: "#fafafa",
        position: "sticky",
        top: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#111827" }}>
            Installed
          </h3>
          <span style={{
            fontSize: 12,
            fontWeight: 600,
            color: records.length > 0 ? "#16a34a" : "#9ca3af",
            background: records.length > 0 ? "#f0fdf4" : "#f9fafb",
            border: `1px solid ${records.length > 0 ? "#bbf7d0" : "#e5e7eb"}`,
            padding: "1px 8px",
            borderRadius: 20,
          }}>
            {records.length}
          </span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
        {records.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "32px 16px",
            color: "#9ca3af",
          }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>📦</div>
            <div style={{ fontSize: 13 }}>No plugins installed yet.</div>
            <div style={{ fontSize: 12, marginTop: 4 }}>Click Install on any plugin to get started.</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {records.map((rec) => {
              const icon = PLUGIN_ICONS[rec.name] ?? "🔌";
              const colors = PLUGIN_COLORS[rec.name] ?? { bg: "#f9fafb", border: "#e5e7eb", badge: "#6b7280" };
              const isSelected = selectedName === rec.name;
              const canRemove = !hasDependents(rec.name, installed);

              return (
                <div
                  key={rec.name}
                  onClick={() => onSelect(rec.name)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 10px",
                    borderRadius: 8,
                    cursor: "pointer",
                    background: isSelected ? colors.bg : "#fff",
                    border: `1px solid ${isSelected ? colors.badge : "#f3f4f6"}`,
                    transition: "all 0.1s ease",
                  }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {rec.name}
                    </div>
                    <div style={{ fontSize: 10, color: "#9ca3af", fontFamily: "'JetBrains Mono', monospace" }}>
                      v{rec.version}
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); onUninstall(rec.name); }}
                    disabled={!canRemove}
                    title={canRemove ? "Remove" : "Required by another plugin"}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: 14,
                      cursor: canRemove ? "pointer" : "not-allowed",
                      color: canRemove ? "#9ca3af" : "#d1d5db",
                      padding: 2,
                      flexShrink: 0,
                      lineHeight: 1,
                    }}
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* CLI summary */}
      {records.length > 0 && (
        <div style={{
          borderTop: "1px solid #f3f4f6",
          padding: "12px 16px",
        }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
            Equivalent CLI
          </div>
          <div style={{
            background: "#111827",
            borderRadius: 6,
            padding: "8px 10px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            color: "#6ee7b7",
            lineHeight: 1.7,
            overflowX: "auto",
          }}>
            <div style={{ color: "#4b5563" }}>claude plugin marketplace add anthropics/financial-services-plugins</div>
            {records.map((rec) => (
              <div key={rec.name}>claude plugin install {rec.name}@financial-services-plugins</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
