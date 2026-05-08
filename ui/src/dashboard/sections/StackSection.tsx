import { STACK_LAYERS, TECH_COMPARISON } from "../data/mockData";

function scoreColor(score: "win" | "close" | "loss"): string {
  return { win: "#34d399", close: "#f5a623", loss: "#f87171" }[score];
}

export function StackSection() {
  return (
    <div style={{ maxWidth: 860 }}>
      <div style={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 8, marginBottom: 20, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid #1a2230", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#f5a623", boxShadow: "0 0 8px #f5a623" }} />
          <span style={{ fontSize: 12, color: "#f5a623", fontFamily: "IBM Plex Mono", letterSpacing: "0.06em" }}>GATEWAY CORE · GO → JAVA MIGRATION ASSESSMENT</span>
        </div>

        <div style={{ padding: "14px 20px", background: "#0a1a10", borderBottom: "1px solid #1a2230", display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{ fontSize: 18, marginTop: 1 }}>⚖️</span>
          <div>
            <div style={{ fontSize: 13, color: "#00e5a0", fontWeight: 600, marginBottom: 4 }}>Verdict: Java is a viable enterprise choice - with trade-offs</div>
            <div style={{ fontSize: 12, color: "#5a7a6a", lineHeight: 1.7 }}>
              Java (Spring Boot 3 + Project Loom virtual threads) closes most of the concurrency gap with Go. For an enterprise context where the team already runs Java microservices, the ecosystem benefits often outweigh the raw performance delta. For a greenfield, latency-critical gateway, Go still wins on efficiency.
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "180px 1fr 1fr", borderBottom: "1px solid #111820" }}>
          <div style={{ padding: "10px 16px", background: "#080f18", borderRight: "1px solid #111820" }} />
          <div style={{ padding: "10px 16px", background: "#080f18", borderRight: "1px solid #111820", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399" }} />
            <span style={{ fontSize: 12, color: "#34d399", fontFamily: "IBM Plex Mono", fontWeight: 600 }}>Go (previous)</span>
          </div>
          <div style={{ padding: "10px 16px", background: "#080f18", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#f5a623" }} />
            <span style={{ fontSize: 12, color: "#f5a623", fontFamily: "IBM Plex Mono", fontWeight: 600 }}>Java (proposed)</span>
          </div>
        </div>

        {TECH_COMPARISON.map(({ dim, go, java }) => (
          <div key={dim} style={{ display: "grid", gridTemplateColumns: "180px 1fr 1fr", borderBottom: "1px solid #111820" }}>
            <div style={{ padding: "14px 16px", borderRight: "1px solid #111820", display: "flex", alignItems: "flex-start" }}>
              <span style={{ fontSize: 11, color: "#4a6378", fontFamily: "IBM Plex Mono" }}>{dim}</span>
            </div>
            <div style={{ padding: "12px 16px", borderRight: "1px solid #111820", background: go.score === "win" ? "#0a1a0f" : "transparent" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: scoreColor(go.score), marginBottom: 6 }} />
              <span style={{ fontSize: 12, color: "#5a7a6a", lineHeight: 1.6 }}>{go.text}</span>
            </div>
            <div style={{ padding: "12px 16px", background: java.score === "win" ? "#1a1508" : "transparent" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: scoreColor(java.score), marginBottom: 6 }} />
              <span style={{ fontSize: 12, color: "#7a6a4a", lineHeight: 1.6 }}>{java.text}</span>
            </div>
          </div>
        ))}

        <div style={{ padding: "10px 16px", display: "flex", gap: 20, background: "#080f18" }}>
          {[
            ["#34d399", "Advantage"],
            ["#f5a623", "Comparable"],
            ["#f87171", "Disadvantage"],
          ].map(([color, label]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
              <span style={{ fontSize: 10, color: "#3a4a5a", fontFamily: "IBM Plex Mono" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {STACK_LAYERS.map(({ layer, color, items }) => (
        <div key={layer} style={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 8, marginBottom: 16, overflow: "hidden" }}>
          <div style={{ padding: "14px 20px", borderBottom: "1px solid #1a2230", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}` }} />
            <span style={{ fontSize: 12, color, fontFamily: "IBM Plex Mono", letterSpacing: "0.06em" }}>{layer.toUpperCase()}</span>
          </div>
          <div>
            {items.map((item, index) => (
              <div key={item.name} style={{ display: "grid", gridTemplateColumns: "200px 120px 1fr", gap: 16, padding: "14px 20px", borderBottom: index < items.length - 1 ? "1px solid #0d1520" : "none", alignItems: "start" }}>
                <span style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>{item.name}</span>
                <span style={{ color: `${color}bb`, fontSize: 11, fontFamily: "IBM Plex Mono" }}>{item.role}</span>
                <span style={{ color: "#5a6e82", fontSize: 12, lineHeight: 1.6 }}>{item.reason}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
