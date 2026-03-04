import React, { useState } from "react";
import { PluginManifest, PLUGIN_ICONS, PLUGIN_COLORS } from "../data";

interface Props {
  plugin: PluginManifest;
  installed: boolean;
  onInstall: () => void;
  onUninstall: () => void;
  canUninstall: boolean;
  onClose: () => void;
}

export function PluginDetail({ plugin, installed, onInstall, onUninstall, canUninstall, onClose }: Props) {
  const [expandedTool, setExpandedTool] = useState<string | null>(null);
  const colors = PLUGIN_COLORS[plugin.name] ?? { bg: "#f9fafb", border: "#e5e7eb", badge: "#6b7280" };
  const icon = PLUGIN_ICONS[plugin.name] ?? "🔌";

  return (
    <div style={{
      background: "#fff",
      borderLeft: "1px solid #e5e7eb",
      height: "100%",
      overflowY: "auto",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        padding: "20px 24px 16px",
        borderBottom: "1px solid #f3f4f6",
        background: colors.bg,
        position: "sticky",
        top: 0,
        zIndex: 1,
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 36 }}>{icon}</span>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#111827" }}>{plugin.name}</h2>
                <span style={{
                  fontSize: 11,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "#6b7280",
                  background: "#fff",
                  border: "1px solid #e5e7eb",
                  padding: "1px 6px",
                  borderRadius: 4,
                }}>
                  v{plugin.version}
                </span>
              </div>
              <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>
                {plugin.marketplace}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: 18,
              cursor: "pointer",
              color: "#9ca3af",
              padding: 4,
              lineHeight: 1,
              flexShrink: 0,
            }}
            title="Close"
          >
            ×
          </button>
        </div>

        <p style={{ margin: "12px 0 0", fontSize: 13, color: "#374151", lineHeight: 1.6 }}>
          {plugin.description}
        </p>

        {/* Install / Uninstall */}
        <div style={{ marginTop: 14, display: "flex", gap: 8, alignItems: "center" }}>
          {installed ? (
            <>
              <span style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#16a34a",
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                padding: "4px 12px",
                borderRadius: 20,
              }}>
                ✓ Installed
              </span>
              <button
                onClick={onUninstall}
                disabled={!canUninstall}
                title={!canUninstall ? "Other installed plugins depend on this" : undefined}
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  padding: "5px 14px",
                  borderRadius: 6,
                  border: "1px solid #fca5a5",
                  background: "#fff",
                  color: canUninstall ? "#dc2626" : "#9ca3af",
                  cursor: canUninstall ? "pointer" : "not-allowed",
                }}
              >
                Uninstall
              </button>
            </>
          ) : (
            <button
              onClick={onInstall}
              style={{
                fontSize: 13,
                fontWeight: 600,
                padding: "7px 20px",
                borderRadius: 6,
                border: "none",
                background: colors.badge,
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Install Plugin
            </button>
          )}
        </div>
      </div>

      <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Dependencies */}
        {plugin.dependencies && plugin.dependencies.length > 0 && (
          <section>
            <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "#374151", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Dependencies
            </h3>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {plugin.dependencies.map((dep) => (
                <span key={dep} style={{
                  fontSize: 12,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "#4b5563",
                  background: "#f3f4f6",
                  border: "1px solid #e5e7eb",
                  padding: "3px 10px",
                  borderRadius: 6,
                }}>
                  {dep}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Capabilities */}
        <section>
          <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "#374151", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Capabilities
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {plugin.capabilities.map((cap) => (
              <div key={cap.name} style={{
                padding: "10px 14px",
                background: colors.bg,
                border: `1px solid ${colors.border}`,
                borderRadius: 8,
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: colors.badge, marginBottom: 3 }}>
                  {cap.name}
                </div>
                <div style={{ fontSize: 12, color: "#4b5563" }}>{cap.description}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Tools */}
        <section>
          <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "#374151", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Tools ({plugin.tools.length})
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {plugin.tools.map((tool) => {
              const isOpen = expandedTool === tool.name;
              const params = Object.entries(tool.inputSchema.properties ?? {});
              const required = tool.inputSchema.required ?? [];

              return (
                <div key={tool.name} style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                  overflow: "hidden",
                }}>
                  <button
                    onClick={() => setExpandedTool(isOpen ? null : tool.name)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 14px",
                      background: isOpen ? "#f9fafb" : "#fff",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      gap: 8,
                    }}
                  >
                    <div>
                      <div style={{
                        fontSize: 12,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 500,
                        color: "#1d4ed8",
                      }}>
                        {tool.name}
                      </div>
                      <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>
                        {tool.description}
                      </div>
                    </div>
                    <span style={{ color: "#9ca3af", flexShrink: 0, fontSize: 12 }}>
                      {isOpen ? "▲" : "▼"}
                    </span>
                  </button>

                  {isOpen && (
                    <div style={{ borderTop: "1px solid #f3f4f6", padding: "12px 14px", background: "#fafafa" }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Parameters
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {params.map(([name, def]) => (
                          <div key={name} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                            <span style={{
                              fontSize: 11,
                              fontFamily: "'JetBrains Mono', monospace",
                              fontWeight: 500,
                              color: required.includes(name) ? "#dc2626" : "#059669",
                              minWidth: 140,
                              flexShrink: 0,
                              paddingTop: 1,
                            }}>
                              {name}
                              <span style={{ fontSize: 10, color: "#9ca3af", fontWeight: 400 }}>
                                {" "}:{def.type}
                              </span>
                            </span>
                            <span style={{ fontSize: 11, color: "#4b5563", lineHeight: 1.5 }}>
                              {def.description ?? (def.enum ? `One of: ${def.enum.join(", ")}` : "")}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginTop: 8, fontSize: 10, color: "#9ca3af" }}>
                        <span style={{ color: "#dc2626" }}>red</span> = required &nbsp;·&nbsp;
                        <span style={{ color: "#059669" }}>green</span> = optional
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CLI snippet */}
        <section>
          <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "#374151", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            CLI Install
          </h3>
          <div style={{
            background: "#111827",
            borderRadius: 8,
            padding: "12px 16px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            color: "#d1fae5",
            lineHeight: 1.8,
          }}>
            {plugin.dependencies?.map((dep) => (
              <div key={dep} style={{ color: "#9ca3af" }}>
                claude plugin install {dep}@{plugin.marketplace}
              </div>
            ))}
            <div style={{ color: "#d1fae5" }}>
              claude plugin install {plugin.name}@{plugin.marketplace}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
