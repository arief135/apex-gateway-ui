import { statusColor, protoColor } from "../../data/colors";
import type { RouteItem } from "../../types";
import { Badge } from "../common/Badge";

interface RouteRowProps {
  route: RouteItem;
  onClick: (route: RouteItem) => void;
  selected: boolean;
}

export function RouteRow({ route, onClick, selected }: RouteRowProps) {
  return (
    <div
      onClick={() => onClick(route)}
      style={{
        display: "grid",
        gridTemplateColumns: "16px 1fr 120px 80px 90px 80px 70px 70px",
        gap: 16,
        alignItems: "center",
        padding: "12px 16px",
        background: selected ? "#eff6ff" : "transparent",
        borderBottom: "1px solid #e2e8f0",
        cursor: "pointer",
        transition: "background 0.15s",
        borderLeft: selected ? "2px solid #10b981" : "2px solid transparent",
      }}
      onMouseEnter={(event) => {
        if (!selected) event.currentTarget.style.background = "#f8fafc";
      }}
      onMouseLeave={(event) => {
        if (!selected) event.currentTarget.style.background = "transparent";
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: statusColor(route.status),
          display: "inline-block",
          boxShadow: `0 0 6px ${statusColor(route.status)}`,
        }}
      />
      <div>
        <div style={{ color: "#0f172a", fontWeight: 500, fontSize: 13 }}>{route.name}</div>
        <div style={{ color: "#64748b", fontSize: 11, fontFamily: "IBM Plex Mono", marginTop: 2 }}>{route.path}</div>
      </div>
      <Badge color={protoColor(route.protocol)}>{route.protocol}</Badge>
      <span style={{ color: "#475569", fontSize: 12, fontFamily: "IBM Plex Mono" }}>{route.method}</span>
      <span
        style={{
          color: "#64748b",
          fontSize: 11,
          fontFamily: "IBM Plex Mono",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {route.destination.replace(/https?:\/\/|wss?:\/\/|grpc:\/\//, "")}
      </span>
      <span style={{ color: "#0f172a", fontSize: 12, fontFamily: "IBM Plex Mono" }}>
        {route.rps} <span style={{ color: "#94a3b8" }}>rps</span>
      </span>
      <span style={{ color: route.latency > 200 ? "#d97706" : "#0f172a", fontSize: 12, fontFamily: "IBM Plex Mono" }}>
        {route.latency}
        <span style={{ color: "#94a3b8" }}>ms</span>
      </span>
      <span style={{ color: route.errors > 1 ? "#dc2626" : "#059669", fontSize: 12, fontFamily: "IBM Plex Mono" }}>{route.errors}%</span>
    </div>
  );
}
