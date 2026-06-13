import { useState } from "react";

const DISTRICTS = [
  { name: "Lucknow", zone: "Central", revenue: 18.4, bottles: 48200, retailers: 284, compliance: 91, change: +3.2, top: "Royal Stag", cat: "IMFL" },
  { name: "Kanpur", zone: "Central", revenue: 15.8, bottles: 41800, retailers: 248, compliance: 87, change: -0.8, top: "Officer's Choice", cat: "IMFL" },
  { name: "Agra", zone: "Western", revenue: 13.2, bottles: 37600, retailers: 210, compliance: 84, change: +4.1, top: "McDowell's", cat: "IMFL" },
  { name: "Varanasi", zone: "Eastern", revenue: 11.6, bottles: 29400, retailers: 192, compliance: 89, change: +1.5, top: "Officer's Choice", cat: "IMFL" },
  { name: "Meerut", zone: "Western", revenue: 9.8, bottles: 26100, retailers: 178, compliance: 76, change: -2.3, top: "Kingfisher", cat: "Beer" },
  { name: "Prayagraj", zone: "Central", revenue: 8.9, bottles: 22800, retailers: 164, compliance: 82, change: +0.9, top: "Haywards", cat: "Beer" },
  { name: "Gorakhpur", zone: "Eastern", revenue: 7.4, bottles: 19200, retailers: 148, compliance: 78, change: -1.4, top: "McDowell's", cat: "IMFL" },
  { name: "Aligarh", zone: "Western", revenue: 6.8, bottles: 17400, retailers: 132, compliance: 71, change: -3.8, top: "Officer's Choice", cat: "IMFL" },
];

const CATEGORIES = [
  { name: "IMFL Whisky", pct: 42, color: "#0759d6" },
  { name: "Beer", pct: 28, color: "#f5820b" },
  { name: "IMFL Vodka", pct: 14, color: "#0759d6" },
  { name: "Country Liquor", pct: 10, color: "#f5820b" },
  { name: "IFL", pct: 6, color: "#e51624" },
];

