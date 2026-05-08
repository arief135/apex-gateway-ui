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
        borderBottom: "1px solid #1a2230",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#0a1520",
        flexShrink: 0,
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 600, color: "#94a3b8" }}>{getTabLabel(tab)}</div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button
          onClick={onToggleLiveMode}
          style={{
            padding: "7px 14px",
            background: liveMode ? "#00e5a022" : "transparent",
            border: `1px solid ${liveMode ? "#00e5a044" : "#1e2630"}`,
            borderRadius: 6,
            color: liveMode ? "#00e5a0" : "#4a5568",
            cursor: "pointer",
            fontFamily: "IBM Plex Mono",
            fontSize: 11,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {liveMode ? <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#00e5a0", boxShadow: "0 0 6px #00e5a0", display: "inline-block", animation: "pulse 1s infinite" }} /> : null}
          {liveMode ? "LIVE" : "PAUSED"}
        </button>
        {tab === "routes" ? (
          <button
            onClick={onOpenRouteModal}
            style={{
              padding: "7px 16px",
              background: "#00e5a0",
              border: "none",
              borderRadius: 6,
              color: "#060d14",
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
