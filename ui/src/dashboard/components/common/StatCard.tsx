interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  delta?: number;
  color?: string;
}

export function StatCard({ label, value, unit, delta, color = "#059669" }: StatCardProps) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: 8,
        padding: "18px 20px",
        minWidth: 140,
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: "#64748b",
          fontFamily: "IBM Plex Mono",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 28, fontWeight: 600, color, fontFamily: "IBM Plex Mono", lineHeight: 1 }}>
        {value}
        {unit ? <span style={{ fontSize: 13, color: "#64748b", marginLeft: 4 }}>{unit}</span> : null}
      </div>
      {delta !== undefined ? (
        <div
          style={{
            fontSize: 11,
            color: delta >= 0 ? "#059669" : "#dc2626",
            marginTop: 6,
            fontFamily: "IBM Plex Mono",
          }}
        >
          {delta >= 0 ? "▲" : "▼"} {Math.abs(delta)}% vs last min
        </div>
      ) : null}
    </div>
  );
}
