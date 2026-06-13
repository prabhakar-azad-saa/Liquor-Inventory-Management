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
  { name: "IMFL Whisky", pct: 42, color: "#2E75B6" },
  { name: "Beer", pct: 28, color: "#E07B00" },
  { name: "IMFL Vodka", pct: 14, color: "#1a6b4a" },
  { name: "Country Liquor", pct: 10, color: "#7B2D8B" },
  { name: "IFL", pct: 6, color: "#C00000" },
];

const MONTHLY = {
  Lucknow: [14.2, 15.1, 15.8, 16.4, 17.2, 18.4],
  Kanpur: [16.2, 15.8, 15.4, 16.1, 16.0, 15.8],
  Agra: [10.4, 11.2, 11.8, 12.1, 12.8, 13.2],
  Varanasi: [10.8, 11.0, 11.2, 11.4, 11.5, 11.6],
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export default function DistrictAnalyticsDashboard() {
  const [selected, setSelected] = useState("Lucknow");
  const [zone, setZone] = useState("All");

  const filtered = zone === "All" ? DISTRICTS : DISTRICTS.filter(d => d.zone === zone);
  const selData = DISTRICTS.find(d => d.name === selected);
  const trend = MONTHLY[selected] || MONTHLY["Lucknow"];
  const maxT = Math.max(...trend);

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif", background: "#F0F4F8", minHeight: "100vh", padding: 20 }}>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 11, color: "#1a6b4a", letterSpacing: 2, textTransform: "uppercase" }}>District Intelligence</div>
          <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, color: "#1F3864" }}>District Analytics Dashboard</h1>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["All", "Central", "Western", "Eastern"].map(z => (
            <button key={z} onClick={() => setZone(z)} style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #D1D5DB", fontSize: 12, cursor: "pointer", background: zone === z ? "#1a6b4a" : "#fff", color: zone === z ? "#fff" : "#374151" }}>
              {z}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
        {/* District Cards Grid */}
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            {filtered.map(d => {
              const isSelected = selected === d.name;
              return (
                <div key={d.name} onClick={() => setSelected(d.name)}
                  style={{ background: "#fff", borderRadius: 12, padding: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", cursor: "pointer", border: isSelected ? "2px solid #1a6b4a" : "2px solid transparent", transition: "all 0.15s" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#1F3864" }}>{d.name}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>{d.zone} Zone</div>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: d.change >= 0 ? "#059669" : "#DC2626" }}>
                      {d.change >= 0 ? "▲" : "▼"}{Math.abs(d.change)}%
                    </span>
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#1a6b4a" }}>₹{d.revenue}Cr</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4, marginTop: 8 }}>
                    {[["Bottles", d.bottles.toLocaleString()], ["Shops", d.retailers], ["Compliance", `${d.compliance}%`]].map(([k, v]) => (
                      <div key={k} style={{ background: "#F9FAFB", borderRadius: 6, padding: "4px 6px" }}>
                        <div style={{ fontSize: 9, color: "#9CA3AF" }}>{k}</div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 8, fontSize: 10, color: "#6B7280" }}>
                    Top Brand: <span style={{ fontWeight: 600, color: "#1F3864" }}>{d.top}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Category Breakdown */}
          <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864", marginBottom: 12 }}>Category Mix — State Level</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              {CATEGORIES.map(c => (
                <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: c.color }} />
                  <span style={{ fontSize: 10, color: "#6B7280" }}>{c.name} {c.pct}%</span>
                </div>
              ))}
            </div>
            <div style={{ height: 20, borderRadius: 10, overflow: "hidden", display: "flex" }}>
              {CATEGORIES.map(c => (
                <div key={c.name} style={{ width: `${c.pct}%`, background: c.color }} />
              ))}
            </div>
          </div>
        </div>

        {/* District Detail Panel */}
        {selData && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1F3864", marginBottom: 12 }}>📍 {selData.name} — Detail</div>
              {[
                ["Revenue MTD", `₹${selData.revenue} Cr`],
                ["Bottles Sold MTD", selData.bottles.toLocaleString("en-IN")],
                ["Active Retailers", selData.retailers],
                ["Compliance Score", `${selData.compliance}%`],
                ["Top Brand", selData.top],
                ["Top Category", selData.cat],
                ["Growth (MoM)", `${selData.change >= 0 ? "+" : ""}${selData.change}%`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #F9FAFB" }}>
                  <span style={{ fontSize: 12, color: "#6B7280" }}>{k}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{v}</span>
                </div>
              ))}
            </div>

            {/* Revenue Trend */}
            <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F3864", marginBottom: 10 }}>Revenue Trend (₹ Cr)</div>
              <svg viewBox="0 0 280 80" style={{ width: "100%" }}>
                {trend.map((v, i) => {
                  const x = (i / (trend.length - 1)) * 260 + 10;
                  const y = 70 - (v / maxT) * 55;
                  return <text key={i} x={x} y={78} fontSize={7} fill="#9CA3AF" textAnchor="middle">{MONTHS[i]}</text>;
                })}
                <polyline
                  points={trend.map((v, i) => `${(i / (trend.length - 1)) * 260 + 10},${70 - (v / maxT) * 55}`).join(" ")}
                  fill="none" stroke="#1a6b4a" strokeWidth={2} strokeLinejoin="round"
                />
                {trend.map((v, i) => (
                  <circle key={i} cx={(i / (trend.length - 1)) * 260 + 10} cy={70 - (v / maxT) * 55} r={3} fill="#1a6b4a" />
                ))}
              </svg>
            </div>

            {/* Compliance Meter */}
            <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F3864", marginBottom: 8 }}>Compliance Score</div>
              <div style={{ fontSize: 36, fontWeight: 800, color: selData.compliance >= 85 ? "#059669" : selData.compliance >= 70 ? "#D97706" : "#DC2626" }}>{selData.compliance}%</div>
              <div style={{ height: 8, background: "#F3F4F6", borderRadius: 4, marginTop: 8 }}>
                <div style={{ height: "100%", width: `${selData.compliance}%`, background: selData.compliance >= 85 ? "#059669" : selData.compliance >= 70 ? "#D97706" : "#DC2626", borderRadius: 4 }} />
              </div>
              <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 6 }}>
                {selData.compliance >= 85 ? "Good — District performing well" : selData.compliance >= 70 ? "Moderate — Attention needed" : "Low — Immediate review required"}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
