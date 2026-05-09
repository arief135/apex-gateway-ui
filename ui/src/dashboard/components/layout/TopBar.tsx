import { getTabLabel } from "../../data/mockData";
import type { TabId } from "../../types";

interface TopBarProps {
  tab: TabId;
  liveMode: boolean;
  onToggleLiveMode: () => void;
  onOpenRouteModal: () => void;
}

export function TopBar({ tab, liveMode, onToggleLiveMode, onOpenRouteModal }: TopBarProps) {
  return (
    <div
      style={{
        padding: "16px 24px",
        borderBottom: "1px solid #e2e8f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#ffffff",
        flexShrink: 0,
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{getTabLabel(tab)}</div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button
          onClick={onToggleLiveMode}
          style={{
            padding: "7px 14px",
            background: liveMode ? "#ecfdf5" : "transparent",
            border: `1px solid ${liveMode ? "#a7f3d0" : "#cbd5e1"}`,
            borderRadius: 6,
            color: liveMode ? "#059669" : "#64748b",
            cursor: "pointer",
            fontFamily: "IBM Plex Mono",
            fontSize: 11,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {liveMode ? <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 6px #10b981", display: "inline-block", animation: "pulse 1s infinite" }} /> : null}
          {liveMode ? "LIVE" : "PAUSED"}
        </button>
        {tab === "routes" ? (
          <button
            onClick={onOpenRouteModal}
            style={{
              padding: "7px 16px",
              background: "#10b981",
              border: "none",
              borderRadius: 6,
              color: "#ffffff",
              cursor: "pointer",
              fontFamily: "IBM Plex Mono",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            + New Route
          </button>
        ) : null}
      </div>
    </div>
  );
}
