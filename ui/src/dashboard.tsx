import { useEffect, useMemo, useRef, useState } from "react";
import { genLogs, genTrafficData, MOCK_ROUTES } from "./dashboard/data/mockData";
import { Sidebar } from "./dashboard/components/layout/Sidebar";
import { TopBar } from "./dashboard/components/layout/TopBar";
import { NewRouteModal } from "./dashboard/components/routes/NewRouteModal";
import { LogsSection } from "./dashboard/sections/LogsSection";
import { OverviewSection } from "./dashboard/sections/OverviewSection";
import { RoutesSection } from "./dashboard/sections/RoutesSection";
import { StackSection } from "./dashboard/sections/StackSection";
import type { LogEntry, NewRouteForm, RouteItem, TabId, TrafficPoint } from "./dashboard/types";

const FONT_LINK_ID = "apex-dashboard-fonts";

function ensureFonts() {
  if (document.getElementById(FONT_LINK_ID)) return;
  const link = document.createElement("link");
  link.id = FONT_LINK_ID;
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap";
  document.head.appendChild(link);
}

export default function ApiGatewayDashboard() {
  const [tab, setTab] = useState<TabId>("overview");
  const [routes, setRoutes] = useState<RouteItem[]>(MOCK_ROUTES);
  const [logs, setLogs] = useState<LogEntry[]>(genLogs(80));
  const [traffic, setTraffic] = useState<TrafficPoint[]>(genTrafficData(20));
  const [selectedRoute, setSelectedRoute] = useState<RouteItem | null>(null);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [logFilter, setLogFilter] = useState("");
  const [liveMode, setLiveMode] = useState(true);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    ensureFonts();
  }, []);

  useEffect(() => {
    if (!liveMode) return;

    intervalRef.current = window.setInterval(() => {
      setTraffic((prev) => {
        return [
          ...prev.slice(1),
          {
            t: "now",
            rps: Math.floor(800 + Math.random() * 400),
            latency: Math.floor(20 + Math.random() * 60),
            errors: Number((Math.random() * 2).toFixed(2)),
          },
        ];
      });

      if (Math.random() > 0.4) {
        setLogs((prev) => [genLogs(1)[0], ...prev.slice(0, 199)]);
      }
    }, 1200);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [liveMode]);

  const addRoute = (form: NewRouteForm) => {
    const nextRoute: RouteItem = {
      id: `r${Date.now()}`,
      name: form.name,
      path: form.path,
      method: form.method,
      protocol: form.protocol,
      destination: form.destination,
      status: "active",
      rps: 0,
      latency: 0,
      errors: 0,
    };

    setRoutes((prev) => [nextRoute, ...prev]);
  };

  const filteredLogs = useMemo(() => {
    const normalizedFilter = logFilter.trim();
    if (!normalizedFilter) return logs;
    const upper = normalizedFilter.toUpperCase();

    return logs.filter(
      (log) =>
        log.path.includes(normalizedFilter) ||
        log.method.includes(upper) ||
        String(log.status).includes(normalizedFilter) ||
        log.ip.includes(normalizedFilter),
    );
  }, [logs, logFilter]);

  const activeRoutes = useMemo(() => routes.filter((route) => route.status === "active"), [routes]);

  const totalRps = useMemo(() => {
    return activeRoutes.reduce((acc, route) => acc + route.rps, 0);
  }, [activeRoutes]);

  const avgLatency = useMemo(() => {
    const withLatency = activeRoutes.filter((route) => route.latency > 0);
    if (withLatency.length === 0) return 0;
    return Math.round(withLatency.reduce((acc, route) => acc + route.latency, 0) / withLatency.length);
  }, [activeRoutes]);

  const toggleRouteSelection = (route: RouteItem) => {
    setSelectedRoute((prev) => (prev?.id === route.id ? null : route));
  };

  const toggleLogSelection = (log: LogEntry) => {
    setSelectedLog((prev) => (prev?.id === log.id ? null : log));
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#f8fafc", color: "#0f172a", fontFamily: "IBM Plex Sans", overflow: "hidden" }}>
      <Sidebar tab={tab} activeRoutes={activeRoutes.length} onTabChange={setTab} />

      <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
        <TopBar tab={tab} liveMode={liveMode} onToggleLiveMode={() => setLiveMode((prev) => !prev)} onOpenRouteModal={() => setShowModal(true)} />

        <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
          {tab === "overview" ? (
            <OverviewSection routes={routes} selectedRoute={selectedRoute} onSelectRoute={setSelectedRoute} traffic={traffic} totalRps={totalRps} avgLatency={avgLatency} />
          ) : null}

          {tab === "routes" ? (
            <RoutesSection routes={routes} selectedRoute={selectedRoute} onToggleRouteSelection={toggleRouteSelection} onCloseRouteDetails={() => setSelectedRoute(null)} />
          ) : null}

          {tab === "logs" ? (
            <LogsSection
              logFilter={logFilter}
              onLogFilterChange={setLogFilter}
              filteredLogs={filteredLogs}
              selectedLog={selectedLog}
              onToggleLogSelection={toggleLogSelection}
              onCloseLogDetails={() => setSelectedLog(null)}
            />
          ) : null}

          {tab === "stack" ? <StackSection /> : null}
        </div>
      </div>

      {showModal ? <NewRouteModal onClose={() => setShowModal(false)} onSave={addRoute} /> : null}

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 2px; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}
