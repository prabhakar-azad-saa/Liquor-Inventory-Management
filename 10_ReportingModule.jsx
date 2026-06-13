import { useState } from "react";

const REPORT_CATALOG = [
  {
    category: "Operational",
    icon: "⚙️",
    color: "#2E75B6",
    reports: [
      { id: "RP-OPS-001", name: "Daily Stock Position", desc: "Current stock levels at every node across the supply chain", params: ["date", "zone", "district"], format: ["PDF", "Excel"] },
      { id: "RP-OPS-002", name: "Daily Movement Summary", desc: "All scan events grouped by source, district, and scanner type", params: ["date", "source"], format: ["PDF", "Excel", "CSV"] },
      { id: "RP-OPS-003", name: "Stale Inventory Report", desc: "Bottles with no movement beyond configurable threshold", params: ["threshold_days", "district"], format: ["Excel", "CSV"] },
      { id: "RP-OPS-004", name: "Permit Status Report", desc: "All active, expired, and pending permits with delivery status", params: ["date_range", "status"], format: ["PDF", "Excel"] },
    ],
  },
  {
    category: "Compliance",
    icon: "🚨",
    color: "#C00000",
    reports: [
      { id: "RP-CMP-001", name: "Diversion Report", desc: "All location-mismatch and route-deviation incidents", params: ["date_range", "district", "severity"], format: ["PDF", "Excel"] },
      { id: "RP-CMP-002", name: "Counterfeit Alert Report", desc: "Already-sold and record-not-found flags with bottle details", params: ["date_range"], format: ["PDF", "Excel"] },
      { id: "RP-CMP-003", name: "Permit Breach Report", desc: "Permits delivered late, on wrong route, or expired", params: ["date_range", "district"], format: ["PDF", "Excel"] },
      { id: "RP-CMP-004", name: "Violation Summary", desc: "Aggregated compliance violations by type, district, and severity", params: ["date_range", "zone"], format: ["PDF"] },
    ],
  },
  {
    category: "Executive",
    icon: "📊",
    color: "#7B2D8B",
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
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif", background: "#F5F7FA", minHeight: "100vh", padding: 20 }}>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 11, color: "#7B2D8B", letterSpacing: 2, textTransform: "uppercase" }}>Reports & Exports</div>
          <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, color: "#1F3864" }}>Reporting Module</h1>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["catalog", "scheduled", "history"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid #D1D5DB", fontSize: 12, cursor: "pointer", background: tab === t ? "#7B2D8B" : "#fff", color: tab === t ? "#fff" : "#374151", fontWeight: tab === t ? 600 : 400 }}>
              {t === "catalog" ? "📋 Report Catalog" : t === "scheduled" ? "🕐 Scheduled" : "📁 History"}
            </button>
          ))}
        </div>
      </div>

      {tab === "catalog" && (
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 360px" : "1fr", gap: 16 }}>
          <div>
            {REPORT_CATALOG.map(cat => (
              <div key={cat.category} style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: 18 }}>{cat.icon}</span>
                  <div style={{ fontSize: 14, fontWeight: 700, color: cat.color }}>{cat.category} Reports</div>
                  <div style={{ height: 1, flex: 1, background: cat.color + "33" }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {cat.reports.map(r => (
                    <div key={r.id} onClick={() => { setSelected(r.id); setGenerated(false); }}
                      style={{ background: "#fff", borderRadius: 10, padding: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", cursor: "pointer", border: selected === r.id ? `2px solid ${cat.color}` : "2px solid transparent", transition: "all 0.15s" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#1F3864" }}>{r.name}</div>
                        <span style={{ fontSize: 9, background: cat.color + "22", color: cat.color, padding: "2px 6px", borderRadius: 4, fontWeight: 600 }}>{r.id}</span>
                      </div>
                      <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 8, lineHeight: 1.5 }}>{r.desc}</div>
                      <div style={{ display: "flex", gap: 4 }}>
                        {r.format.map(f => (
                          <span key={f} style={{ fontSize: 9, background: "#F3F4F6", color: "#374151", padding: "2px 6px", borderRadius: 4, fontWeight: 600 }}>{f}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {selected && selReport && (
            <div style={{ background: "#fff", borderRadius: 12, padding: 18, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", height: "fit-content" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1F3864" }}>Generate Report</div>
                <button onClick={() => { setSelected(null); setGenerated(false); }} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#9CA3AF" }}>×</button>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 4 }}>{selReport.name}</div>
              <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 14 }}>{selReport.desc}</div>

              {selReport.params.includes("date_range") && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Date Range</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                    <input type="date" defaultValue="2026-06-01" style={{ border: "1px solid #D1D5DB", borderRadius: 6, padding: "6px 8px", fontSize: 11 }} />
                    <input type="date" defaultValue="2026-06-13" style={{ border: "1px solid #D1D5DB", borderRadius: 6, padding: "6px 8px", fontSize: 11 }} />
                  </div>
                </div>
              )}
              {selReport.params.includes("date") && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Date</div>
                  <input type="date" defaultValue="2026-06-13" style={{ width: "100%", border: "1px solid #D1D5DB", borderRadius: 6, padding: "6px 8px", fontSize: 11, boxSizing: "border-box" }} />
                </div>
              )}
              {selReport.params.includes("district") && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 4 }}>District</div>
                  <select style={{ width: "100%", border: "1px solid #D1D5DB", borderRadius: 6, padding: "6px 8px", fontSize: 11 }}>
                    <option>All Districts</option>
                    {["Lucknow", "Kanpur", "Agra", "Varanasi", "Meerut"].map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
              )}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Export Format</div>
                <div style={{ display: "flex", gap: 6 }}>
                  {selReport.format.map(f => (
                    <label key={f} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, cursor: "pointer" }}>
                      <input type="radio" name="format" defaultChecked={f === selReport.format[0]} /> {f}
                    </label>
                  ))}
                </div>
              </div>

              <button onClick={handleGenerate} disabled={generating}
                style={{ width: "100%", background: generating ? "#9CA3AF" : "#7B2D8B", color: "#fff", border: "none", borderRadius: 8, padding: "10px", fontSize: 13, fontWeight: 600, cursor: generating ? "not-allowed" : "pointer" }}>
                {generating ? "⏳ Generating..." : "▶ Generate Report"}
              </button>

              {generated && (
                <div style={{ marginTop: 10, background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#059669" }}>✅ Report Ready</div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>Click to download your report</div>
                  <button style={{ marginTop: 8, background: "#059669", color: "#fff", border: "none", borderRadius: 6, padding: "6px 14px", fontSize: 11, cursor: "pointer" }}>
                    ⬇ Download
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === "scheduled" && (
        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                {["Report Name", "Frequency", "Recipients", "Last Run", "Status", "Actions"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#6B7280", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SCHEDULED.map((s, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #F9FAFB" }}>
                  <td style={{ padding: "12px 14px", fontWeight: 600, color: "#1F2937" }}>{s.name}</td>
                  <td style={{ padding: "12px 14px", color: "#4B5563" }}>{s.freq}</td>
                  <td style={{ padding: "12px 14px", color: "#6B7280", fontSize: 11 }}>{s.recipients}</td>
                  <td style={{ padding: "12px 14px", color: "#6B7280" }}>{s.lastRun}</td>
                  <td style={{ padding: "12px 14px" }}>
                    <span style={{ background: s.status === "active" ? "#F0FDF4" : "#F3F4F6", color: s.status === "active" ? "#059669" : "#9CA3AF", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 10 }}>
                      {s.status.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button style={{ background: "none", border: "1px solid #D1D5DB", borderRadius: 6, padding: "3px 8px", fontSize: 10, cursor: "pointer", color: "#374151" }}>Edit</button>
                      <button style={{ background: "none", border: "1px solid #D1D5DB", borderRadius: 6, padding: "3px 8px", fontSize: 10, cursor: "pointer", color: s.status === "active" ? "#DC2626" : "#059669" }}>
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
        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                {["Report Name", "Generated At", "Format", "Size", "Status", ""].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#6B7280", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT_RUNS.map((r, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #F9FAFB" }}>
                  <td style={{ padding: "12px 14px", fontWeight: 600, color: "#1F2937" }}>{r.name}</td>
                  <td style={{ padding: "12px 14px", color: "#6B7280" }}>{r.generatedAt}</td>
                  <td style={{ padding: "12px 14px" }}>
                    <span style={{ background: r.format === "PDF" ? "#FEF2F2" : "#EFF6FF", color: r.format === "PDF" ? "#DC2626" : "#2563EB", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>
                      {r.format}
                    </span>
                  </td>
                  <td style={{ padding: "12px 14px", color: "#6B7280" }}>{r.size}</td>
                  <td style={{ padding: "12px 14px" }}>
                    <span style={{ background: "#F0FDF4", color: "#059669", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>READY</span>
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <button style={{ background: "#7B2D8B", color: "#fff", border: "none", borderRadius: 6, padding: "5px 10px", fontSize: 10, cursor: "pointer" }}>⬇ Download</button>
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
