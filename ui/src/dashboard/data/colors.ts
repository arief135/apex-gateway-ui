import type { Protocol, RouteStatus } from "../types";

export function statusColor(status: RouteStatus): string {
  return { active: "#059669", degraded: "#d97706", inactive: "#94a3b8" }[status] ?? "#94a3b8";
}

export function httpColor(code: number): string {
  if (code < 300) return "#059669";
  if (code < 400) return "#3b82f6";
  if (code < 500) return "#d97706";
  return "#dc2626";
}

export function protoColor(protocol: Protocol): string {
  return {
    HTTP: "#3b82f6",
    HTTPS: "#7c3aed",
    WebSocket: "#10b981",
    gRPC: "#ea580c",
    MQTT: "#db2777",
  }[protocol] ?? "#6b7280";
}
