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
        <StatCard label="Avg Latency" value={avgLatency} unit="ms" delta={-2.1} color="#3b82f6" />
        <StatCard label="Active Routes" value={routes.filter((route) => route.status === "active").length} color="#7c3aed" />
        <StatCard label="Error Rate" value="0.8" unit="%" delta={0.1} color="#d97706" />
        <StatCard label="Req / 24h" value="2.4M" color="#10b981" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, padding: 20 }}>
          <div style={{ fontSize: 12, color: "#64748b", fontFamily: "IBM Plex Mono", marginBottom: 16 }}>REQUESTS PER SECOND</div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={traffic}>
              <defs>
                <linearGradient id="rpsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" tick={{ fill: "#94a3b8", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94a3b8", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={35} />
              <Tooltip contentStyle={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 4, fontFamily: "IBM Plex Mono", fontSize: 11 }} />
              <Area type="monotone" dataKey="rps" stroke="#10b981" strokeWidth={2} fill="url(#rpsGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, padding: 20 }}>
          <div style={{ fontSize: 12, color: "#64748b", fontFamily: "IBM Plex Mono", marginBottom: 16 }}>P99 LATENCY (ms)</div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={traffic}>
              <defs>
                <linearGradient id="latGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" tick={{ fill: "#94a3b8", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94a3b8", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={35} />
              <Tooltip contentStyle={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 4, fontFamily: "IBM Plex Mono", fontSize: 11 }} />
              <Area type="monotone" dataKey="latency" stroke="#3b82f6" strokeWidth={2} fill="url(#latGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ padding: "14px 16px", borderBottom: "1px solid #e2e8f0", fontSize: 12, color: "#64748b", fontFamily: "IBM Plex Mono" }}>ROUTE HEALTH</div>
        <div style={{ display: "grid", gridTemplateColumns: "16px 1fr 120px 80px 90px 80px 70px 70px", gap: 16, padding: "10px 16px", borderBottom: "1px solid #e2e8f0" }}>
          {ROUTE_HEADER_COLUMNS.map((header, index) => (
            <span key={`${header}-${index}`} style={{ fontSize: 10, color: "#94a3b8", fontFamily: "IBM Plex Mono", letterSpacing: "0.08em" }}>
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
