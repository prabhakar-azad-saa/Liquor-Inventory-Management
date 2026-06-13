import { useState } from "react";

const EAL_BATCHES = [
  { batch: "EAL-2026-001", manufacturer: "Pernod Ricard, Kanpur", brand: "Royal Stag", size: "750ml", qty: 120000, issued: "01 Mar 2026", scanned: 118240, remaining: 1760, status: "active" },
  { batch: "EAL-2026-002", manufacturer: "United Spirits, Lucknow", brand: "McDowell's", size: "375ml", qty: 80000, issued: "05 Mar 2026", scanned: 79820, remaining: 180, status: "nearly_complete" },
  { batch: "EAL-2026-003", manufacturer: "Allied Blenders, Agra", brand: "Officer's Choice", size: "180ml", qty: 200000, issued: "10 Mar 2026", scanned: 156400, remaining: 43600, status: "active" },
  { batch: "EAL-2026-004", manufacturer: "Carlsberg India, Meerut", brand: "Kingfisher Strong", size: "650ml", qty: 150000, issued: "15 Mar 2026", scanned: 62000, remaining: 88000, status: "active" },
  { batch: "EAL-2026-005", manufacturer: "Radico Khaitan, Rampur", brand: "Magic Moments", size: "750ml", qty: 60000, issued: "20 Mar 2026", scanned: 60000, remaining: 0, status: "exhausted" },
];

const PERMITS_ALL = [
  { id: "FL36-12345", type: "FL-2", from: "Bond-07, Lucknow", to: "Shop-123, Lucknow", brand: "Royal Stag 750ml", qty: 2400, issued: "10 Jun 2026", expires: "14 Jun 2026", officer: "Insp. Sharma", status: "delivered", progress: 100 },
  { id: "FL36-12389", type: "FL-3", from: "Kanpur Distillery", to: "Bond-03, Lucknow", brand: "Officer's Choice Assorted", qty: 18000, issued: "11 Jun 2026", expires: "13 Jun 2026", officer: "System", status: "in_transit", progress: 65 },
  { id: "FL36-12401", type: "FL-2", from: "Bond-12, Agra", to: "Retail-089, Agra", brand: "Kingfisher 650ml", qty: 960, issued: "09 Jun 2026", expires: "12 Jun 2026", officer: "Insp. Verma", status: "delayed", progress: 30 },
  { id: "FL36-12415", type: "FL-2", from: "Bond-07, Varanasi", to: "Retail-234, VNS", brand: "McDowell's 375ml", qty: 1200, issued: "12 Jun 2026", expires: "15 Jun 2026", officer: "Insp. Singh", status: "active", progress: 0 },
  { id: "FL36-12398", type: "FL-3", from: "Meerut Factory", to: "Bond-08, Meerut", brand: "Magic Moments Assorted", qty: 24000, issued: "12 Jun 2026", expires: "14 Jun 2026", officer: "System", status: "in_transit", progress: 42 },
  { id: "FL36-12302", type: "FL-2", from: "Bond-03, Prayagraj", to: "Retail-102, Prayagraj", brand: "Haywards 5000 650ml", qty: 600, issued: "08 Jun 2026", expires: "11 Jun 2026", officer: "Insp. Tiwari", status: "expired", progress: 80 },
];

const STATUS_CONFIG = {
  active: { color: "#0759d6", bg: "#EFF6FF", label: "Active" },
  in_transit: { color: "#0759d6", bg: "#F0F9FF", label: "In Transit" },
  delivered: { color: "#009d57", bg: "#F0FDF4", label: "Delivered" },
  delayed: { color: "#e51624", bg: "#FEF2F2", label: "Delayed" },
  expired: { color: "#435477", bg: "#edf3f9", label: "Expired" },
  exhausted: { color: "#435477", bg: "#f6f9fd", label: "Exhausted" },
  nearly_complete: { color: "#f5820b", bg: "#FFFBEB", label: "Nearly Complete" },
};

