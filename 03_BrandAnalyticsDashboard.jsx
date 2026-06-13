import { useState } from "react";

const BRANDS = [
  { rank: 1, name: "Officer's Choice", category: "IMFL Whisky", sold: 284200, share: 18.4, trend: +4.2, premium: false },
  { rank: 2, name: "Royal Stag", category: "IMFL Whisky", sold: 241800, share: 15.7, trend: +2.8, premium: false },
  { rank: 3, name: "McDowell's No.1", category: "IMFL Whisky", sold: 218600, share: 14.2, trend: -1.1, premium: false },
  { rank: 4, name: "Kingfisher Strong", category: "Beer", sold: 196400, share: 12.8, trend: +6.4, premium: false },
  { rank: 5, name: "Magic Moments", category: "IMFL Vodka", sold: 148200, share: 9.6, trend: +1.7, premium: false },
  { rank: 6, name: "Chivas Regal 12", category: "IFL Scotch", sold: 42100, share: 2.7, trend: +8.3, premium: true },
  { rank: 7, name: "Jack Daniel's", category: "IFL Whiskey", sold: 38600, share: 2.5, trend: +5.1, premium: true },
  { rank: 8, name: "Haywards 5000", category: "Beer", sold: 172400, share: 11.2, trend: -2.8, premium: false },
  { rank: 9, name: "Johnnie Walker Black", category: "IFL Scotch", sold: 29800, share: 1.9, trend: +3.6, premium: true },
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

const CAT_COLORS = { "IMFL Whisky": "#2E75B6", "Beer": "#E07B00", "IFL Scotch": "#7B2D8B", "IMFL Vodka": "#1a6b4a", "IFL Whiskey": "#C00000", "IFL Rum": "#6B4C9A" };
const LINE_COLORS = ["#2E75B6", "#3FB950", "#F85149", "#E3B341"];

export default function BrandAnalyticsDashboard() {
  const [view, setView] = useState("top10");
  const [selectedDistrict, setSelectedDistrict] = useState("Lucknow");

  const maxSold = Math.max(...BRANDS.map(b => b.sold));

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#F5F7FA", minHeight: "100vh", padding: 20 }}>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 11, color: "#2E75B6", letterSpacing: 2, textTransform: "uppercase" }}>Brand Intelligence</div>
          <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, color: "#1F3864" }}>Brand Analytics Dashboard</h1>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["top10", "trends", "district"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid #D1D5DB", fontSize: 12, cursor: "pointer", background: view === v ? "#2E75B6" : "#fff", color: view === v ? "#fff" : "#374151", fontWeight: view === v ? 600 : 400 }}>
              {v === "top10" ? "Top Brands" : v === "trends" ? "Trends" : "By District"}
            </button>
          ))}
        </div>
      </div>

      {view === "top10" && (
        <>
          {/* Gainers / Losers */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div style={{ background: "#fff", borderRadius: 12, padding: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#059669", marginBottom: 10 }}>🚀 Fastest Gainers (MoM)</div>
              {BRANDS.filter(b => b.trend > 0).sort((a, b) => b.trend - a.trend).slice(0, 4).map(b => (
                <div key={b.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: "#374151" }}>{b.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#059669" }}>▲ {b.trend}%</span>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: 12, padding: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#DC2626", marginBottom: 10 }}>📉 Declining Brands (MoM)</div>
              {BRANDS.filter(b => b.trend < 0).sort((a, b) => a.trend - b.trend).slice(0, 4).map(b => (
                <div key={b.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: "#374151" }}>{b.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#DC2626" }}>▼ {Math.abs(b.trend)}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Brand Ranking Table */}
          <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864", marginBottom: 14 }}>Brand Performance Rankings</div>
            {BRANDS.map(b => (
              <div key={b.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: b.rank <= 3 ? "#FEF9C3" : "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: b.rank <= 3 ? "#D97706" : "#6B7280", flexShrink: 0 }}>
                  {b.rank}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>{b.name}</span>
                    {b.premium && <span style={{ background: "#7B2D8B22", color: "#7B2D8B", fontSize: 9, fontWeight: 700, padding: "1px 6px", borderRadius: 4 }}>PREMIUM</span>}
                  </div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>{b.category}</div>
                  <div style={{ height: 4, background: "#F3F4F6", borderRadius: 2, marginTop: 4 }}>
                    <div style={{ height: "100%", width: `${(b.sold / maxSold) * 100}%`, background: CAT_COLORS[b.category] || "#2E75B6", borderRadius: 2 }} />
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>{(b.sold / 1000).toFixed(1)}K</div>
                  <div style={{ fontSize: 10, color: "#6B7280" }}>{b.share}% share</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: b.trend >= 0 ? "#059669" : "#DC2626" }}>
                    {b.trend >= 0 ? "▲" : "▼"} {Math.abs(b.trend)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {view === "trends" && (
        <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864", marginBottom: 4 }}>Monthly Sales Trend — Top 4 Brands (000s bottles)</div>
          <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
            {["Officer's Choice", "Royal Stag", "McDowell's", "Kingfisher"].map((b, i) => (
              <div key={b} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ width: 12, height: 3, background: LINE_COLORS[i], borderRadius: 2 }} />
                <span style={{ fontSize: 11, color: "#6B7280" }}>{b}</span>
              </div>
            ))}
          </div>
          {/* Simple SVG Line Chart */}
          <svg viewBox="0 0 600 200" style={{ width: "100%", height: 200 }}>
            {[140, 160, 180, 200, 220, 240, 260].map(y => (
              <line key={y} x1={40} y1={260 - y} x2={580} y2={260 - y} stroke="#F3F4F6" strokeWidth={1} />
            ))}
            {MONTHLY.map((m, i) => (
              <text key={m.month} x={40 + (i * 90) + 5} y={195} fontSize={10} fill="#9CA3AF" textAnchor="middle">{m.month}</text>
            ))}
            {[["officers", 0], ["royal", 1], ["mcdowells", 2], ["kingfisher", 3]].map(([key, ci]) => {
              const pts = MONTHLY.map((m, i) => `${40 + i * 90 + 5},${260 - m[key]}`).join(" ");
              return (
                <g key={key}>
                  <polyline points={pts} fill="none" stroke={LINE_COLORS[ci]} strokeWidth={2} strokeLinejoin="round" />
                  {MONTHLY.map((m, i) => (
                    <circle key={i} cx={40 + i * 90 + 5} cy={260 - m[key]} r={3} fill={LINE_COLORS[ci]} />
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {view === "district" && (
        <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864" }}>Brand Preference by District</div>
            <select value={selectedDistrict} onChange={e => setSelectedDistrict(e.target.value)} style={{ border: "1px solid #D1D5DB", borderRadius: 6, padding: "4px 10px", fontSize: 12 }}>
              {Object.keys(DISTRICT_BRAND).map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            {/* Donut-style bars */}
            <div style={{ flex: 1 }}>
              {DISTRICT_BRAND[selectedDistrict].map((b, i) => {
                const COLORS = ["#2E75B6", "#3FB950", "#E3B341", "#8B949E"];
                return (
                  <div key={b.brand} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 12 }}>{b.brand}</span>
                      <span style={{ fontSize: 12, fontWeight: 700 }}>{b.pct}%</span>
                    </div>
                    <div style={{ height: 10, background: "#F3F4F6", borderRadius: 5 }}>
                      <div style={{ height: "100%", width: `${b.pct}%`, background: COLORS[i], borderRadius: 5 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