const MONTHLY = {
  Lucknow: [14.2, 15.1, 15.8, 16.4, 17.2, 18.4],
  Kanpur: [16.2, 15.8, 15.4, 16.1, 16.0, 15.8],
  Agra: [10.4, 11.2, 11.8, 12.1, 12.8, 13.2],
  Varanasi: [10.8, 11.0, 11.2, 11.4, 11.5, 11.6],
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

// Helper to generate smooth bezier path for SVG line
function getBezierPath(points) {
  if (points.length === 0) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cpX1 = p0.x + (p1.x - p0.x) / 2;
    const cpY1 = p0.y;
    const cpX2 = p0.x + (p1.x - p0.x) / 2;
    const cpY2 = p1.y;
    d += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function DistrictAnalyticsDashboard() {
  const [selected, setSelected] = useState("Lucknow");
  const [zone, setZone] = useState("All");

  const filtered = zone === "All" ? DISTRICTS : DISTRICTS.filter(d => d.zone === zone);
  const selData = DISTRICTS.find(d => d.name === selected) || DISTRICTS[0];
  const trend = MONTHLY[selected] || MONTHLY["Lucknow"];
  const maxT = Math.max(...trend);

  return (
    <div style={{ fontFamily: "'Segoe UI',sans-serif", background: "#f0f4f9", minHeight: "100vh", padding: "28px", color: "#08265f" }}>
      {/* Header */}
      <div style={{ marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#f5820b", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>District Intelligence</div>
          <h1 style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "800", color: "#071d4b" }}>District Analytics Dashboard</h1>
        </div>
        <div style={{ display: "flex", background: "#edf3f9", borderRadius: "5px", padding: "3px", border: "1px solid #dce4ef" }}>
          {["All", "Central", "Western", "Eastern"].map(z => (
            <button
              key={z}
              onClick={() => setZone(z)}
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "5px",
                fontSize: "12px",
                cursor: "pointer",
                background: zone === z ? "#031e49" : "transparent",
                color: zone === z ? "#fff" : "#52617a",
                fontWeight: "700",
                transition: "all 0.15s"
              }}
            >
              {z} Zone
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "24px" }}>
        {/* District Cards Grid */}
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
            {filtered.map((d, idx) => {
              const isSelected = selected === d.name;
              return (
                <div
                  key={d.name}
                  className={`theme-metric-card ${idx === 0 ? "theme-metric-card-primary" : ""}`}
                  onClick={() => setSelected(d.name)}
                  style={{
                    background: "#fff",
                    borderRadius: "7px",
                    padding: "20px",
                    boxShadow: "0 1px 3px rgba(28, 55, 90, .04)",
                    cursor: "pointer",
                    border: isSelected ? "2px solid #f5820b" : "1px solid #dce4ef",
                    position: "relative",
                    transition: "all 0.15s"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                    <div>
                      <div className="theme-metric-label" style={{ fontSize: "15px", fontWeight: "800", color: "#071d4b" }}>{d.name.toUpperCase()}</div>
                      <div className="theme-metric-sub" style={{ fontSize: "11px", color: "#435477", marginTop: "2px", fontWeight: "600" }}>{d.zone} Zone Node</div>
                    </div>
                    <span style={{
                      fontSize: "11px",
                      fontWeight: "800",
                      color: d.change >= 0 ? "#009d57" : "#e51624",
                      background: d.change >= 0 ? "#EFF6FF" : "#FEF2F2",
                      padding: "2px 8px",
                      borderRadius: "7px"
                    }}>
                      {d.change >= 0 ? "▲" : "▼"} {Math.abs(d.change)}%
                    </span>
                  </div>
                  <div className="theme-metric-value" style={{ fontSize: "24px", fontWeight: "800", color: "#0759d6", fontFamily: "'Segoe UI', sans-serif" }}>₹{d.revenue} Cr</div>
                  
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px", marginTop: "12px" }}>
                    {[
                      ["BOTLES SOLD", d.bottles.toLocaleString("en-IN")],
                      ["SHOPS", d.retailers],
                      ["COMPLIANCE", `${d.compliance}%`]
                    ].map(([k, v]) => (
                      <div key={k} style={{ background: "#f0f4f9", border: "1px solid #dce4ef", borderRadius: "5px", padding: "6px 8px" }}>
                        <div style={{ fontSize: "8px", color: "#435477", fontWeight: "800" }}>{k}</div>
                        <div style={{ fontSize: "11px", fontWeight: "700", color: "#08265f", marginTop: "2px" }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: "12px", fontSize: "11px", color: "#435477" }}>
                    Registry Top SKU: <span style={{ fontWeight: "700", color: "#071d4b" }}>{d.top}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Category Breakdown */}
          <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
            <div style={{ fontSize: "13px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Excise Category Revenue Share (State Level)</div>
            <div style={{ display: "flex", gap: "16px", marginBottom: "14px", flexWrap: "wrap" }}>
              {CATEGORIES.map(c => (
                <div key={c.name} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ width: "10px", height: "10px", borderRadius: "3px", background: c.color }} />
                  <span style={{ fontSize: "11.5px", color: "#435477", fontWeight: "700" }}>{c.name} ({c.pct}%)</span>
                </div>
              ))}
            </div>
            <div style={{ height: "16px", borderRadius: "5px", overflow: "hidden", display: "flex", background: "#edf3f9" }}>
              {CATEGORIES.map(c => (
                <div key={c.name} style={{ width: `${c.pct}%`, background: c.color }} />
              ))}
            </div>
          </div>
        </div>

        {/* District Detail Panel */}
        {selData && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
              <div style={{ fontSize: "14px", fontWeight: "800", color: "#071d4b", marginBottom: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                {selData.name} Registry Node Details
              </div>
              {[
                ["Revenue MTD Scope", `₹${selData.revenue} Cr`],
                ["Bottles Sold Registry", selData.bottles.toLocaleString("en-IN")],
                ["Active Retail Licenses", selData.retailers],
                ["District Compliance Rating", `${selData.compliance}%`],
                ["Top Brand Registry", selData.top],
                ["Primary Category scope", selData.cat],
                ["Month-Over-Month Growth", `${selData.change >= 0 ? "+" : ""}${selData.change}%`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #edf3f9" }}>
                  <span style={{ fontSize: "12px", color: "#435477", fontWeight: "500" }}>{k}</span>
                  <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#08265f" }}>{v}</span>
                </div>
              ))}
            </div>

            {/* Revenue Trend - Smooth Bezier curved area chart */}
            <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
              <div style={{ fontSize: "12px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "12px" }}>Monthly Revenue Trend (₹ Cr)</div>
              <svg viewBox="0 0 280 88" style={{ width: "100%", overflow: "visible" }}>
                <defs>
                  <linearGradient id="districtTrendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff7100" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#ff7100" stopOpacity="0.00" />
                  </linearGradient>
                </defs>
                {/* Horizontal dotted grid line */}
                <line x1="10" y1="35" x2="270" y2="35" stroke="#dce4ef" strokeWidth="0.8" strokeDasharray="3 3" />
                
                {trend.map((v, i) => {
                  const x = (i / (trend.length - 1)) * 260 + 10;
                  return <text key={i} x={x} y="85" fontSize="8" fill="#52617a" textAnchor="middle" fontWeight="700">{MONTHS[i]}</text>;
                })}

                {(() => {
                  const points = trend.map((v, i) => {
                    const x = (i / (trend.length - 1)) * 260 + 10;
                    // Map values into Y coordinates (55 to 10)
                    const y = 55 - ((v - 5) / (maxT - 3)) * 42;
                    return { x, y };
                  });

                  const lineD = getBezierPath(points);
                  const areaD = `${lineD} L ${points[points.length - 1].x} 55 L ${points[0].x} 55 Z`;

                  return (
                    <g>
                      <path d={areaD} fill="url(#districtTrendGrad)" />
                      <path d={lineD} fill="none" stroke="#ff7100" strokeWidth="2" strokeLinecap="round" />
                      {points.map((pt, i) => (
                        <circle key={i} cx={pt.x} cy={pt.y} r="2.5" fill="#fff" stroke="#ff7100" strokeWidth="2" />
                      ))}
                    </g>
                  );
                })()}
              </svg>
            </div>

            {/* Compliance Progress Meter */}
            <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
              <div style={{ fontSize: "12px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>Compliance Health score</div>
              <div style={{ fontSize: "36px", fontWeight: "850", color: selData.compliance >= 85 ? "#009d57" : selData.compliance >= 70 ? "#f5820b" : "#e51624", fontFamily: "'Segoe UI', sans-serif" }}>{selData.compliance}%</div>
              
              <div style={{ height: "8px", background: "#edf3f9", borderRadius: "4px", marginTop: "10px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${selData.compliance}%`, background: selData.compliance >= 85 ? "#009d57" : selData.compliance >= 70 ? "#f5820b" : "#e51624", borderRadius: "4px" }} />
              </div>
              <div style={{ fontSize: "11px", color: "#435477", fontWeight: "600", marginTop: "10px", lineHeight: "1.3" }}>
                {selData.compliance >= 85 ? "✓ Excellent. Node is fully matching all transport logs." : selData.compliance >= 70 ? "⚠ Attention. Route deviations detected in 4 cases." : "🚨 Low Compliance. Security audit recommended immediately."}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
