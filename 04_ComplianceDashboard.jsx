import { useState } from "react";

const VIOLATIONS = [
  { id: "VIO-001", type: "location_mismatch", severity: "HIGH", qr_uid: "QRX9A2B4C", brand: "Royal Stag 750ml", allocated: "Lucknow", found: "Meerut", officer: "Insp. Sharma", detected: "12 Jun, 09:14 AM", status: "open" },
  { id: "VIO-002", type: "already_sold", severity: "CRITICAL", qr_uid: "QRX7F3D1E", brand: "McDowell's 375ml", allocated: "Agra", found: "Agra", officer: "Insp. Verma", detected: "12 Jun, 08:52 AM", status: "investigating" },
  { id: "VIO-003", type: "permit_breach", severity: "HIGH", qr_uid: "—", brand: "Consignment FL36-99", allocated: "Kanpur Bond", found: "Route Deviation", officer: "Insp. Mishra", detected: "12 Jun, 07:30 AM", status: "open" },
  { id: "VIO-004", type: "record_not_found", severity: "CRITICAL", qr_uid: "QRX0X0X0X", brand: "Fake EAL detected", allocated: "—", found: "Varanasi Retail-12", officer: "Insp. Singh", detected: "11 Jun, 11:48 PM", status: "escalated" },
  { id: "VIO-005", type: "location_mismatch", severity: "MEDIUM", qr_uid: "QRXD3E4F5", brand: "Kingfisher 650ml", allocated: "Prayagraj", found: "Lucknow", officer: "Insp. Tiwari", detected: "11 Jun, 06:22 PM", status: "resolved" },
  { id: "VIO-006", type: "permit_expired", severity: "MEDIUM", qr_uid: "—", brand: "Consignment FL36-77", allocated: "Agra→Mathura", found: "In Transit", officer: "System Alert", detected: "11 Jun, 04:10 PM", status: "open" },
];

const PERMITS = [
  { id: "FL36-12345", from: "Lucknow Bond-07", to: "Shop-123, Hazratganj", qty: 2400, status: "delivered", issued: "10 Jun", expires: "14 Jun" },
  { id: "FL36-12389", from: "Kanpur Distillery", to: "Bond-03, Lucknow", qty: 18000, status: "in_transit", issued: "11 Jun", expires: "13 Jun" },
  { id: "FL36-12401", from: "Bond-12, Agra", to: "Retail-089 Agra", qty: 960, status: "delayed", issued: "09 Jun", expires: "12 Jun" },
  { id: "FL36-12415", from: "Bond-07, Varanasi", to: "Retail-234 VNS", qty: 1200, status: "active", issued: "12 Jun", expires: "15 Jun" },
  { id: "FL36-12398", from: "Meerut Factory", to: "Bond-08, Meerut", qty: 24000, status: "in_transit", issued: "12 Jun", expires: "14 Jun" },
];

const SEVERITY_COLORS = { CRITICAL: "#C00000", HIGH: "#E07B00", MEDIUM: "#D97706", LOW: "#059669" };
const TYPE_LABELS = { location_mismatch: "Location Mismatch", already_sold: "Clone / Already Sold", record_not_found: "Counterfeit (Not Found)", permit_breach: "Permit Route Breach", permit_expired: "Permit Expired" };
const STATUS_STYLES = {
  open: { bg: "#FEF2F2", color: "#DC2626" },
  investigating: { bg: "#FFF7ED", color: "#D97706" },
  escalated: { bg: "#FDF4FF", color: "#7C3AED" },
  resolved: { bg: "#F0FDF4", color: "#059669" },
  delivered: { bg: "#F0FDF4", color: "#059669" },
  in_transit: { bg: "#EFF6FF", color: "#2563EB" },
  delayed: { bg: "#FEF2F2", color: "#DC2626" },
  active: { bg: "#EFF6FF", color: "#2563EB" },
};

