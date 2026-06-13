import { useState } from "react";

const BRANDS = [
  { rank: 1, name: "Officer's Choice", category: "IMFL Whisky", sold: 284200, share: 18.4, trend: 4.2, premium: false },
  { rank: 2, name: "Royal Stag", category: "IMFL Whisky", sold: 241800, share: 15.7, trend: 2.8, premium: false },
  { rank: 3, name: "McDowell's No.1", category: "IMFL Whisky", sold: 218600, share: 14.2, trend: -1.1, premium: false },
  { rank: 4, name: "Kingfisher Strong", category: "Beer", sold: 196400, share: 12.8, trend: 6.4, premium: false },
  { rank: 5, name: "Magic Moments", category: "IMFL Vodka", sold: 148200, share: 9.6, trend: 1.7, premium: false },
  { rank: 6, name: "Chivas Regal 12", category: "IFL Scotch", sold: 42100, share: 2.7, trend: 8.3, premium: true },
  { rank: 7, name: "Jack Daniel's", category: "IFL Whiskey", sold: 38600, share: 2.5, trend: 5.1, premium: true },
  { rank: 8, name: "Haywards 5000", category: "Beer", sold: 172400, share: 11.2, trend: -2.8, premium: false },
  { rank: 9, name: "Johnnie Walker Black", category: "IFL Scotch", sold: 29800, share: 1.9, trend: 3.6, premium: true },
  { rank: 10, name: "Bacardi White", category: "IFL Rum", sold: 87400, share: 5.7, trend: -0.4, premium: false },
];

const DISTRICT_BRAND = {
  Lucknow: [{ brand: "Royal Stag", pct: 32 }, { brand: "Officer's Choice", pct: 28 }, { brand: "Kingfisher", pct: 18 }, { brand: "Others", pct: 22 }],
  Kanpur: [{ brand: "Officer's Choice", pct: 38 }, { brand: "McDowell's", pct: 26 }, { brand: "Haywards", pct: 20 }, { brand: "Others", pct: 16 }],
  Agra: [{ brand: "McDowell's", pct: 34 }, { brand: "Royal Stag", pct: 29 }, { brand: "Magic Moments", pct: 18 }, { brand: "Others", pct: 19 }],
};

const MONTHLY = [
  { month: "Jan", officers: 210, royal: 195, mcdowells: 200, kingfisher: 140 },
  { month: "Feb", officers: 218, royal: 202, mcdowells: 194, kingfisher: 152 },
  { month: "Mar", officers: 228, royal: 215, mcdowells: 208, kingfisher: 168 },
  { month: "Apr", officers: 235, royal: 220, mcdowells: 210, kingfisher: 175 },
  { month: "May", officers: 248, royal: 228, mcdowells: 205, kingfisher: 182 },
  { month: "Jun", officers: 262, royal: 241, mcdowells: 198, kingfisher: 196 },
];

const CAT_COLORS = { 
  "IMFL Whisky": "#2563eb", 
  "Beer": "#ea580c", 
  "IFL Scotch": "#3b82f6", 
  "IMFL Vodka": "#6366f1", 
  "IFL Whiskey": "#dc2626", 
  "IFL Rum": "#475569" 
};

const LINE_COLORS = ["#2563eb", "#3b82f6", "#ea580c", "#10b981"];
const GRADIENT_IDS = ["gradOfficers", "gradRoyal", "gradMcDowells", "gradKingfisher"];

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

