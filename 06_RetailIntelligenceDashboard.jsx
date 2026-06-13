import { useState } from "react";

const RETAILERS = [
  { rank: 1, id: "SHOP-123", name: "Hazratganj Wine Shop", district: "Lucknow", bottles: 4280, revenue: 1840000, compliance: 96, brands: 28, change: +3.2, tier: "platinum" },
  { rank: 2, id: "SHOP-089", name: "Kanpur Central Wines", district: "Kanpur", bottles: 3960, revenue: 1680000, compliance: 91, brands: 24, change: +1.8, tier: "gold" },
  { rank: 3, id: "SHOP-041", name: "Agra Palace Liquor", district: "Agra", bottles: 3710, revenue: 1560000, compliance: 88, brands: 22, change: +4.1, tier: "gold" },
  { rank: 4, id: "SHOP-202", name: "Varanasi Ghat Wines", district: "Varanasi", bottles: 3420, revenue: 1420000, compliance: 93, brands: 20, change: -0.6, tier: "gold" },
  { rank: 5, id: "SHOP-317", name: "Meerut City Wines", district: "Meerut", bottles: 3180, revenue: 1310000, compliance: 79, brands: 18, change: -2.3, tier: "silver" },
  { rank: 6, id: "SHOP-228", name: "Prayagraj Junction Wines", district: "Prayagraj", bottles: 2960, revenue: 1180000, compliance: 85, brands: 17, change: +0.9, tier: "silver" },
  { rank: 7, id: "SHOP-445", name: "Gorakhpur Market Wines", district: "Gorakhpur", bottles: 2640, revenue: 1020000, compliance: 72, brands: 15, change: -3.1, tier: "silver" },
  { rank: 8, id: "SHOP-512", name: "Aligarh Old City Wines", district: "Aligarh", bottles: 2310, revenue: 890000, compliance: 68, brands: 13, change: -5.4, tier: "bronze" },
];

const TIER_CONFIG = {
  platinum: { color: "#A78BFA", bg: "#A78BFA22", label: "Platinum" },
  gold: { color: "#E3B341", bg: "#E3B34122", label: "Gold" },
  silver: { color: "#8B949E", bg: "#8B949E22", label: "Silver" },
  bronze: { color: "#C07B3B", bg: "#C07B3B22", label: "Bronze" },
};

const BRAND_MIX = {
  "SHOP-123": [
    { brand: "Royal Stag", pct: 28 }, { brand: "Officer's Choice", pct: 22 },
    { brand: "Kingfisher", pct: 18 }, { brand: "Chivas Regal", pct: 12 }, { brand: "Others", pct: 20 },
  ],
  "SHOP-445": [
    { brand: "Officer's Choice", pct: 42 }, { brand: "McDowell's", pct: 30 },
    { brand: "Haywards", pct: 18 }, { brand: "Others", pct: 10 },
  ],
};

const MIX_COLORS = ["#2E75B6", "#3FB950", "#E3B341", "#7B2D8B", "#8B949E"];