export default function ComplianceDashboard() {
  const [activeTab, setActiveTab] = useState("violations");
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? VIOLATIONS : VIOLATIONS.filter(v => v.status === filter || v.severity === filter.toUpperCase());

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#0D1117", minHeight: "100vh", color: "#E6EDF3", padding: 20 }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: "#F85149", letterSpacing: 2, textTransform: "uppercase" }}>Enforcement Intelligence</div>
        <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700 }}>Compliance & Enforcement Dashboard</h1>
      </div>

      {/* KPI Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 20 }}>
        {[
          { label: "Open Violations", value: VIOLATIONS.filter(v => v.status === "open").length, color: "#F85149", bg: "#F8514922" },
          { label: "Under Investigation", value: VIOLATIONS.filter(v => v.status === "investigating" || v.status === "escalated").length, color: "#E3B341", bg: "#E3B34122" },
          { label: "Critical Alerts", value: VIOLATIONS.filter(v => v.severity === "CRITICAL").length, color: "#FF7B72", bg: "#FF7B7222" },
          { label: "Delayed Permits", value: PERMITS.filter(p => p.status === "delayed").length, color: "#E07B00", bg: "#E07B0022" },
          { label: "Resolved Today", value: VIOLATIONS.filter(v => v.status === "resolved").length, color: "#3FB950", bg: "#3FB95022" },
        ].map(k => (
          <div key={k.label} style={{ background: k.bg, border: `1px solid ${k.color}44`, borderRadius: 10, padding: "12px 14px" }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: k.color }}>{k.value}</div>
            <div style={{ fontSize: 10, color: "#8B949E", marginTop: 2 }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
        {[["violations", "🚨 Violations"], ["permits", "📋 Permits"]].map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key)} style={{ padding: "7px 16px", borderRadius: 8, border: `1px solid ${activeTab === key ? "#F85149" : "#30363D"}`, background: activeTab === key ? "#F8514922" : "transparent", color: activeTab === key ? "#F85149" : "#8B949E", fontSize: 12, cursor: "pointer", fontWeight: activeTab === key ? 600 : 400 }}>
            {label}
          </button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          {["all", "open", "CRITICAL", "HIGH"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid #30363D", background: filter === f ? "#21262D" : "transparent", color: filter === f ? "#E6EDF3" : "#8B949E", fontSize: 11, cursor: "pointer" }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "violations" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map(v => (
            <div key={v.id} style={{ background: "#161B22", border: `1px solid ${v.severity === "CRITICAL" ? "#F8514944" : "#30363D"}`, borderRadius: 10, padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ fontFamily: "monospace", fontSize: 12, color: "#58A6FF" }}>{v.id}</span>
                  <span style={{ background: SEVERITY_COLORS[v.severity] + "33", color: SEVERITY_COLORS[v.severity], fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4 }}>{v.severity}</span>
                  <span style={{ background: "#21262D", color: "#8B949E", fontSize: 10, padding: "2px 8px", borderRadius: 4 }}>{TYPE_LABELS[v.type]}</span>
                </div>
                <span style={{ background: STATUS_STYLES[v.status]?.bg, color: STATUS_STYLES[v.status]?.color, fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 6, textTransform: "capitalize" }}>{v.status}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 9, color: "#8B949E" }}>QR UID / Item</div>
                  <div style={{ fontSize: 12, fontFamily: "monospace", color: "#3FB950" }}>{v.qr_uid}</div>
                  <div style={{ fontSize: 11, color: "#E6EDF3" }}>{v.brand}</div>
                </div>
                <div>
                  <div style={{ fontSize: 9, color: "#8B949E" }}>Allocated To</div>
                  <div style={{ fontSize: 12 }}>{v.allocated}</div>
                </div>
                <div>
                  <div style={{ fontSize: 9, color: "#8B949E" }}>Found At</div>
                  <div style={{ fontSize: 12, color: "#F85149" }}>{v.found}</div>
                </div>
                <div>
                  <div style={{ fontSize: 9, color: "#8B949E" }}>Detected · Officer</div>
                  <div style={{ fontSize: 11 }}>{v.detected}</div>
                  <div style={{ fontSize: 11, color: "#8B949E" }}>{v.officer}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "permits" && (
        <div style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 10, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #30363D", background: "#21262D" }}>
                {["Permit No.", "Origin", "Destination", "Qty", "Status", "Issued", "Expires"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#8B949E", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMITS.map((p, i) => (
                <tr key={p.id} style={{ borderBottom: "1px solid #21262D" }}>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace", color: "#58A6FF" }}>{p.id}</td>
                  <td style={{ padding: "10px 14px" }}>{p.from}</td>
                  <td style={{ padding: "10px 14px" }}>{p.to}</td>
                  <td style={{ padding: "10px 14px", fontWeight: 600 }}>{p.qty.toLocaleString()}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <span style={{ background: STATUS_STYLES[p.status]?.bg, color: STATUS_STYLES[p.status]?.color, fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 6, textTransform: "capitalize" }}>
                      {p.status.replace("_", " ")}
                    </span>
                  </td>
                  <td style={{ padding: "10px 14px", color: "#8B949E" }}>{p.issued} Jun</td>
                  <td style={{ padding: "10px 14px", color: p.status === "delayed" ? "#F85149" : "#8B949E" }}>{p.expires} Jun</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
