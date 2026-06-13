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

const SEVERITY_CONFIG = {
  CRITICAL: { color: "#e51624", bg: "#FEF2F2", border: "#FEE2E2" },
  HIGH: { color: "#f5820b", bg: "#FFF7ED", border: "#FFEDD5" },
  MEDIUM: { color: "#f5820b", bg: "#FFFBEB", border: "#FEF3C7" },
  LOW: { color: "#009d57", bg: "#F0FDF4", border: "#DCFCE7" }
};

const TYPE_LABELS = {
  location_mismatch: "Location Mismatch",
  already_sold: "Clone / Already Sold",
  record_not_found: "Counterfeit (Not Found)",
  permit_breach: "Permit Route Breach",
  permit_expired: "Permit Expired"
};

const STATUS_STYLES = {
  open: { bg: "#FEF2F2", color: "#e51624", label: "Open Alert" },
  investigating: { bg: "#FFF7ED", color: "#f5820b", label: "Under Investigation" },
  escalated: { bg: "#FDF4FF", color: "#0759d6", label: "Escalated to Flying Squad" },
  resolved: { bg: "#F0FDF4", color: "#009d57", label: "Resolved" },
  delivered: { bg: "#F0FDF4", color: "#009d57", label: "Delivered" },
  in_transit: { bg: "#EFF6FF", color: "#0759d6", label: "In Transit" },
  delayed: { bg: "#FEF2F2", color: "#e51624", label: "Delayed" },
  active: { bg: "#EFF6FF", color: "#0759d6", label: "Active" },
};

