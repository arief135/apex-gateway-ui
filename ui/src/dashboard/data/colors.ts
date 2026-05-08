import type { Protocol, RouteStatus } from "../types";

export function statusColor(status: RouteStatus): string {
  return { active: "#00e5a0", degraded: "#f5a623", inactive: "#555" }[status] ?? "#555";
}

export function httpColor(code: number): string {
  if (code < 300) return "#00e5a0";
  if (code < 400) return "#60a5fa";
  if (code < 500) return "#f5a623";
  return "#f87171";
}

export function protoColor(protocol: Protocol): string {
  return {
    HTTP: "#60a5fa",
    HTTPS: "#a78bfa",
    WebSocket: "#34d399",
    gRPC: "#fb923c",
    MQTT: "#f472b6",
  }[protocol] ?? "#888";
}
