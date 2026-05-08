import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ROUTE_HEADER_COLUMNS } from "../data/mockData";
import type { RouteItem, TrafficPoint } from "../types";
import { StatCard } from "../components/common/StatCard";
import { RouteRow } from "../components/routes/RouteRow";

interface OverviewSectionProps {
  routes: RouteItem[];
  selectedRoute: RouteItem | null;
  onSelectRoute: (route: RouteItem) => void;
  traffic: TrafficPoint[];
  totalRps: number;
  avgLatency: number;
}

export function OverviewSection({ routes, selectedRoute, onSelectRoute, traffic, totalRps, avgLatency }: OverviewSectionProps) {
  return (
    <div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
        <StatCard label="Total RPS" value={totalRps} unit="req/s" delta={4.2} />
        <StatCard label="Avg Latency" value={avgLatency} unit="ms" delta={-2.1} color="#60a5fa" />
        <StatCard label="Active Routes" value={routes.filter((route) => route.status === "active").length} color="#a78bfa" />
        <StatCard label="Error Rate" value="0.8" unit="%" delta={0.1} color="#f5a623" />
        <StatCard label="Req / 24h" value="2.4M" color="#34d399" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 8, padding: 20 }}>
          <div style={{ fontSize: 12, color: "#5a6e82", fontFamily: "IBM Plex Mono", marginBottom: 16 }}>REQUESTS PER SECOND</div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={traffic}>
              <defs>
                <linearGradient id="rpsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00e5a0" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00e5a0" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" tick={{ fill: "#2a3a4a", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#2a3a4a", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={35} />
              <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 4, fontFamily: "IBM Plex Mono", fontSize: 11 }} />
              <Area type="monotone" dataKey="rps" stroke="#00e5a0" strokeWidth={2} fill="url(#rpsGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 8, padding: 20 }}>
          <div style={{ fontSize: 12, color: "#5a6e82", fontFamily: "IBM Plex Mono", marginBottom: 16 }}>P99 LATENCY (ms)</div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={traffic}>
              <defs>
                <linearGradient id="latGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" tick={{ fill: "#2a3a4a", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#2a3a4a", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={35} />
              <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 4, fontFamily: "IBM Plex Mono", fontSize: 11 }} />
              <Area type="monotone" dataKey="latency" stroke="#60a5fa" strokeWidth={2} fill="url(#latGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: "#0d1117", border: "1px solid #1e2630", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ padding: "14px 16px", borderBottom: "1px solid #1a2230", fontSize: 12, color: "#5a6e82", fontFamily: "IBM Plex Mono" }}>ROUTE HEALTH</div>
        <div style={{ display: "grid", gridTemplateColumns: "16px 1fr 120px 80px 90px 80px 70px 70px", gap: 16, padding: "10px 16px", borderBottom: "1px solid #1a2230" }}>
          {ROUTE_HEADER_COLUMNS.map((header, index) => (
            <span key={`${header}-${index}`} style={{ fontSize: 10, color: "#2a3a4a", fontFamily: "IBM Plex Mono", letterSpacing: "0.08em" }}>
              {header}
            </span>
          ))}
        </div>
        {routes.map((route) => (
          <RouteRow key={route.id} route={route} onClick={onSelectRoute} selected={selectedRoute?.id === route.id} />
        ))}
      </div>
    </div>
  );
}
