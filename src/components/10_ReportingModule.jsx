import { useState } from "react";

const REPORT_CATALOG = [
  {
    category: "Operational",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>,
    color: "#0759d6",
    reports: [
      { id: "RP-OPS-001", name: "Daily Stock Position", desc: "Current stock levels at every node across the supply chain", params: ["date", "zone", "district"], format: ["PDF", "Excel"] },
      { id: "RP-OPS-002", name: "Daily Movement Summary", desc: "All scan events grouped by source, district, and scanner type", params: ["date", "source"], format: ["PDF", "Excel", "CSV"] },
      { id: "RP-OPS-003", name: "Stale Inventory Report", desc: "Bottles with no movement beyond configurable threshold", params: ["threshold_days", "district"], format: ["Excel", "CSV"] },
      { id: "RP-OPS-004", name: "Permit Status Report", desc: "All active, expired, and pending permits with delivery status", params: ["date_range", "status"], format: ["PDF", "Excel"] },
    ],
  },
  {
    category: "Compliance",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>,
    color: "#e51624",
    reports: [
      { id: "RP-CMP-001", name: "Diversion Report", desc: "All location-mismatch and route-deviation incidents", params: ["date_range", "district", "severity"], format: ["PDF", "Excel"] },
      { id: "RP-CMP-002", name: "Counterfeit Alert Report", desc: "Already-sold and record-not-found flags with bottle details", params: ["date_range"], format: ["PDF", "Excel"] },
      { id: "RP-CMP-003", name: "Permit Breach Report", desc: "Permits delivered late, on wrong route, or expired", params: ["date_range", "district"], format: ["PDF", "Excel"] },
      { id: "RP-CMP-004", name: "Violation Summary", desc: "Aggregated compliance violations by type, district, and severity", params: ["date_range", "zone"], format: ["PDF"] },
    ],
  },
  {
    category: "Executive",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><line x1="9" y1="22" x2="9" y2="16" /><line x1="15" y1="22" x2="15" y2="16" /><line x1="9" y1="16" x2="15" y2="16" /><path d="M8 6h8" /><path d="M8 10h8" /></svg>,
    color: "#f5820b",
    reports: [
      { id: "RP-EXE-001", name: "Monthly Revenue Summary", desc: "Revenue by district, brand, and category with MoM comparison", params: ["month", "year"], format: ["PDF", "Excel"] },
      { id: "RP-EXE-002", name: "Brand Performance Report", desc: "Brand-wise sales velocity, growth, market share, and trends", params: ["date_range", "category"], format: ["PDF", "Excel"] },
      { id: "RP-EXE-003", name: "District Performance Report", desc: "District-level revenue, stock, compliance, and retailer metrics", params: ["date_range", "district"], format: ["PDF", "Excel"] },
      { id: "RP-EXE-004", name: "Retailer Ranking Report", desc: "Full retailer performance rankings with compliance scores", params: ["date_range", "district", "tier"], format: ["PDF", "Excel"] },
    ],
  },
];

const SCHEDULED = [
  { name: "Daily Stock Position", freq: "Daily 07:00 AM", recipients: "commissioner@upexcise.gov.in", status: "active", lastRun: "Today 07:00 AM" },
  { name: "Monthly Revenue Summary", freq: "1st of Month 08:00 AM", recipients: "all-officers@upexcise.gov.in", status: "active", lastRun: "01 Jun 2026" },
  { name: "Violation Summary", freq: "Daily 09:00 AM", recipients: "enforcement@upexcise.gov.in", status: "active", lastRun: "Today 09:00 AM" },
  { name: "Stale Inventory Report", freq: "Every Monday 08:00 AM", recipients: "warehouse-team@upexcise.gov.in", status: "paused", lastRun: "09 Jun 2026" },
];

const RECENT_RUNS = [
  { name: "Daily Stock Position", generatedAt: "Today 07:00 AM", format: "PDF", size: "1.2 MB", status: "ready" },
  { name: "Violation Summary", generatedAt: "Today 09:00 AM", format: "Excel", size: "842 KB", status: "ready" },
  { name: "Brand Performance Report", generatedAt: "Yesterday 06:30 PM", format: "PDF", size: "3.4 MB", status: "ready" },
  { name: "District Performance Report", generatedAt: "Yesterday 05:00 PM", format: "Excel", size: "1.8 MB", status: "ready" },
];

