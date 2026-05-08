import type { ReactNode } from "react";

export type TabId = "overview" | "routes" | "logs" | "stack";

export type RouteStatus = "active" | "degraded" | "inactive";
export type HttpMethod = "ANY" | "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "WS";
export type Protocol = "HTTP" | "HTTPS" | "WebSocket" | "gRPC" | "MQTT";

export interface RouteItem {
  id: string;
  name: string;
  path: string;
  method: HttpMethod;
  protocol: Protocol;
  destination: string;
  status: RouteStatus;
  rps: number;
  latency: number;
  errors: number;
}

export interface TrafficPoint {
  t: string;
  rps: number;
  latency: number;
  errors: number;
}

export interface LogEntry {
  id: string;
  ts: string;
  method: Exclude<HttpMethod, "ANY">;
  path: string;
  status: number;
  proto: Exclude<Protocol, "MQTT">;
  latency: number;
  ip: string;
  size: number;
  payload: string;
}

export interface NewRouteForm {
  name: string;
  path: string;
  method: Exclude<HttpMethod, "WS">;
  protocol: Protocol;
  destination: string;
  logPayload: boolean;
}

export interface NavItem {
  id: TabId;
  icon: string;
  label: string;
}

export interface TechComparisonItem {
  dim: string;
  go: {
    text: string;
    score: "win" | "close" | "loss";
  };
  java: {
    text: string;
    score: "win" | "close" | "loss";
  };
}

export interface StackLayerItem {
  name: string;
  role: string;
  reason: string;
}

export interface StackLayer {
  layer: string;
  color: string;
  items: StackLayerItem[];
}

export interface DetailRow {
  label: string;
  value: ReactNode;
}