export default function BrandAnalyticsDashboard() {
  const [view, setView] = useState("top10");
  const [selectedDistrict, setSelectedDistrict] = useState("Lucknow");

  const maxSold = Math.max(...BRANDS.map(b => b.sold));

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", background: "#f8fafc", minHeight: "100vh", padding: "32px", color: "#1e293b" }}>
      
      {/* Platform Dashboard Header */}
      <div style={{ marginBottom: "32px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#64748b", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>Brand Intelligence</div>
          <h1 style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.5px" }}>Brand Analytics Dashboard</h1>
        </div>
        
        {/* Modern Switcher Capsule */}
        <div style={{ display: "flex", background: "#f1f5f9", borderRadius: "10px", padding: "4px", border: "1px solid #e2e8f0" }}>
          {["top10", "trends", "district"].map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                padding: "8px 18px",
                border: "none",
                borderRadius: "8px",
                fontSize: "12.5px",
                cursor: "pointer",
                background: view === v ? "#ffffff" : "transparent",
                color: view === v ? "#0f172a" : "#64748b",
                fontWeight: "600",
                boxShadow: view === v ? "0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)" : "none",
                transition: "all 0.15s cubic-bezier(0.16, 1, 0.3, 1)"
              }}
            >
              {v === "top10" ? "Top Brands" : v === "trends" ? "Monthly Trends" : "District Share"}
            </button>
          ))}
        </div>
      </div>

      {view === "top10" && (
        <>
          {/* Bento Momentum Layer */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>
            
            {/* Gainers Matrix */}
            <div style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.01)" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#16a34a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
                Fastest Gainers (MoM Growth)
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
                {BRANDS.filter(b => b.trend > 0).sort((a, b) => b.trend - a.trend).slice(0, 4).map(b => (
                  <div key={b.name} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: "#0f172a" }}>{b.name}</span>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: "#16a34a", fontVariantNumeric: "tabular-nums" }}>+{b.trend}%</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Outflows Matrix */}
            <div style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.01)" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#dc2626", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6" /><polyline points="17 18 23 18 23 12" /></svg>
                Declining Product Trends
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
                {BRANDS.filter(b => b.trend < 0).sort((a, b) => a.trend - b.trend).slice(0, 4).map(b => (
                  <div key={b.name} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: "#0f172a" }}>{b.name}</span>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: "#dc2626", fontVariantNumeric: "tabular-nums" }}>{b.trend}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Core Master Ranking List */}
          <div style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.01)" }}>
            <div style={{ fontSize: "14px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "20px" }}>Brand Performance Rankings (State-wide Registry)</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {BRANDS.map(b => (
                <div key={b.name} style={{ display: "flex", alignItems: "center", gap: "20px", padding: "12px 16px", border: "1px solid #e2e8f0", borderRadius: "12px", background: "#ffffff" }}>
                  <div style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    background: b.rank <= 3 ? "#fef3c7" : "#f1f5f9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: "700",
                    color: b.rank <= 3 ? "#d97706" : "#475569",
                    flexShrink: 0
                  }}>
                    #{b.rank}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "14px", fontWeight: "600", color: "#0f172a" }}>{b.name}</span>
                      {b.premium && <span style={{ background: "#eef2ff", color: "#4f46e5", border: "1px solid #e0e7ff", fontSize: "9px", fontWeight: "700", padding: "2px 6px", borderRadius: "4px", letterSpacing: "0.5px" }}>PREMIUM</span>}
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>{b.category}</div>
                    <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", marginTop: "10px", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${(b.sold / maxSold) * 100}%`, background: CAT_COLORS[b.category] || "#2563eb", borderRadius: "2px" }} />
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0, minWidth: "90px" }}>
                    <div style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>{(b.sold / 1000).toFixed(1)}K</div>
                    <div style={{ fontSize: "11.5px", color: "#64748b", marginTop: "1px" }}>{b.share}% share</div>
                    <div style={{ fontSize: "11.5px", fontWeight: "600", color: b.trend >= 0 ? "#16a34a" : "#dc2626", marginTop: "3px", fontVariantNumeric: "tabular-nums" }}>
                      {b.trend >= 0 ? "▲" : "▼"} {Math.abs(b.trend)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {view === "trends" && (
        <div style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.01)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <div>
              <div style={{ fontSize: "14px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px" }}>Monthly Sales Volumetric Trend</div>
              <p style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>Normalized cubic tracking values represented in state thousands units.</p>
            </div>
            <div style={{ display: "flex", gap: "16px" }}>
              {["Officer's Choice", "Royal Stag", "McDowell's", "Kingfisher"].map((b, i) => (
                <div key={b} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: LINE_COLORS[i] }} />
                  <span style={{ fontSize: "12px", color: "#475569", fontWeight: "600" }}>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SVG Observation Analytics System */}
          <div style={{ position: "relative" }}>
            <svg viewBox="0 0 600 220" style={{ width: "100%", height: "260px", overflow: "visible" }}>
              <defs>
                {LINE_COLORS.map((color, i) => (
                  <linearGradient key={i} id={GRADIENT_IDS[i]} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="0.12" />
                    <stop offset="100%" stopColor={color} stopOpacity="0.00" />
                  </linearGradient>
                ))}
              </defs>

              {/* Strict Alignment Grids */}
              {[40, 80, 120, 160].map(y => (
                <g key={y}>
                  <line x1="30" y1={y} x2="580" y2={y} stroke="#f1f5f9" strokeWidth="1.5" />
                  <text x="20" y={y + 4} fontSize="10" fill="#94a3b8" textAnchor="end" fontWeight="600" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {Math.round((160 - y) * 1.5 + 100)}K
                  </text>
                </g>
              ))}

              {/* Timeline Axis Elements */}
              {MONTHLY.map((m, i) => (
                <text key={m.month} x={45 + i * 100} y="195" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="600">
                  {m.month}
                </text>
              ))}

              {/* Data Path Mapping */}
              {[
                { key: "officers", index: 0 },
                { key: "royal", index: 1 },
                { key: "mcdowells", index: 2 },
                { key: "kingfisher", index: 3 }
              ].map(({ key, index }) => {
                const points = MONTHLY.map((m, i) => {
                  const val = m[key];
                  const y = 160 - ((val - 120) / 160) * 130;
                  return { x: 45 + i * 100, y };
                });

                const lineD = getBezierPath(points);
                const areaD = `${lineD} L ${points[points.length - 1].x} 170 L ${points[0].x} 170 Z`;

                return (
                  <g key={key}>
                    <path d={areaD} fill={`url(#${GRADIENT_IDS[index]})`} />
                    <path d={lineD} fill="none" stroke={LINE_COLORS[index]} strokeWidth="2.5" strokeLinecap="round" />
                    {points.map((pt, i) => (
                      <g key={i}>
                        <circle cx={pt.x} cy={pt.y} r="4" fill="#ffffff" stroke={LINE_COLORS[index]} strokeWidth="2.5" />
                      </g>
                    ))}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {view === "district" && (
        <div style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.01)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
            <div style={{ fontSize: "14px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px" }}>Brand Preference by District</div>
            <select value={selectedDistrict} onChange={e => setSelectedDistrict(e.target.value)} style={{ border: "1px solid #cbd5e1", borderRadius: "8px", padding: "8px 16px", fontSize: "13px", outline: "none", fontWeight: "600", color: "#0f172a", background: "#ffffff" }}>
              {Object.keys(DISTRICT_BRAND).map(d => <option key={d}>{d}</option>)}
            </select>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {DISTRICT_BRAND[selectedDistrict].map((b, i) => {
              const COLORS = ["#2563eb", "#10b981", "#ea580c", "#64748b"];
              return (
                <div key={b.brand} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px 20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", alignItems: "center" }}>
                    <span style={{ fontSize: "14px", fontWeight: "600", color: "#0f172a" }}>{b.brand}</span>
                    <span style={{ fontSize: "14px", fontWeight: "700", color: COLORS[i], fontVariantNumeric: "tabular-nums" }}>{b.pct}%</span>
                  </div>
                  <div style={{ height: "6px", background: "#e2e8f0", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${b.pct}%`, background: COLORS[i], borderRadius: "3px" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}