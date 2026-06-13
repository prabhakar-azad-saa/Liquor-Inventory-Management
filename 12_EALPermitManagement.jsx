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
  active: { color: "#2563EB", bg: "#EFF6FF", label: "Active" },
  in_transit: { color: "#2563EB", bg: "#EFF6FF", label: "In Transit" },
  delivered: { color: "#059669", bg: "#F0FDF4", label: "Delivered" },
  delayed: { color: "#DC2626", bg: "#FEF2F2", label: "Delayed" },
  expired: { color: "#9CA3AF", bg: "#F3F4F6", label: "Expired" },
  exhausted: { color: "#9CA3AF", bg: "#F3F4F6", label: "Exhausted" },
  nearly_complete: { color: "#D97706", bg: "#FFFBEB", label: "Nearly Complete" },
};

export default function EALPermitManagement() {
  const [tab, setTab] = useState("eal");
  const [selectedPermit, setSelectedPermit] = useState(null);

  const sp = PERMITS_ALL.find(p => p.id === selectedPermit);

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif", background: "#F0F4F8", minHeight: "100vh", padding: 20 }}>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 11, color: "#1a6b4a", letterSpacing: 2, textTransform: "uppercase" }}>Label & Permit Registry</div>
          <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, color: "#1F3864" }}>EAL & Permit Management</h1>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Total EALs Issued", value: EAL_BATCHES.reduce((a, b) => a + b.qty, 0).toLocaleString("en-IN"), color: "#1a6b4a" },
          { label: "EALs Scanned / Used", value: EAL_BATCHES.reduce((a, b) => a + b.scanned, 0).toLocaleString("en-IN"), color: "#2E75B6" },
          { label: "Active Permits", value: PERMITS_ALL.filter(p => p.status === "active" || p.status === "in_transit").length, color: "#7B2D8B" },
          { label: "Delayed / Expired", value: PERMITS_ALL.filter(p => p.status === "delayed" || p.status === "expired").length, color: "#DC2626" },
        ].map(k => (
          <div key={k.label} style={{ background: "#fff", borderRadius: 12, padding: "14px 16px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", borderTop: `3px solid ${k.color}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: k.color }}>{k.value}</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
        {["eal", "permits"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "7px 16px", borderRadius: 8, border: "1px solid #D1D5DB", fontSize: 12, cursor: "pointer", background: tab === t ? "#1a6b4a" : "#fff", color: tab === t ? "#fff" : "#374151", fontWeight: tab === t ? 600 : 400 }}>
            {t === "eal" ? "🏷️ EAL Batch Registry" : "📋 Permit / e-TP Registry"}
          </button>
        ))}
      </div>

      {tab === "eal" && (
        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                {["Batch ID", "Manufacturer", "Brand / Size", "Qty Issued", "Scanned", "Remaining", "Utilisation", "Status"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#6B7280", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {EAL_BATCHES.map(b => {
                const util = Math.round((b.scanned / b.qty) * 100);
                const sc = STATUS_CONFIG[b.status] || STATUS_CONFIG.active;
                return (
                  <tr key={b.batch} style={{ borderBottom: "1px solid #F9FAFB" }}>
                    <td style={{ padding: "12px 14px", fontFamily: "monospace", fontWeight: 600, color: "#1a6b4a" }}>{b.batch}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <div style={{ fontWeight: 600, color: "#1F2937", fontSize: 11 }}>{b.manufacturer}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>Issued: {b.issued}</div>
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <div style={{ fontWeight: 600 }}>{b.brand}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>{b.size}</div>
                    </td>
                    <td style={{ padding: "12px 14px", fontWeight: 600 }}>{b.qty.toLocaleString("en-IN")}</td>
                    <td style={{ padding: "12px 14px", color: "#059669", fontWeight: 600 }}>{b.scanned.toLocaleString("en-IN")}</td>
                    <td style={{ padding: "12px 14px", color: b.remaining === 0 ? "#9CA3AF" : "#374151", fontWeight: 600 }}>{b.remaining.toLocaleString("en-IN")}</td>
                    <td style={{ padding: "12px 14px", minWidth: 140 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{ flex: 1, height: 6, background: "#F3F4F6", borderRadius: 3 }}>
                          <div style={{ height: "100%", width: `${util}%`, background: util >= 90 ? "#059669" : util >= 60 ? "#2E75B6" : "#D97706", borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, minWidth: 32 }}>{util}%</span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ background: sc.bg, color: sc.color, fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 10 }}>{sc.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {tab === "permits" && (
        <div style={{ display: "grid", gridTemplateColumns: selectedPermit ? "1fr 380px" : "1fr", gap: 16 }}>
          <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                  {["Permit No.", "Type", "Origin → Destination", "Brand / SKU", "Qty", "Progress", "Expires", "Status"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#6B7280", fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PERMITS_ALL.map(p => {
                  const sc = STATUS_CONFIG[p.status] || STATUS_CONFIG.active;
                  return (
                    <tr key={p.id} onClick={() => setSelectedPermit(selectedPermit === p.id ? null : p.id)}
                      style={{ borderBottom: "1px solid #F9FAFB", cursor: "pointer", background: selectedPermit === p.id ? "#F0FDF4" : "transparent", transition: "background 0.15s" }}>
                      <td style={{ padding: "10px 14px", fontFamily: "monospace", color: "#1a6b4a", fontWeight: 600 }}>{p.id}</td>
                      <td style={{ padding: "10px 14px" }}><span style={{ background: "#F3F4F6", color: "#374151", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>{p.type}</span></td>
                      <td style={{ padding: "10px 14px", fontSize: 11 }}>
                        <div style={{ color: "#374151" }}>{p.from}</div>
                        <div style={{ color: "#1a6b4a", fontWeight: 600 }}>→ {p.to}</div>
                      </td>
                      <td style={{ padding: "10px 14px", fontSize: 11 }}>{p.brand}</td>
                      <td style={{ padding: "10px 14px", fontWeight: 600 }}>{p.qty.toLocaleString()}</td>
                      <td style={{ padding: "10px 14px", minWidth: 120 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div style={{ flex: 1, height: 5, background: "#F3F4F6", borderRadius: 2 }}>
                            <div style={{ height: "100%", width: `${p.progress}%`, background: p.status === "delayed" ? "#DC2626" : "#1a6b4a", borderRadius: 2 }} />
                          </div>
                          <span style={{ fontSize: 10 }}>{p.progress}%</span>
                        </div>
                      </td>
                      <td style={{ padding: "10px 14px", color: p.status === "delayed" || p.status === "expired" ? "#DC2626" : "#6B7280", fontSize: 11 }}>{p.expires}</td>
                      <td style={{ padding: "10px 14px" }}>
                        <span style={{ background: sc.bg, color: sc.color, fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 10 }}>{sc.label}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {selectedPermit && sp && (
            <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1F3864" }}>Permit Detail</div>
                <button onClick={() => setSelectedPermit(null)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#9CA3AF" }}>×</button>
              </div>
              <div style={{ fontFamily: "monospace", fontSize: 16, fontWeight: 700, color: "#1a6b4a", marginBottom: 12 }}>{sp.id}</div>
              {[["Type", sp.type], ["Origin", sp.from], ["Destination", sp.to], ["Brand / SKU", sp.brand], ["Quantity", sp.qty.toLocaleString()], ["Issued By", sp.officer], ["Issue Date", sp.issued], ["Expiry Date", sp.expires], ["Delivery Progress", `${sp.progress}%`]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #F9FAFB" }}>
                  <span style={{ fontSize: 11, color: "#6B7280" }}>{k}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{v}</span>
                </div>
              ))}
              <div style={{ marginTop: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#1F3864", marginBottom: 6 }}>Delivery Progress</div>
                <div style={{ height: 10, background: "#F3F4F6", borderRadius: 5 }}>
                  <div style={{ height: "100%", width: `${sp.progress}%`, background: sp.status === "delayed" ? "#DC2626" : "#1a6b4a", borderRadius: 5, transition: "width 0.5s" }} />
                </div>
              </div>
              {sp.status === "delayed" && (
                <div style={{ marginTop: 12, background: "#FEF2F2", borderRadius: 8, padding: "10px 12px", fontSize: 11, color: "#DC2626" }}>
                  ⚠️ This permit is past its expiry date. Enforcement action may be required.
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
