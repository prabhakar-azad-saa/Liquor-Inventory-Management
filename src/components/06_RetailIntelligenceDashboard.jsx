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
  platinum: { color: "#0759d6", bg: "#F5F3FF", label: "Platinum" },
  gold: { color: "#f5820b", bg: "#FFFBEB", label: "Gold" },
  silver: { color: "#435477", bg: "#edf3f9", label: "Silver" },
  bronze: { color: "#f5820b", bg: "#FFF7ED", label: "Bronze" },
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

const MIX_COLORS = ["#0759d6", "#009d57", "#f5820b", "#0759d6", "#52617a"];

export default function RetailIntelligenceDashboard() {
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("rankings");

  const selectedRetailer = selected ? RETAILERS.find(r => r.id === selected) : null;

  return (
    <div style={{ fontFamily: "'Segoe UI',sans-serif", background: "#f0f4f9", minHeight: "100vh", padding: "28px", color: "#08265f" }}>
      {/* Header Banner */}
      <div style={{ marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#f5820b", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>Retail Intelligence</div>
          <h1 style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "800", color: "#071d4b" }}>Retail Intelligence Dashboard</h1>
        </div>
        <div style={{ display: "flex", background: "#edf3f9", borderRadius: "5px", padding: "3px", border: "1px solid #dce4ef" }}>
          {["rankings", "compliance", "brandmix"].map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "5px",
                fontSize: "12px",
                cursor: "pointer",
                background: view === v ? "#031e49" : "transparent",
                color: view === v ? "#fff" : "#52617a",
                fontWeight: "700",
                transition: "all 0.15s"
              }}
            >
              {v === "rankings" ? "Rankings" : v === "compliance" ? "Compliance Score" : "Brand Mix"}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPI Cards Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "28px" }}>
        {[
          { label: "Active Retail Shops", value: "8,412", color: "#071d4b" },
          { label: "Bottles Sold State-wide", value: "1.24 L", color: "#0759d6" },
          { label: "Avg Compliance Rating", value: "82%", color: "#009d57" },
          { label: "Critical Low Performers", value: "312", color: "#e51624" },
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

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 380px" : "1fr", gap: "20px" }}>
        {/* Retailer Table */}
        <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #dce4ef", fontSize: "13.5px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            {view === "rankings" && "Retailer Performance Rankings"}
            {view === "compliance" && "Compliance Scoreboard Analysis"}
            {view === "brandmix" && "Product Mix Breakdown by Retailer"}
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
              <thead>
                <tr style={{ background: "#f0f4f9", borderBottom: "1px solid #dce4ef" }}>
                  {["Rank", "Shop Details", "District", "Bottles Sold", "Revenue", "Compliance Rating", "Tier", "Trend"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "14px 16px", color: "#435477", fontWeight: "700", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RETAILERS.map((r, idx) => {
                  const tier = TIER_CONFIG[r.tier] || TIER_CONFIG.silver;
                  const isSelected = selected === r.id;
                  return (
                    <tr key={r.id} onClick={() => setSelected(isSelected ? null : r.id)}
                      style={{
                        borderBottom: idx < RETAILERS.length - 1 ? "1px solid #edf3f9" : "none",
                        background: isSelected ? "#F0F9FF" : "transparent",
                        cursor: "pointer",
                        transition: "background 0.15s"
                      }}>
                      <td style={{ padding: "16px", fontWeight: "800", color: r.rank <= 3 ? "#f5820b" : "#52617a" }}>{r.rank}</td>
                      <td style={{ padding: "16px" }}>
                        <div style={{ fontWeight: "700", color: "#08265f" }}>{r.name}</div>
                        <div style={{ fontSize: "11px", color: "#435477", marginTop: "2px" }}>{r.id}</div>
                      </td>
                      <td style={{ padding: "16px", color: "#435477", fontWeight: "600" }}>{r.district}</td>
                      <td style={{ padding: "16px", fontWeight: "700" }}>{r.bottles.toLocaleString("en-IN")}</td>
                      <td style={{ padding: "16px", fontWeight: "600" }}>₹{(r.revenue / 100000).toFixed(1)}L</td>
                      <td style={{ padding: "16px", minWidth: "140px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <div style={{ flex: 1, height: "6px", background: "#edf3f9", borderRadius: "3px", overflow: "hidden" }}>
                            <div style={{ height: "100%", width: `${r.compliance}%`, background: r.compliance >= 90 ? "#009d57" : r.compliance >= 75 ? "#f5820b" : "#e51624", borderRadius: "3px" }} />
                          </div>
                          <span style={{ fontSize: "11.5px", fontWeight: "800", color: r.compliance >= 90 ? "#009d57" : r.compliance >= 75 ? "#f5820b" : "#e51624" }}>{r.compliance}%</span>
                        </div>
                      </td>
                      <td style={{ padding: "16px" }}>
                        <span style={{ background: tier.bg, color: tier.color, fontSize: "10.5px", fontWeight: "800", padding: "3px 8px", borderRadius: "7px", border: `1px solid ${tier.color}22` }}>{tier.label}</span>
                      </td>
                      <td style={{ padding: "16px", color: r.change >= 0 ? "#009d57" : "#e51624", fontWeight: "800", fontSize: "11.5px" }}>
                        {r.change >= 0 ? "▲" : "▼"} {Math.abs(r.change)}%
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
          <div style={{
            background: "#fff",
            borderRadius: "7px",
            border: "1px solid #dce4ef",
            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            alignSelf: "start"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "800", color: "#071d4b" }}>{selectedRetailer.name}</div>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#435477", padding: "4px" }}>×</button>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" }}>
              {[
                ["SHOP ID", selectedRetailer.id],
                ["DISTRICT SCOPE", selectedRetailer.district],
                ["BOTTLES SOLD", selectedRetailer.bottles.toLocaleString()],
                ["REVENUE EARNED", `₹${(selectedRetailer.revenue / 100000).toFixed(1)}L`],
                ["BRANDS STOCKED", selectedRetailer.brands],
                ["COMPLIANCE RATE", `${selectedRetailer.compliance}%`],
              ].map(([k, v]) => (
                <div key={k} style={{ background: "#f0f4f9", border: "1px solid #dce4ef", borderRadius: "5px", padding: "8px 12px" }}>
                  <div style={{ fontSize: "9px", color: "#435477", fontWeight: "800", textTransform: "uppercase" }}>{k}</div>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: "#08265f", marginTop: "2px" }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ fontSize: "12px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "12px" }}>Brand Stock Mix Preference</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {(BRAND_MIX[selected] || BRAND_MIX["SHOP-123"]).map((b, i) => (
                <div key={b.brand}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px", alignItems: "center" }}>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: "#435477" }}>{b.brand}</span>
                    <span style={{ fontSize: "12px", fontWeight: "800", color: MIX_COLORS[i] }}>{b.pct}%</span>
                  </div>
                  <div style={{ height: "6px", background: "#edf3f9", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${b.pct}%`, background: MIX_COLORS[i], borderRadius: "3px" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