export default function EALPermitManagement() {
  const [tab, setTab] = useState("eal");
  const [selectedPermit, setSelectedPermit] = useState(null);

  const sp = PERMITS_ALL.find(p => p.id === selectedPermit);

  return (
    <div style={{ fontFamily: "'Segoe UI',sans-serif", background: "#f0f4f9", minHeight: "100vh", padding: "28px" }}>
      {/* Header Banner */}
      <div style={{ marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#f5820b", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>Label & Permit Registry</div>
          <h1 style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "800", color: "#071d4b" }}>EAL & Permit Management</h1>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "28px" }}>
        {[
          { label: "Total EALs Issued", value: EAL_BATCHES.reduce((a, b) => a + b.qty, 0).toLocaleString("en-IN"), color: "#071d4b" },
          { label: "EALs Scanned / Used", value: EAL_BATCHES.reduce((a, b) => a + b.scanned, 0).toLocaleString("en-IN"), color: "#0759d6" },
          { label: "Active Permits", value: PERMITS_ALL.filter(p => p.status === "active" || p.status === "in_transit").length, color: "#f5820b" },
          { label: "Delayed / Expired", value: PERMITS_ALL.filter(p => p.status === "delayed" || p.status === "expired").length, color: "#e51624" },
        ].map((k, idx) => (
          <div key={k.label} className={`theme-metric-card ${idx === 0 ? "theme-metric-card-primary" : ""}`} style={{
            background: "#fff",
            borderRadius: "7px",
            padding: "20px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)",
            border: "1px solid #dce4ef",
            borderTop: `4px solid ${k.color}`
          }}>
            <div className="theme-metric-value" style={{ fontSize: "28px", fontWeight: "800", color: k.color, fontFamily: "'Segoe UI', sans-serif" }}>{k.value}</div>
            <div className="theme-metric-label" style={{ fontSize: "12px", color: "#435477", fontWeight: "600", marginTop: "4px" }}>{k.label.toUpperCase()}</div>
          </div>
        ))}
      </div>

      {/* Tabs Row */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <button onClick={() => setTab("eal")} style={{
          padding: "10px 20px",
          borderRadius: "5px",
          border: tab === "eal" ? "none" : "1px solid #dce4ef",
          fontSize: "12.5px",
          cursor: "pointer",
          background: tab === "eal" ? "#031e49" : "#fff",
          color: tab === "eal" ? "#fff" : "#52617a",
          fontWeight: "700",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          boxShadow: tab === "eal" ? "0 4px 6px -1px rgba(15, 41, 74, 0.2)" : "none",
          transition: "all 0.15s"
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
          EAL Batch Registry
        </button>
        <button onClick={() => setTab("permits")} style={{
          padding: "10px 20px",
          borderRadius: "5px",
          border: tab === "permits" ? "none" : "1px solid #dce4ef",
          fontSize: "12.5px",
          cursor: "pointer",
          background: tab === "permits" ? "#031e49" : "#fff",
          color: tab === "permits" ? "#fff" : "#52617a",
          fontWeight: "700",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          boxShadow: tab === "permits" ? "0 4px 6px -1px rgba(15, 41, 74, 0.2)" : "none",
          transition: "all 0.15s"
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="m9 15 2 2 4-4" /></svg>
          Permit / e-TP Registry
        </button>
      </div>

      {tab === "eal" && (
        <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
            <thead>
              <tr style={{ background: "#f0f4f9", borderBottom: "1px solid #dce4ef" }}>
                {["Batch ID", "Manufacturer", "Brand / Size", "Qty Issued", "Scanned / Used", "Remaining", "Utilisation", "Status"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "14px 16px", color: "#435477", fontWeight: "700", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {EAL_BATCHES.map((b, idx) => {
                const util = Math.round((b.scanned / b.qty) * 100);
                const sc = STATUS_CONFIG[b.status] || STATUS_CONFIG.active;
                return (
                  <tr key={b.batch} style={{ borderBottom: idx < EAL_BATCHES.length - 1 ? "1px solid #edf3f9" : "none", transition: "background 0.15s" }}>
                    <td style={{ padding: "16px", fontFamily: "'Courier New', Courier, monospace", fontWeight: "700", color: "#071d4b", fontSize: "13.5px" }}>{b.batch}</td>
                    <td style={{ padding: "16px" }}>
                      <div style={{ fontWeight: "700", color: "#08265f", fontSize: "13px" }}>{b.manufacturer}</div>
                      <div style={{ fontSize: "11px", color: "#435477", marginTop: "2px" }}>Issued: {b.issued}</div>
                    </td>
                    <td style={{ padding: "16px" }}>
                      <div style={{ fontWeight: "700", color: "#08265f" }}>{b.brand}</div>
                      <div style={{ fontSize: "11px", color: "#435477", marginTop: "2px" }}>{b.size}</div>
                    </td>
                    <td style={{ padding: "16px", fontWeight: "700", color: "#08265f" }}>{b.qty.toLocaleString("en-IN")}</td>
                    <td style={{ padding: "16px", color: "#009d57", fontWeight: "700" }}>{b.scanned.toLocaleString("en-IN")}</td>
                    <td style={{ padding: "16px", color: b.remaining === 0 ? "#52617a" : "#061d4e", fontWeight: "700" }}>{b.remaining.toLocaleString("en-IN")}</td>
                    <td style={{ padding: "16px", minWidth: "160px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ flex: 1, height: "8px", background: "#edf3f9", borderRadius: "4px", overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${util}%`, background: util >= 90 ? "#009d57" : util >= 60 ? "#0759d6" : "#f5820b", borderRadius: "4px" }} />
                        </div>
                        <span style={{ fontSize: "11.5px", fontWeight: "800", color: "#08265f", minWidth: "32px" }}>{util}%</span>
                      </div>
                    </td>
                    <td style={{ padding: "16px" }}>
                      <span style={{ background: sc.bg, color: sc.color, fontSize: "11px", fontWeight: "800", padding: "4px 10px", borderRadius: "20px", border: `1px solid ${sc.color}22` }}>{sc.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {tab === "permits" && (
        <div style={{ display: "grid", gridTemplateColumns: selectedPermit ? "1fr 380px" : "1fr", gap: "20px" }}>
          <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
              <thead>
                <tr style={{ background: "#f0f4f9", borderBottom: "1px solid #dce4ef" }}>
                  {["Permit No.", "Type", "Route Scope", "Brand / SKU", "Qty", "Transit Progress", "Expires", "Status"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "14px 16px", color: "#435477", fontWeight: "700", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PERMITS_ALL.map((p, idx) => {
                  const sc = STATUS_CONFIG[p.status] || STATUS_CONFIG.active;
                  const isSelected = selectedPermit === p.id;
                  return (
                    <tr key={p.id} onClick={() => setSelectedPermit(isSelected ? null : p.id)}
                      style={{
                        borderBottom: idx < PERMITS_ALL.length - 1 ? "1px solid #edf3f9" : "none",
                        cursor: "pointer",
                        background: isSelected ? "#F0FDF4" : "transparent",
                        transition: "background 0.15s"
                      }}>
                      <td style={{ padding: "14px 16px", fontFamily: "'Courier New', Courier, monospace", color: "#071d4b", fontWeight: "700", fontSize: "13px" }}>{p.id}</td>
                      <td style={{ padding: "14px 16px" }}><span style={{ background: "#edf3f9", color: "#08265f", fontSize: "10px", fontWeight: "800", padding: "3px 8px", borderRadius: "4px", border: "1px solid #dce4ef" }}>{p.type}</span></td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ color: "#435477", fontSize: "12px" }}>{p.from}</div>
                        <div style={{ color: "#f5820b", fontWeight: "700", fontSize: "11.5px", marginTop: "2px" }}>→ {p.to}</div>
                      </td>
                      <td style={{ padding: "14px 16px", fontWeight: "600", color: "#08265f" }}>{p.brand}</td>
                      <td style={{ padding: "14px 16px", fontWeight: "700", color: "#071d4b" }}>{p.qty.toLocaleString()}</td>
                      <td style={{ padding: "14px 16px", minWidth: "130px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <div style={{ flex: 1, height: "6px", background: "#edf3f9", borderRadius: "3px" }}>
                            <div style={{ height: "100%", width: `${p.progress}%`, background: p.status === "delayed" ? "#e51624" : "#0759d6", borderRadius: "3px" }} />
                          </div>
                          <span style={{ fontSize: "11px", fontWeight: "700" }}>{p.progress}%</span>
                        </div>
                      </td>
                      <td style={{ padding: "14px 16px", color: p.status === "delayed" || p.status === "expired" ? "#e51624" : "#52617a", fontSize: "12px", fontWeight: "600" }}>{p.expires}</td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ background: sc.bg, color: sc.color, fontSize: "11px", fontWeight: "800", padding: "4px 10px", borderRadius: "20px", border: `1px solid ${sc.color}22` }}>{sc.label}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {selectedPermit && sp && (
            <div style={{
              background: "#fff",
              borderRadius: "7px",
              padding: "20px",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
              border: "1px solid #dce4ef"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div style={{ fontSize: "15px", fontWeight: "800", color: "#071d4b" }}>Permit Details</div>
                <button onClick={() => setSelectedPermit(null)} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#435477", padding: "4px" }}>×</button>
              </div>
              <div style={{ fontFamily: "'Courier New', Courier, monospace", fontSize: "18px", fontWeight: "800", color: "#f5820b", marginBottom: "16px", borderBottom: "1px solid #edf3f9", paddingBottom: "12px" }}>{sp.id}</div>
              {[
                ["Permit Type", sp.type],
                ["Origin Node", sp.from],
                ["Destination Store", sp.to],
                ["Allocated Brand", sp.brand],
                ["Quantity Bottles", sp.qty.toLocaleString()],
                ["Authorized Officer", sp.officer],
                ["Issue Timestamp", sp.issued],
                ["Expiry Timestamp", sp.expires],
                ["Verification Progress", `${sp.progress}%`]
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f6f9fd" }}>
                  <span style={{ fontSize: "12px", color: "#435477", fontWeight: "500" }}>{k}</span>
                  <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#08265f" }}>{v}</span>
                </div>
              ))}
              <div style={{ marginTop: "20px" }}>
                <div style={{ fontSize: "12px", fontWeight: "700", color: "#071d4b", marginBottom: "8px" }}>Dispatch Journey Progress</div>
                <div style={{ height: "10px", background: "#edf3f9", borderRadius: "5px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${sp.progress}%`, background: sp.status === "delayed" ? "#e51624" : "#f5820b", borderRadius: "5px", transition: "width 0.5s" }} />
                </div>
              </div>
              {sp.status === "delayed" && (
                <div style={{ marginTop: "16px", background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: "5px", padding: "12px", fontSize: "11.5px", color: "#e51624", display: "flex", gap: "8px" }}>
                  <span style={{ fontSize: "14px" }}>⚠️</span>
                  <span>This permit is delayed past its expiry date. Security alert logged to flying squad.</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