export default function ReportingModule() {
  const [tab, setTab] = useState("catalog");
  const [selected, setSelected] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  function handleGenerate() {
    setGenerating(true);
    setTimeout(() => { setGenerating(false); setGenerated(true); }, 1800);
  }

  const selReport = REPORT_CATALOG.flatMap(c => c.reports).find(r => r.id === selected);

  return (
    <div style={{ fontFamily: "'Segoe UI',sans-serif", background: "#f0f4f9", minHeight: "100vh", padding: "28px", color: "#08265f" }}>
      {/* Header */}
      <div style={{ marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#f5820b", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>Reports & Exports</div>
          <h1 style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "800", color: "#071d4b" }}>Reporting Module</h1>
        </div>
        <div style={{ display: "flex", background: "#edf3f9", borderRadius: "5px", padding: "3px", border: "1px solid #dce4ef" }}>
          {["catalog", "scheduled", "history"].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "5px",
                fontSize: "12px",
                cursor: "pointer",
                background: tab === t ? "#031e49" : "transparent",
                color: tab === t ? "#fff" : "#52617a",
                fontWeight: "700",
                transition: "all 0.15s"
              }}
            >
              {t === "catalog" ? "Catalog" : t === "scheduled" ? "Scheduled Tasks" : "Download History"}
            </button>
          ))}
        </div>
      </div>

      {tab === "catalog" && (
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 380px" : "1fr", gap: "24px" }}>
          {/* Catalog Left */}
          <div>
            {REPORT_CATALOG.map(cat => (
              <div key={cat.category} style={{ marginBottom: "24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                  <span style={{ color: cat.color }}>{cat.icon}</span>
                  <div style={{ fontSize: "14px", fontWeight: "800", color: cat.color, textTransform: "uppercase", letterSpacing: "0.5px" }}>{cat.category} Reports</div>
                  <div style={{ height: "1px", flex: 1, background: "#dce4ef", marginLeft: "10px" }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  {cat.reports.map(r => (
                    <div
                      key={r.id}
                      className="theme-card"
                      onClick={() => { setSelected(r.id); setGenerated(false); }}
                      style={{
                        background: "#fff",
                        border: selected === r.id ? `2px solid ${cat.color}` : "1px solid #dce4ef",
                        borderRadius: "7px",
                        padding: "16px",
                        cursor: "pointer",
                        boxShadow: "0 1px 3px rgba(28, 55, 90, .04)",
                        transition: "all 0.15s"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                        <div style={{ fontSize: "13.5px", fontWeight: "700", color: "#071d4b" }}>{r.name}</div>
                        <span style={{ fontSize: "9.5px", background: cat.color + "15", color: cat.color, padding: "2px 6px", borderRadius: "4px", fontWeight: "800", border: `1px solid ${cat.color}15` }}>{r.id}</span>
                      </div>
                      <div style={{ fontSize: "12px", color: "#435477", marginBottom: "12px", lineHeight: "1.4" }}>{r.desc}</div>
                      <div style={{ display: "flex", gap: "4px" }}>
                        {r.format.map(f => (
                          <span key={f} style={{ fontSize: "9.5px", background: "#edf3f9", color: "#435477", padding: "2px 6px", borderRadius: "4px", fontWeight: "700" }}>{f}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Configuration Right */}
          {selected && selReport && (
            <div className="theme-card" style={{
              background: "#fff",
              borderRadius: "7px",
              border: "1px solid #dce4ef",
              padding: "20px",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
              alignSelf: "start"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <div style={{ fontSize: "14px", fontWeight: "800", color: "#071d4b" }}>Configure Report</div>
                <button onClick={() => { setSelected(null); setGenerated(false); }} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#435477", padding: "4px" }}>×</button>
              </div>
              <div style={{ fontSize: "14px", fontWeight: "700", color: "#08265f", marginBottom: "4px" }}>{selReport.name}</div>
              <div style={{ fontSize: "12px", color: "#435477", marginBottom: "20px" }}>{selReport.desc}</div>

              {selReport.params.includes("date_range") && (
                <div style={{ marginBottom: "14px" }}>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: "700", color: "#08265f", marginBottom: "6px" }}>Date Range</label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    <input type="date" defaultValue="2026-06-01" style={{ border: "1px solid #dce4ef", borderRadius: "5px", padding: "8px 10px", fontSize: "12px", outline: "none", fontFamily: "inherit" }} />
                    <input type="date" defaultValue="2026-06-13" style={{ border: "1px solid #dce4ef", borderRadius: "5px", padding: "8px 10px", fontSize: "12px", outline: "none", fontFamily: "inherit" }} />
                  </div>
                </div>
              )}
              {selReport.params.includes("date") && (
                <div style={{ marginBottom: "14px" }}>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: "700", color: "#08265f", marginBottom: "6px" }}>Selected Date</label>
                  <input type="date" defaultValue="2026-06-13" style={{ width: "100%", border: "1px solid #dce4ef", borderRadius: "5px", padding: "8px 10px", fontSize: "12px", outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
                </div>
              )}
              {selReport.params.includes("district") && (
                <div style={{ marginBottom: "14px" }}>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: "700", color: "#08265f", marginBottom: "6px" }}>District Node</label>
                  <select style={{ width: "100%", border: "1px solid #dce4ef", borderRadius: "5px", padding: "8px 10px", fontSize: "12px", outline: "none", background: "#fff", fontFamily: "inherit" }}>
                    <option>All Districts</option>
                    {["Lucknow", "Kanpur", "Agra", "Varanasi", "Meerut"].map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
              )}
              
              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "11px", fontWeight: "700", color: "#08265f", marginBottom: "6px" }}>Export Format</label>
                <div style={{ display: "flex", gap: "16px" }}>
                  {selReport.format.map(f => (
                    <label key={f} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#435477", fontWeight: "600", cursor: "pointer" }}>
                      <input type="radio" name="format" defaultChecked={f === selReport.format[0]} style={{ accentColor: "#031e49" }} /> {f}
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={generating}
                style={{
                  width: "100%",
                  background: generating ? "#52617a" : "#031e49",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  padding: "12px",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: generating ? "not-allowed" : "pointer",
                  transition: "background 0.15s"
                }}
              >
                {generating ? "⏳ Compiling dataset..." : "▶ Generate Secure Export"}
              </button>

              {generated && (
                <div style={{ marginTop: "14px", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "5px", padding: "12px" }}>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: "#009d57" }}>✓ Dataset Compiled</div>
                  <div style={{ fontSize: "11px", color: "#435477", marginTop: "2px" }}>Authorized download ready.</div>
                  <button style={{ marginTop: "10px", width: "100%", background: "#009d57", color: "#fff", border: "none", borderRadius: "5px", padding: "8px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}>
                    ⬇ Download File
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === "scheduled" && (
        <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
            <thead>
              <tr style={{ background: "#f0f4f9", borderBottom: "1px solid #dce4ef" }}>
                {["Report Dispatch Name", "Frequency Period", "Recipients List", "Last Dispatch", "Status", "Actions"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "14px 16px", color: "#435477", fontWeight: "700", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SCHEDULED.map((s, idx) => (
                <tr key={idx} style={{ borderBottom: idx < SCHEDULED.length - 1 ? "1px solid #edf3f9" : "none" }}>
                  <td style={{ padding: "16px", fontWeight: "700", color: "#071d4b" }}>{s.name}</td>
                  <td style={{ padding: "16px", color: "#08265f", fontWeight: "600" }}>{s.freq}</td>
                  <td style={{ padding: "16px", color: "#435477", fontFamily: "monospace", fontSize: "11.5px" }}>{s.recipients}</td>
                  <td style={{ padding: "16px", color: "#435477" }}>{s.lastRun}</td>
                  <td style={{ padding: "16px" }}>
                    <span style={{
                      background: s.status === "active" ? "#F0FDF4" : "#edf3f9",
                      color: s.status === "active" ? "#009d57" : "#52617a",
                      fontSize: "11px",
                      fontWeight: "800",
                      padding: "3px 8px",
                      borderRadius: "7px",
                      border: `1px solid ${s.status === "active" ? "#DCFCE7" : "#dce4ef"}`
                    }}>
                      {s.status.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ padding: "16px" }}>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button style={{ background: "#fff", border: "1px solid #dce4ef", borderRadius: "5px", padding: "4px 8px", fontSize: "11px", fontWeight: "700", cursor: "pointer", color: "#08265f" }}>Configure</button>
                      <button style={{
                        background: "#fff",
                        border: `1px solid ${s.status === "active" ? "#FCA5A5" : "#A7F3D0"}`,
                        borderRadius: "5px",
                        padding: "4px 8px",
                        fontSize: "11px",
                        fontWeight: "700",
                        cursor: "pointer",
                        color: s.status === "active" ? "#e51624" : "#009d57"
                      }}>
                        {s.status === "active" ? "Pause" : "Resume"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "history" && (
        <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
            <thead>
              <tr style={{ background: "#f0f4f9", borderBottom: "1px solid #dce4ef" }}>
                {["Report Dataset Name", "Generation Timestamp", "Dataset Format", "File Volume", "Audit Log Status", "Export Action"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "14px 16px", color: "#435477", fontWeight: "700", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT_RUNS.map((r, idx) => (
                <tr key={idx} style={{ borderBottom: idx < RECENT_RUNS.length - 1 ? "1px solid #edf3f9" : "none" }}>
                  <td style={{ padding: "16px", fontWeight: "700", color: "#071d4b" }}>{r.name}</td>
                  <td style={{ padding: "16px", color: "#435477" }}>{r.generatedAt}</td>
                  <td style={{ padding: "16px" }}>
                    <span style={{
                      background: r.format === "PDF" ? "#FEF2F2" : "#EFF6FF",
                      color: r.format === "PDF" ? "#e51624" : "#0759d6",
                      border: `1px solid ${r.format === "PDF" ? "#FEE2E2" : "#DBEAFE"}`,
                      fontSize: "10px",
                      fontWeight: "800",
                      padding: "2px 6px",
                      borderRadius: "4px"
                    }}>
                      {r.format}
                    </span>
                  </td>
                  <td style={{ padding: "16px", color: "#435477", fontWeight: "600" }}>{r.size}</td>
                  <td style={{ padding: "16px" }}>
                    <span style={{ background: "#F0FDF4", color: "#009d57", fontSize: "10px", fontWeight: "800", padding: "2px 6px", borderRadius: "4px", border: "1px solid #DCFCE7" }}>SECURELY GENERATED</span>
                  </td>
                  <td style={{ padding: "16px" }}>
                    <button style={{ background: "#073478", color: "#fff", border: "none", borderRadius: "5px", padding: "6px 12px", fontSize: "11px", fontWeight: "700", cursor: "pointer" }}>⬇ Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
