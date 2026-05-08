interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  delta?: number;
  color?: string;
}

export function StatCard({ label, value, unit, delta, color = "#00e5a0" }: StatCardProps) {
  return (
    <div
      style={{
        background: "#0d1117",
        border: "1px solid #1e2630",
        borderRadius: 8,
        padding: "18px 20px",
        minWidth: 140,
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: "#5a6e82",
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
        {unit ? <span style={{ fontSize: 13, color: "#5a6e82", marginLeft: 4 }}>{unit}</span> : null}
      </div>
      {delta !== undefined ? (
        <div
          style={{
            fontSize: 11,
            color: delta >= 0 ? "#00e5a0" : "#f87171",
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