export default function ComplianceDashboard() {
  const [activeTab, setActiveTab] = useState("violations");
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? VIOLATIONS : VIOLATIONS.filter(v => v.status === filter || v.severity === filter.toUpperCase());

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f0f4f9", minHeight: "100vh", color: "#08265f", padding: "28px" }}>
      {/* Header Banner */}
      <div style={{ marginBottom: "28px" }}>
        <div style={{ fontSize: "11px", color: "#e51624", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>Enforcement Intelligence</div>
        <h1 style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "800", color: "#071d4b" }}>Compliance & Enforcement Dashboard</h1>
      </div>

      {/* KPI Summary Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "16px", marginBottom: "28px" }}>
        {[
          { label: "Open Violations", value: VIOLATIONS.filter(v => v.status === "open").length, color: "#e51624", bg: "#FEF2F2", border: "#FEE2E2" },
          { label: "Active Investigating", value: VIOLATIONS.filter(v => v.status === "investigating" || v.status === "escalated").length, color: "#f5820b", bg: "#FFF7ED", border: "#FFEDD5" },
          { label: "Critical Flags", value: VIOLATIONS.filter(v => v.severity === "CRITICAL").length, color: "#e51624", bg: "#FEF2F2", border: "#FEE2E2" },
          { label: "Delayed Consignments", value: PERMITS.filter(p => p.status === "delayed").length, color: "#f5820b", bg: "#FFFBEB", border: "#FEF3C7" },
          { label: "Resolved Actions", value: VIOLATIONS.filter(v => v.status === "resolved").length, color: "#009d57", bg: "#F0FDF4", border: "#DCFCE7" },
        ].map((k, idx) => (
          <div key={k.label} className={`theme-metric-card ${idx === 0 ? "theme-metric-card-primary" : ""}`} style={{
            background: "#fff",
            border: `1px solid ${k.border}`,
            borderLeft: `4px solid ${k.color}`,
            borderRadius: "7px",
            padding: "16px 20px",
            boxShadow: "0 1px 3px rgba(28, 55, 90, .04)"
          }}>
            <div className="theme-metric-value" style={{ fontSize: "28px", fontWeight: "800", color: k.color, fontFamily: "'Segoe UI', sans-serif" }}>{k.value}</div>
            <div className="theme-metric-label" style={{ fontSize: "11.5px", color: "#435477", fontWeight: "600", marginTop: "4px" }}>{k.label.toUpperCase()}</div>
          </div>
        ))}
      </div>

      {/* Tabs and Filters Row */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={() => setActiveTab("violations")} style={{
            padding: "10px 20px",
            borderRadius: "5px",
            border: activeTab === "violations" ? "none" : "1px solid #dce4ef",
            fontSize: "12.5px",
            cursor: "pointer",
            background: activeTab === "violations" ? "#031e49" : "#fff",
            color: activeTab === "violations" ? "#fff" : "#52617a",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: activeTab === "violations" ? "0 4px 6px -1px rgba(15, 41, 74, 0.2)" : "none",
            transition: "all 0.15s"
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
            Violations Feed
          </button>
          <button onClick={() => setActiveTab("permits")} style={{
            padding: "10px 20px",
            borderRadius: "5px",
            border: activeTab === "permits" ? "none" : "1px solid #dce4ef",
            fontSize: "12.5px",
            cursor: "pointer",
            background: activeTab === "permits" ? "#031e49" : "#fff",
            color: activeTab === "permits" ? "#fff" : "#52617a",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: activeTab === "permits" ? "0 4px 6px -1px rgba(15, 41, 74, 0.2)" : "none",
            transition: "all 0.15s"
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
            Permits & Consignments
          </button>
        </div>

        {activeTab === "violations" && (
          <div style={{ display: "flex", background: "#edf3f9", borderRadius: "5px", padding: "3px", border: "1px solid #dce4ef" }}>
            {["all", "open", "CRITICAL", "HIGH", "resolved"].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: "6px 12px",
                border: "none",
                borderRadius: "5px",
                fontSize: "11px",
                cursor: "pointer",
                background: filter === f ? "#fff" : "transparent",
                color: filter === f ? "#031e49" : "#52617a",
                fontWeight: "700",
                textTransform: "uppercase"
              }}>
                {f}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tab Contents */}
      {activeTab === "violations" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {filtered.map(v => {
            const sc = SEVERITY_CONFIG[v.severity] || SEVERITY_CONFIG.LOW;
            const ss = STATUS_STYLES[v.status] || STATUS_STYLES.open;
            return (
              <div key={v.id} style={{
                background: "#fff",
                border: `1px solid #dce4ef`,
                borderLeft: `5px solid ${sc.color}`,
                borderRadius: "7px",
                padding: "20px",
                boxShadow: "0 1px 3px rgba(28, 55, 90, .04)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ fontFamily: "'Courier New', Courier, monospace", fontSize: "14px", color: "#071d4b", fontWeight: "800" }}>{v.id}</span>
                    <span style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}`, fontSize: "10px", fontWeight: "800", padding: "3px 8px", borderRadius: "4px" }}>{v.severity} ALERT</span>
                    <span style={{ background: "#edf3f9", color: "#435477", border: "1px solid #dce4ef", fontSize: "10.5px", fontWeight: "700", padding: "3px 8px", borderRadius: "4px" }}>{TYPE_LABELS[v.type]}</span>
                  </div>
                  <span style={{ background: ss.bg, color: ss.color, fontSize: "11px", fontWeight: "800", padding: "4px 10px", borderRadius: "20px", border: `1px solid ${ss.color}22` }}>
                    {ss.label}
                  </span>
                </div>
                
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
                  <div>
                    <div style={{ fontSize: "9px", color: "#435477", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.5px" }}>QR Registered SKU</div>
                    <div style={{ fontSize: "13.5px", fontWeight: "700", color: "#071d4b", marginTop: "4px" }}>{v.brand}</div>
                    <div style={{ fontSize: "11.5px", fontFamily: "monospace", color: "#0759d6", marginTop: "2px" }}>{v.qr_uid}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "9px", color: "#435477", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.5px" }}>Allocated Node</div>
                    <div style={{ fontSize: "13.5px", fontWeight: "700", color: "#08265f", marginTop: "4px" }}>{v.allocated}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "9px", color: "#435477", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.5px" }}>Detected Node Location</div>
                    <div style={{ fontSize: "13.5px", fontWeight: "800", color: "#e51624", marginTop: "4px" }}>{v.found}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "9px", color: "#435477", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.5px" }}>Reported Time · Inspector</div>
                    <div style={{ fontSize: "12px", fontWeight: "700", color: "#08265f", marginTop: "4px" }}>{v.detected}</div>
                    <div style={{ fontSize: "11.5px", color: "#435477", marginTop: "2px" }}>{v.officer}</div>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ background: "#fff", borderRadius: "7px", padding: "40px", border: "1px dashed #dce4ef", textAlign: "center", color: "#435477" }}>
              ✓ No compliance violations found matching filter. All scanned nodes secure.
            </div>
          )}
        </div>
      )}

      {activeTab === "permits" && (
        <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #dce4ef", background: "#f0f4f9" }}>
                {["Permit ID No.", "Origin Dispatch", "Destination Node", "Transit Qty", "Status", "Issue Date", "Expiry Warning"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "14px 16px", color: "#435477", fontWeight: "700", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMITS.map((p, idx) => {
                const ss = STATUS_STYLES[p.status] || STATUS_STYLES.active;
                return (
                  <tr key={p.id} style={{ borderBottom: idx < PERMITS.length - 1 ? "1px solid #edf3f9" : "none" }}>
                    <td style={{ padding: "14px 16px", fontFamily: "'Courier New', Courier, monospace", color: "#071d4b", fontWeight: "700", fontSize: "13.5px" }}>{p.id}</td>
                    <td style={{ padding: "14px 16px", fontWeight: "700", color: "#08265f" }}>{p.from}</td>
                    <td style={{ padding: "14px 16px", fontWeight: "700", color: "#08265f" }}>{p.to}</td>
                    <td style={{ padding: "14px 16px", fontWeight: "700", color: "#071d4b" }}>{p.qty.toLocaleString()}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ background: ss.bg, color: ss.color, fontSize: "11px", fontWeight: "800", padding: "4px 10px", borderRadius: "20px", border: `1px solid ${ss.color}22` }}>
                        {ss.label}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px", color: "#435477", fontWeight: "600" }}>{p.issued} Jun 2026</td>
                    <td style={{ padding: "14px 16px", color: p.status === "delayed" ? "#e51624" : "#52617a", fontWeight: "700" }}>{p.expires} Jun 2026</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
