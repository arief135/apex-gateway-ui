import type {
  LogEntry,
  NavItem,
  NewRouteForm,
  Protocol,
  RouteItem,
  StackLayer,
  TabId,
  TechComparisonItem,
  TrafficPoint,
} from "../types";

export const PROTOCOLS: Protocol[] = ["HTTP", "HTTPS", "WebSocket", "gRPC", "MQTT"];

export const METHOD_OPTIONS: NewRouteForm["method"][] = ["ANY", "GET", "POST", "PUT", "DELETE", "PATCH"];

export const NAV_ITEMS: NavItem[] = [
  { id: "overview", icon: "◈", label: "Overview" },
  { id: "routes", icon: "⇄", label: "Routes" },
  { id: "logs", icon: "≡", label: "Traffic Logs" },
  { id: "stack", icon: "◉", label: "Tech Stack" },
];

export const MOCK_ROUTES: RouteItem[] = [
  { id: "r1", name: "User Service", path: "/api/users/**", method: "ANY", protocol: "HTTP", destination: "http://user-svc:3001", status: "active", rps: 142, latency: 18, errors: 0.2 },
  { id: "r2", name: "Payment Gateway", path: "/api/payments/**", method: "POST", protocol: "HTTPS", destination: "https://payment-svc:8443", status: "active", rps: 34, latency: 89, errors: 0.0 },
  { id: "r3", name: "Realtime Events", path: "/ws/events", method: "WS", protocol: "WebSocket", destination: "ws://event-svc:4000", status: "active", rps: 892, latency: 4, errors: 0.0 },
  { id: "r4", name: "ML Inference", path: "/api/infer", method: "ANY", protocol: "gRPC", destination: "grpc://ml-svc:50051", status: "degraded", rps: 8, latency: 312, errors: 3.1 },
  { id: "r5", name: "Legacy CRM", path: "/api/crm/**", method: "ANY", protocol: "HTTP", destination: "http://crm.internal:8080", status: "inactive", rps: 0, latency: 0, errors: 0 },
];

export function genTrafficData(points = 20): TrafficPoint[] {
  return Array.from({ length: points }, (_, i) => ({
    t: `${String(Math.floor((Date.now() / 1000 - (points - i) * 3) % 60)).padStart(2, "0")}s`,
    rps: Math.floor(800 + Math.random() * 400),
    latency: Math.floor(20 + Math.random() * 60),
    errors: Number((Math.random() * 2).toFixed(2)),
  }));
}

export function genLogs(count = 80): LogEntry[] {
  const paths = ["/api/users/123", "/api/payments/charge", "/ws/events", "/api/infer", "/api/crm/contacts"];
  const methods: LogEntry["method"][] = ["GET", "POST", "PUT", "DELETE", "PATCH"];
  const statuses = [200, 200, 200, 200, 201, 204, 400, 401, 404, 500, 502];
  const protocols: LogEntry["proto"][] = ["HTTP", "HTTPS", "WebSocket", "gRPC"];
  const ips = ["192.168.1.101", "10.0.0.45", "172.16.0.22", "192.168.2.78", "203.0.113.5"];

  return Array.from({ length: count }, (_, i) => {
    const status = statuses[Math.floor(Math.random() * statuses.length)] ?? 200;
    const ts = new Date(Date.now() - i * 1200 - Math.random() * 800);

    return {
      id: `log-${i}`,
      ts: ts.toISOString(),
      method: methods[Math.floor(Math.random() * methods.length)] ?? "GET",
      path: paths[Math.floor(Math.random() * paths.length)] ?? "/api/users/123",
      status,
      proto: protocols[Math.floor(Math.random() * protocols.length)] ?? "HTTP",
      latency: Math.floor(5 + Math.random() * 350),
      ip: ips[Math.floor(Math.random() * ips.length)] ?? "127.0.0.1",
      size: Math.floor(120 + Math.random() * 4000),
      payload: JSON.stringify(
        { userId: Math.floor(Math.random() * 9999), action: "request", ts: ts.toISOString() },
        null,
        2,
      ),
    };
  });
}

export const ROUTE_HEADER_COLUMNS = ["", "NAME / PATH", "PROTOCOL", "METHOD", "DESTINATION", "RPS", "LATENCY", "ERRORS"];
export const LOG_HEADER_COLUMNS = ["TIMESTAMP", "METHOD", "PATH", "STATUS", "PROTO", "LATENCY", "IP"];

