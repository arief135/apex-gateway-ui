import { STACK_LAYERS, TECH_COMPARISON } from "../data/mockData";

function scoreColor(score: "win" | "close" | "loss"): string {
  return { win: "#10b981", close: "#d97706", loss: "#dc2626" }[score];
}

export function StackSection() {
  return (
    <div style={{ maxWidth: 860 }}>
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 20, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#d97706", boxShadow: "0 0 8px #d97706" }} />
          <span style={{ fontSize: 12, color: "#d97706", fontFamily: "IBM Plex Mono", letterSpacing: "0.06em" }}>GATEWAY CORE · GO → JAVA MIGRATION ASSESSMENT</span>
        </div>

        <div style={{ padding: "14px 20px", background: "#ecfdf5", borderBottom: "1px solid #e2e8f0", display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{ fontSize: 18, marginTop: 1 }}>⚖️</span>
          <div>
            <div style={{ fontSize: 13, color: "#059669", fontWeight: 600, marginBottom: 4 }}>Verdict: Java is a viable enterprise choice - with trade-offs</div>
            <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.7 }}>
              Java (Spring Boot 3 + Project Loom virtual threads) closes most of the concurrency gap with Go. For an enterprise context where the team already runs Java microservices, the ecosystem benefits often outweigh the raw performance delta. For a greenfield, latency-critical gateway, Go still wins on efficiency.
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "180px 1fr 1fr", borderBottom: "1px solid #f1f5f9" }}>
          <div style={{ padding: "10px 16px", background: "#f8fafc", borderRight: "1px solid #f1f5f9" }} />
          <div style={{ padding: "10px 16px", background: "#f8fafc", borderRight: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981" }} />
            <span style={{ fontSize: 12, color: "#10b981", fontFamily: "IBM Plex Mono", fontWeight: 600 }}>Go (previous)</span>
          </div>
          <div style={{ padding: "10px 16px", background: "#f8fafc", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#d97706" }} />
            <span style={{ fontSize: 12, color: "#d97706", fontFamily: "IBM Plex Mono", fontWeight: 600 }}>Java (proposed)</span>
          </div>
        </div>

        {TECH_COMPARISON.map(({ dim, go, java }) => (
          <div key={dim} style={{ display: "grid", gridTemplateColumns: "180px 1fr 1fr", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ padding: "14px 16px", borderRight: "1px solid #f1f5f9", display: "flex", alignItems: "flex-start" }}>
              <span style={{ fontSize: 11, color: "#64748b", fontFamily: "IBM Plex Mono" }}>{dim}</span>
            </div>
            <div style={{ padding: "12px 16px", borderRight: "1px solid #f1f5f9", background: go.score === "win" ? "#ecfdf5" : "transparent" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: scoreColor(go.score), marginBottom: 6 }} />
              <span style={{ fontSize: 12, color: "#475569", lineHeight: 1.6 }}>{go.text}</span>
            </div>
            <div style={{ padding: "12px 16px", background: java.score === "win" ? "#fffbeb" : "transparent" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: scoreColor(java.score), marginBottom: 6 }} />
              <span style={{ fontSize: 12, color: "#475569", lineHeight: 1.6 }}>{java.text}</span>
            </div>
          </div>
        ))}

        <div style={{ padding: "10px 16px", display: "flex", gap: 20, background: "#f8fafc" }}>
          {[
            ["#10b981", "Advantage"],
            ["#d97706", "Comparable"],
            ["#dc2626", "Disadvantage"],
          ].map(([color, label]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
              <span style={{ fontSize: 10, color: "#94a3b8", fontFamily: "IBM Plex Mono" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {STACK_LAYERS.map(({ layer, color, items }) => (
        <div key={layer} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 16, overflow: "hidden" }}>
          <div style={{ padding: "14px 20px", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}` }} />
            <span style={{ fontSize: 12, color, fontFamily: "IBM Plex Mono", letterSpacing: "0.06em" }}>{layer.toUpperCase()}</span>
          </div>
          <div>
            {items.map((item, index) => (
              <div key={item.name} style={{ display: "grid", gridTemplateColumns: "200px 120px 1fr", gap: 16, padding: "14px 20px", borderBottom: index < items.length - 1 ? "1px solid #f1f5f9" : "none", alignItems: "start" }}>
                <span style={{ color: "#0f172a", fontSize: 13, fontWeight: 600 }}>{item.name}</span>
                <span style={{ color: `${color}bb`, fontSize: 11, fontFamily: "IBM Plex Mono" }}>{item.role}</span>
                <span style={{ color: "#475569", fontSize: 12, lineHeight: 1.6 }}>{item.reason}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
