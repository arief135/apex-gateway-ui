import { httpColor, protoColor } from "../data/colors";
import { LOG_HEADER_COLUMNS } from "../data/mockData";
import type { LogEntry } from "../types";
import { Badge } from "../components/common/Badge";
import { LogRow } from "../components/logs/LogRow";

interface LogsSectionProps {
  logFilter: string;
  onLogFilterChange: (filter: string) => void;
  filteredLogs: LogEntry[];
  selectedLog: LogEntry | null;
  onToggleLogSelection: (log: LogEntry) => void;
  onCloseLogDetails: () => void;
}

export function LogsSection({
  logFilter,
  onLogFilterChange,
  filteredLogs,
  selectedLog,
  onToggleLogSelection,
  onCloseLogDetails,
}: LogsSectionProps) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: selectedLog ? "1fr 400px" : "1fr", gap: 16 }}>
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 12 }}>
          <input
            value={logFilter}
            onChange={(event) => onLogFilterChange(event.target.value)}
            placeholder="Filter by path, method, status, IP..."
            style={{ flex: 1, background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: 6, padding: "8px 12px", color: "#0f172a", fontFamily: "IBM Plex Mono", fontSize: 12, outline: "none" }}
          />
          <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "IBM Plex Mono" }}>{filteredLogs.length} entries</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "90px 55px 180px 55px 60px 65px 75px", gap: 10, padding: "8px 16px", borderBottom: "1px solid #e2e8f0" }}>
          {LOG_HEADER_COLUMNS.map((header) => (
            <span key={header} style={{ fontSize: 10, color: "#94a3b8", fontFamily: "IBM Plex Mono", letterSpacing: "0.06em" }}>
              {header}
            </span>
          ))}
        </div>
        <div style={{ maxHeight: "calc(100vh - 260px)", overflow: "auto" }}>
          {filteredLogs.map((log) => (
            <LogRow key={log.id} log={log} onClick={onToggleLogSelection} selected={selectedLog?.id === log.id} />
          ))}
        </div>
      </div>

      {selectedLog ? (
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 12, fontFamily: "IBM Plex Mono", color: "#475569" }}>Request Detail</span>
            <button onClick={onCloseLogDetails} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 18 }}>
              ×
            </button>
          </div>
          <div style={{ padding: 16, flex: 1, overflow: "auto" }}>
            {[
              { label: "Time", value: new Date(selectedLog.ts).toLocaleString() },
              { label: "Method", value: <span style={{ color: "#7c3aed" }}>{selectedLog.method}</span> },
              { label: "Path", value: selectedLog.path },
              { label: "Status", value: <span style={{ color: httpColor(selectedLog.status), fontWeight: 600 }}>{selectedLog.status}</span> },
              { label: "Protocol", value: <Badge color={protoColor(selectedLog.proto)}>{selectedLog.proto}</Badge> },
              { label: "Latency", value: `${selectedLog.latency}ms` },
              { label: "Client IP", value: selectedLog.ip },
              { label: "Body Size", value: `${selectedLog.size} bytes` },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f1f5f9" }}>
                <span style={{ fontSize: 11, color: "#64748b", fontFamily: "IBM Plex Mono" }}>{label}</span>
                <span style={{ fontSize: 11, color: "#475569", fontFamily: "IBM Plex Mono" }}>{value}</span>
              </div>
            ))}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 11, color: "#64748b", fontFamily: "IBM Plex Mono", marginBottom: 8 }}>PAYLOAD</div>
              <pre style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 6, padding: 12, fontSize: 11, color: "#059669", fontFamily: "IBM Plex Mono", margin: 0, overflowX: "auto", lineHeight: 1.6 }}>
                {selectedLog.payload}
              </pre>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
