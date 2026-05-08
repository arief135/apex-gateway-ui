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
      <div style={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "16px 1fr 120px 80px 90px 80px 70px 70px", gap: 16, padding: "10px 16px", borderBottom: "1px solid #1a2230" }}>
          {ROUTE_HEADER_COLUMNS.map((header, index) => (
            <span key={`${header}-${index}`} style={{ fontSize: 10, color: "#2a3a4a", fontFamily: "IBM Plex Mono", letterSpacing: "0.08em" }}>
              {header}
            </span>
          ))}
        </div>
        {routes.map((route) => (
          <RouteRow key={route.id} route={route} onClick={onToggleRouteSelection} selected={selectedRoute?.id === route.id} />
        ))}
      </div>

      {selectedRoute ? (
        <div style={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 8, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>{selectedRoute.name}</div>
              <div style={{ fontSize: 11, color: "#4a5568", fontFamily: "IBM Plex Mono", marginTop: 4 }}>{selectedRoute.id}</div>
            </div>
            <button onClick={onCloseRouteDetails} style={{ background: "none", border: "none", color: "#4a5568", cursor: "pointer", fontSize: 18 }}>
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
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #111820" }}>
              <span style={{ fontSize: 11, color: "#4a6378", fontFamily: "IBM Plex Mono" }}>{label}</span>
              <span style={{ fontSize: 12, color: "#94a3b8", fontFamily: "IBM Plex Mono" }}>{value}</span>
            </div>
          ))}
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <button style={{ flex: 1, padding: "9px 0", background: "#f5a62322", border: "1px solid #f5a62344", borderRadius: 6, color: "#f5a623", cursor: "pointer", fontSize: 12, fontFamily: "IBM Plex Mono" }}>
              Edit
            </button>
            <button style={{ flex: 1, padding: "9px 0", background: "#f8717122", border: "1px solid #f8717144", borderRadius: 6, color: "#f87171", cursor: "pointer", fontSize: 12, fontFamily: "IBM Plex Mono" }}>
              Disable
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