export const TECH_COMPARISON: TechComparisonItem[] = [
  {
    dim: "Concurrency model",
    go: { text: "Goroutines - M:N scheduler, ~2KB stack, millions concurrent. No JVM warmup.", score: "win" },
    java: { text: "Project Loom virtual threads (Java 21+) - near-goroutine scale. Blocking I/O becomes non-blocking automatically.", score: "close" },
  },
  {
    dim: "Cold start / memory",
    go: { text: "Single binary, ~15MB RAM baseline. Starts in <50ms. Ideal for autoscaling pods.", score: "win" },
    java: { text: "JVM startup 300ms-2s (GraalVM native image reduces to ~80ms). 150-400MB heap baseline per pod.", score: "loss" },
  },
  {
    dim: "Raw throughput",
    go: { text: "~120k-180k req/s on 4 cores. Predictable GC pauses <1ms (Go 1.21+).", score: "win" },
    java: { text: "~80k-130k req/s with Netty/Reactor. GC tuning required (ZGC recommended). P99 latency spikes during GC.", score: "close" },
  },
  {
    dim: "Protocol library depth",
    go: { text: "Good HTTP/gRPC. WebSocket via gorilla. MQTT via paho. Libraries are lean.", score: "close" },
    java: { text: "Excellent. Netty, gRPC-Java, Spring WebFlux, Eclipse Paho. Mature, battle-tested, enterprise-supported.", score: "win" },
  },
  {
    dim: "Talent & hiring",
    go: { text: "Smaller talent pool. Go engineers command premium salaries. Harder to staff at scale.", score: "loss" },
    java: { text: "Largest enterprise talent pool globally. Widely taught. Abundant senior engineers across all geographies.", score: "win" },
  },
  {
    dim: "Observability tooling",
    go: { text: "OpenTelemetry support is good. Prometheus client is excellent.", score: "close" },
    java: { text: "Best-in-class. Micrometer, Spring Actuator, Datadog/Dynatrace agents, async profilers all first-class.", score: "win" },
  },
  {
    dim: "Enterprise compliance",
    go: { text: "Less mature audit trail, FIPS-certified TLS requires manual build flags.", score: "loss" },
    java: { text: "FIPS 140-2 via BouncyCastle. CVE patching via vendor (Red Hat, Azul). Audit tooling baked into build pipelines.", score: "win" },
  },
  {
    dim: "Plugin / filter system",
    go: { text: "Plugin via shared libraries (.so) or in-process. Interface-based. Compile-time safety.", score: "close" },
    java: { text: "Spring Filter chain, annotation-driven. Easy to write custom middleware. Hot-reload possible via OSGi or custom classloaders.", score: "win" },
  },
  {
    dim: "Operational overhead",
    go: { text: "Single binary deploy. No runtime tuning. GC is automatic and low-overhead.", score: "win" },
    java: { text: "JVM flags, heap sizing, GC algorithm selection (ZGC/G1), thread pool tuning - expertise required in production.", score: "loss" },
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    layer: "Gateway Core",
    color: "#00e5a0",
    items: [
      { name: "Java 21 + Spring Boot 3", role: "Proxy engine", reason: "Project Loom virtual threads enable high concurrency on blocking I/O. Spring WebFlux (Reactor/Netty) for non-blocking pipelines. Replaces Go's goroutine model." },
      { name: "Netty", role: "Network I/O layer", reason: "NIO-based async transport underneath Spring WebFlux. Handles raw socket management, TLS termination, and backpressure." },
      { name: "Fastify (Node.js)", role: "Management API", reason: "Low overhead REST API for admin operations - route CRUD, config changes, key management. Unchanged from Go version." },
      { name: "gRPC-Java + Protobuf", role: "Internal comms", reason: "google.golang.org/grpc replaced by io.grpc:grpc-netty-shaded. Same typed service contracts, compatible wire format." },
    ],
  },
  {
    layer: "Protocol Adapters",
    color: "#60a5fa",
    items: [
      { name: "Spring WebFlux", role: "HTTP/HTTPS proxy", reason: "Reactive HTTP client (WebClient) for non-blocking upstream forwarding. TLS via Netty SSL context." },
      { name: "Jakarta WebSocket", role: "WS proxy", reason: "javax.websocket / Tyrus for full-duplex streaming. Integrated with Netty for high-throughput WS connections." },
      { name: "grpc-java", role: "gRPC proxy", reason: "io.grpc with grpc-transcoding support. REST-to-gRPC bridging via grpc-gateway-compatible runtime." },
      { name: "Eclipse Paho Java", role: "MQTT protocol", reason: "org.eclipse.paho.mqttv5 - mature, enterprise-supported MQTT 5.0 client. Same feature parity as Go paho." },
    ],
  },
  {
    layer: "Storage Layer",
    color: "#a78bfa",
    items: [
      { name: "PostgreSQL", role: "Source of truth", reason: "Unchanged. Spring Data JPA + HikariCP connection pool. Flyway for schema migrations." },
      { name: "Redis", role: "Hot cache + rate limiting", reason: "Lettuce async Redis client (replaces go-redis). Reactive integration with Spring WebFlux." },
      { name: "Apache Kafka", role: "Traffic log streaming", reason: "Spring Kafka (KafkaTemplate) replaces sarama. Same topic architecture - no changes to ClickHouse consumer." },
      { name: "ClickHouse", role: "Analytics engine", reason: "Unchanged. clickhouse-java JDBC driver for batch inserts from Kafka consumer." },
    ],
  },
  {
    layer: "Frontend Dashboard",
    color: "#f5a623",
    items: [
      { name: "React + TypeScript", role: "UI framework", reason: "Unchanged." },
      { name: "TailwindCSS", role: "Styling", reason: "Unchanged." },
      { name: "Recharts", role: "Data visualization", reason: "Unchanged." },
      { name: "React Query", role: "Data fetching", reason: "Unchanged." },
    ],
  },
  {
    layer: "Infrastructure",
    color: "#f472b6",
    items: [
      { name: "Kubernetes + JVM tuning", role: "Orchestration", reason: "Pod resource limits set to 512MB-1GB heap. ZGC enabled (-XX:+UseZGC). HPA on CPU + custom RPS metric." },
      { name: "Envoy / NGINX", role: "L7 load balancer", reason: "Unchanged." },
      { name: "Micrometer + Grafana", role: "Observability", reason: "Micrometer replaces prometheus Go client. Spring Actuator exposes /metrics endpoint. JVM heap, GC pause, thread count auto-instrumented." },
      { name: "HashiCorp Vault", role: "Secrets management", reason: "Spring Cloud Vault for dynamic secret injection at startup. Unchanged architecture." },
    ],
  },
];

export function getTabLabel(tab: TabId): string {
  return NAV_ITEMS.find((item) => item.id === tab)?.label ?? "Overview";
}
