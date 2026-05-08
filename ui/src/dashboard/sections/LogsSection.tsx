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
      <div style={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ padding: "12px 16px", borderBottom: "1px solid #1a2230", display: "flex", alignItems: "center", gap: 12 }}>
          <input
            value={logFilter}
            onChange={(event) => onLogFilterChange(event.target.value)}
            placeholder="Filter by path, method, status, IP..."
            style={{ flex: 1, background: "#060d14", border: "1px solid #1e2630", borderRadius: 6, padding: "8px 12px", color: "#e2e8f0", fontFamily: "IBM Plex Mono", fontSize: 12, outline: "none" }}
          />
          <span style={{ fontSize: 11, color: "#2a3a4a", fontFamily: "IBM Plex Mono" }}>{filteredLogs.length} entries</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "90px 55px 180px 55px 60px 65px 75px", gap: 10, padding: "8px 16px", borderBottom: "1px solid #1a2230" }}>
          {LOG_HEADER_COLUMNS.map((header) => (
            <span key={header} style={{ fontSize: 10, color: "#2a3a4a", fontFamily: "IBM Plex Mono", letterSpacing: "0.06em" }}>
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
        <div style={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 8, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 16px", borderBottom: "1px solid #1a2230", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 12, fontFamily: "IBM Plex Mono", color: "#94a3b8" }}>Request Detail</span>
            <button onClick={onCloseLogDetails} style={{ background: "none", border: "none", color: "#4a5568", cursor: "pointer", fontSize: 18 }}>
              ×
            </button>
          </div>
          <div style={{ padding: 16, flex: 1, overflow: "auto" }}>
            {[
              { label: "Time", value: new Date(selectedLog.ts).toLocaleString() },
              { label: "Method", value: <span style={{ color: "#a78bfa" }}>{selectedLog.method}</span> },
              { label: "Path", value: selectedLog.path },
              { label: "Status", value: <span style={{ color: httpColor(selectedLog.status), fontWeight: 600 }}>{selectedLog.status}</span> },
              { label: "Protocol", value: <Badge color={protoColor(selectedLog.proto)}>{selectedLog.proto}</Badge> },
              { label: "Latency", value: `${selectedLog.latency}ms` },
              { label: "Client IP", value: selectedLog.ip },
              { label: "Body Size", value: `${selectedLog.size} bytes` },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #111820" }}>
                <span style={{ fontSize: 11, color: "#4a6378", fontFamily: "IBM Plex Mono" }}>{label}</span>
                <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "IBM Plex Mono" }}>{value}</span>
              </div>
            ))}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 11, color: "#4a6378", fontFamily: "IBM Plex Mono", marginBottom: 8 }}>PAYLOAD</div>
              <pre style={{ background: "#060d14", border: "1px solid #1a2230", borderRadius: 6, padding: 12, fontSize: 11, color: "#34d399", fontFamily: "IBM Plex Mono", margin: 0, overflowX: "auto", lineHeight: 1.6 }}>
                {selectedLog.payload}
              </pre>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
