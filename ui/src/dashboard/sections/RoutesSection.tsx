import { protoColor, statusColor } from "../data/colors";
import { ROUTE_HEADER_COLUMNS } from "../data/mockData";
import type { RouteItem } from "../types";
import { Badge } from "../components/common/Badge";
import { RouteRow } from "../components/routes/RouteRow";

interface RoutesSectionProps {
  routes: RouteItem[];
  selectedRoute: RouteItem | null;
  onToggleRouteSelection: (route: RouteItem) => void;
  onCloseRouteDetails: () => void;
}

export function RoutesSection({ routes, selectedRoute, onToggleRouteSelection, onCloseRouteDetails }: RoutesSectionProps) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: selectedRoute ? "1fr 380px" : "1fr", gap: 16 }}>
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "16px 1fr 120px 80px 90px 80px 70px 70px", gap: 16, padding: "10px 16px", borderBottom: "1px solid #e2e8f0" }}>
          {ROUTE_HEADER_COLUMNS.map((header, index) => (
            <span key={`${header}-${index}`} style={{ fontSize: 10, color: "#94a3b8", fontFamily: "IBM Plex Mono", letterSpacing: "0.08em" }}>
              {header}
            </span>
          ))}
        </div>
        {routes.map((route) => (
          <RouteRow key={route.id} route={route} onClick={onToggleRouteSelection} selected={selectedRoute?.id === route.id} />
        ))}
      </div>

      {selectedRoute ? (
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{selectedRoute.name}</div>
              <div style={{ fontSize: 11, color: "#64748b", fontFamily: "IBM Plex Mono", marginTop: 4 }}>{selectedRoute.id}</div>
            </div>
            <button onClick={onCloseRouteDetails} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 18 }}>
              ×
            </button>
          </div>
          {[
            { label: "Status", value: <Badge color={statusColor(selectedRoute.status)}>{selectedRoute.status.toUpperCase()}</Badge> },
            { label: "Protocol", value: <Badge color={protoColor(selectedRoute.protocol)}>{selectedRoute.protocol}</Badge> },
            { label: "Path", value: selectedRoute.path },
            { label: "Method", value: selectedRoute.method },
            { label: "Destination", value: selectedRoute.destination },
            { label: "Throughput", value: `${selectedRoute.rps} req/s` },
            { label: "Avg Latency", value: `${selectedRoute.latency}ms` },
            { label: "Error Rate", value: `${selectedRoute.errors}%` },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
              <span style={{ fontSize: 11, color: "#64748b", fontFamily: "IBM Plex Mono" }}>{label}</span>
              <span style={{ fontSize: 12, color: "#475569", fontFamily: "IBM Plex Mono" }}>{value}</span>
            </div>
          ))}
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <button style={{ flex: 1, padding: "9px 0", background: "#d9770622", border: "1px solid #d9770644", borderRadius: 6, color: "#d97706", cursor: "pointer", fontSize: 12, fontFamily: "IBM Plex Mono" }}>
              Edit
            </button>
            <button style={{ flex: 1, padding: "9px 0", background: "#dc262622", border: "1px solid #dc262644", borderRadius: 6, color: "#dc2626", cursor: "pointer", fontSize: 12, fontFamily: "IBM Plex Mono" }}>
              Disable
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
