import { useState } from "react";
import { METHOD_OPTIONS, PROTOCOLS } from "../../data/mockData";
import type { NewRouteForm } from "../../types";

interface NewRouteModalProps {
  onClose: () => void;
  onSave: (form: NewRouteForm) => void;
}

const DEFAULT_FORM: NewRouteForm = {
  name: "",
  path: "/api/",
  method: "ANY",
  protocol: "HTTP",
  destination: "http://",
  logPayload: true,
};

export function NewRouteModal({ onClose, onSave }: NewRouteModalProps) {
  const [form, setForm] = useState<NewRouteForm>(DEFAULT_FORM);

  const updateField = <K extends keyof NewRouteForm>(key: K, value: NewRouteForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 32, width: 520, maxWidth: "95vw" }}>
        <div style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", marginBottom: 24, fontFamily: "IBM Plex Sans" }}>Create New API Route</div>
        {[
          { label: "Route Name", key: "name", placeholder: "e.g. User Service" },
          { label: "Path Pattern", key: "path", placeholder: "/api/users/**" },
          { label: "Destination URL", key: "destination", placeholder: "http://internal-svc:3000" },
        ].map(({ label, key, placeholder }) => {
          const typedKey = key as "name" | "path" | "destination";
          return (
            <div key={key} style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 11, color: "#64748b", marginBottom: 6, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                {label}
              </label>
              <input
                value={form[typedKey]}
                onChange={(event) => updateField(typedKey, event.target.value)}
                placeholder={placeholder}
                style={{
                  width: "100%",
                  background: "#f8fafc",
                  border: "1px solid #cbd5e1",
                  borderRadius: 6,
                  padding: "10px 12px",
                  color: "#0f172a",
                  fontFamily: "IBM Plex Mono",
                  fontSize: 13,
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
          );
        })}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 11, color: "#64748b", marginBottom: 6, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: "0.06em" }}>Protocol</label>
            <select
              value={form.protocol}
              onChange={(event) => updateField("protocol", event.target.value as NewRouteForm["protocol"])}
              style={{ width: "100%", background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: 6, padding: "10px 12px", color: "#0f172a", fontFamily: "IBM Plex Mono", fontSize: 13, outline: "none" }}
            >
              {PROTOCOLS.map((protocol) => (
                <option key={protocol}>{protocol}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 11, color: "#64748b", marginBottom: 6, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: "0.06em" }}>Method</label>
            <select
              value={form.method}
              onChange={(event) => updateField("method", event.target.value as NewRouteForm["method"])}
              style={{ width: "100%", background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: 6, padding: "10px 12px", color: "#0f172a", fontFamily: "IBM Plex Mono", fontSize: 13, outline: "none" }}
            >
              {METHOD_OPTIONS.map((method) => (
                <option key={method}>{method}</option>
              ))}
            </select>
          </div>
        </div>
        <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", marginBottom: 24 }}>
          <input
            type="checkbox"
            checked={form.logPayload}
            onChange={(event) => updateField("logPayload", event.target.checked)}
            style={{ accentColor: "#10b981", width: 14, height: 14 }}
          />
          <span style={{ fontSize: 12, color: "#475569", fontFamily: "IBM Plex Mono" }}>Enable payload logging for this route</span>
        </label>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 20px", background: "transparent", border: "1px solid #cbd5e1", borderRadius: 6, color: "#64748b", cursor: "pointer", fontFamily: "IBM Plex Mono", fontSize: 13 }}>
            Cancel
          </button>
          <button
            onClick={() => {
              onSave(form);
              onClose();
            }}
            style={{ padding: "10px 20px", background: "#10b981", border: "none", borderRadius: 6, color: "#ffffff", cursor: "pointer", fontFamily: "IBM Plex Mono", fontSize: 13, fontWeight: 600 }}
          >
            Deploy Route
          </button>
        </div>
      </div>
    </div>
  );
}