export default function RetailIntelligenceDashboard() {
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("rankings");

  const selectedRetailer = selected ? RETAILERS.find(r => r.id === selected) : null;

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif", background: "#F5F7FA", minHeight: "100vh", padding: 20 }}>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 11, color: "#7B2D8B", letterSpacing: 2, textTransform: "uppercase" }}>Retail Intelligence</div>
          <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, color: "#1F3864" }}>Retail Intelligence Dashboard</h1>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["rankings", "compliance", "brandmix"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid #D1D5DB", fontSize: 12, cursor: "pointer", background: view === v ? "#7B2D8B" : "#fff", color: view === v ? "#fff" : "#374151", fontWeight: view === v ? 600 : 400 }}>
              {v === "rankings" ? "Rankings" : v === "compliance" ? "Compliance" : "Brand Mix"}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Active Retailers", value: "8,412", color: "#7B2D8B" },
          { label: "Total Bottles Sold Today", value: "1.24L", color: "#2E75B6" },
          { label: "Avg Compliance Score", value: "82%", color: "#059669" },
          { label: "Low Performers (<70)", value: "312", color: "#DC2626" },
        ].map(k => (
          <div key={k.label} style={{ background: "#fff", borderRadius: 12, padding: "14px 16px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", borderTop: `3px solid ${k.color}` }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: k.color }}>{k.value}</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 380px" : "1fr", gap: 16 }}>
        {/* Retailer Table */}
        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <div style={{ padding: "14px 16px", borderBottom: "1px solid #F3F4F6", fontSize: 13, fontWeight: 600, color: "#1F3864" }}>
            {view === "rankings" && "Retailer Rankings"}
            {view === "compliance" && "Compliance Scoreboard"}
            {view === "brandmix" && "Brand Mix by Retailer"}
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #F3F4F6", background: "#F9FAFB" }}>
                  {["#", "Shop", "District", "Bottles Sold", "Revenue", "Compliance", "Tier", ""].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: "#6B7280", fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RETAILERS.map(r => {
                  const tier = TIER_CONFIG[r.tier];
                  const isSelected = selected === r.id;
                  return (
                    <tr key={r.id} onClick={() => setSelected(isSelected ? null : r.id)}
                      style={{ borderBottom: "1px solid #F9FAFB", background: isSelected ? "#EFF6FF" : "transparent", cursor: "pointer", transition: "background 0.15s" }}>
                      <td style={{ padding: "10px 12px", fontWeight: 700, color: r.rank <= 3 ? "#D97706" : "#9CA3AF" }}>{r.rank}</td>
                      <td style={{ padding: "10px 12px" }}>
                        <div style={{ fontWeight: 600, color: "#1F2937" }}>{r.name}</div>
                        <div style={{ fontSize: 10, color: "#9CA3AF" }}>{r.id}</div>
                      </td>
                      <td style={{ padding: "10px 12px", color: "#4B5563" }}>{r.district}</td>
                      <td style={{ padding: "10px 12px", fontWeight: 600 }}>{r.bottles.toLocaleString("en-IN")}</td>
                      <td style={{ padding: "10px 12px" }}>₹{(r.revenue / 100000).toFixed(1)}L</td>
                      <td style={{ padding: "10px 12px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div style={{ flex: 1, height: 5, background: "#F3F4F6", borderRadius: 3 }}>
                            <div style={{ height: "100%", width: `${r.compliance}%`, background: r.compliance >= 90 ? "#059669" : r.compliance >= 75 ? "#D97706" : "#DC2626", borderRadius: 3 }} />
                          </div>
                          <span style={{ fontSize: 11, fontWeight: 600, color: r.compliance >= 90 ? "#059669" : r.compliance >= 75 ? "#D97706" : "#DC2626" }}>{r.compliance}%</span>
                        </div>
                      </td>
                      <td style={{ padding: "10px 12px" }}>
                        <span style={{ background: tier.bg, color: tier.color, fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 10 }}>{tier.label}</span>
                      </td>
                      <td style={{ padding: "10px 12px", color: r.change >= 0 ? "#059669" : "#DC2626", fontWeight: 600, fontSize: 11 }}>
                        {r.change >= 0 ? "▲" : "▼"}{Math.abs(r.change)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Panel */}
        {selected && selectedRetailer && (
          <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1F3864" }}>{selectedRetailer.name}</div>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#9CA3AF" }}>×</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
              {[
                ["Shop ID", selectedRetailer.id],
                ["District", selectedRetailer.district],
                ["Bottles Sold", selectedRetailer.bottles.toLocaleString()],
                ["Revenue", `₹${(selectedRetailer.revenue / 100000).toFixed(1)}L`],
                ["Brands Stocked", selectedRetailer.brands],
                ["Compliance", `${selectedRetailer.compliance}%`],
              ].map(([k, v]) => (
                <div key={k} style={{ background: "#F9FAFB", borderRadius: 8, padding: "8px 10px" }}>
                  <div style={{ fontSize: 9, color: "#9CA3AF" }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F3864", marginBottom: 10 }}>Brand Mix</div>
            {(BRAND_MIX[selected] || BRAND_MIX["SHOP-123"]).map((b, i) => (
              <div key={b.brand} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontSize: 11 }}>{b.brand}</span>
                  <span style={{ fontSize: 11, fontWeight: 600 }}>{b.pct}%</span>
                </div>
                <div style={{ height: 6, background: "#F3F4F6", borderRadius: 3 }}>
                  <div style={{ height: "100%", width: `${b.pct}%`, background: MIX_COLORS[i], borderRadius: 3 }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
