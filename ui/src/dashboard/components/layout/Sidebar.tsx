import { NAV_ITEMS } from "../../data/mockData";
import type { TabId } from "../../types";
import { Badge } from "../common/Badge";

interface SidebarProps {
  tab: TabId;
  activeRoutes: number;
  onTabChange: (tab: TabId) => void;
}

export function Sidebar({ tab, activeRoutes, onTabChange }: SidebarProps) {
  return (
    <div style={{ width: 220, background: "#ffffff", borderRight: "1px solid #e2e8f0", display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ padding: "24px 20px 16px" }}>
        <div style={{ fontSize: 11, color: "#059669", fontFamily: "IBM Plex Mono", letterSpacing: "0.15em", marginBottom: 4 }}>APEX</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", letterSpacing: "-0.02em" }}>API Gateway</div>
        <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 8px #10b981" }} />
          <span style={{ fontSize: 11, color: "#64748b", fontFamily: "IBM Plex Mono" }}>LIVE · {activeRoutes} routes</span>
        </div>
      </div>
      <nav style={{ padding: "8px 12px", flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              background: tab === item.id ? "#ecfdf5" : "transparent",
              color: tab === item.id ? "#059669" : "#64748b",
              fontFamily: "IBM Plex Sans",
              fontSize: 13,
              fontWeight: tab === item.id ? 600 : 400,
              marginBottom: 2,
              textAlign: "left",
              transition: "all 0.15s",
            }}
          >
            <span style={{ fontSize: 15 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div style={{ padding: 16, borderTop: "1px solid #e2e8f0" }}>
        <div style={{ fontSize: 10, color: "#94a3b8", fontFamily: "IBM Plex Mono", marginBottom: 4 }}>ENVIRONMENT</div>
        <Badge color="#d97706">production</Badge>
      </div>
    </div>
  );
}
