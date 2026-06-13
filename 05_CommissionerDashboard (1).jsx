import { useState } from "react";

const METRICS = {
  revenue: { today: 4.82, mtd: 142.6, ytd: 1284.3, unit: "Cr" },
  inventory: { manufacturer: 1284500, warehouse: 874200, retail: 312800, transit: 20400 },
};

const TOP_BRANDS = [
  { name: "Officer's Choice", sales: 284200, share: 18.4, up: true },
  { name: "Royal Stag", sales: 241800, share: 15.7, up: true },
  { name: "McDowell's No.1", sales: 218600, share: 14.2, up: false },
  { name: "Kingfisher Strong", sales: 196400, share: 12.8, up: true },
  { name: "Magic Moments", sales: 148200, share: 9.6, up: true },
];

const TOP_DISTRICTS = [
  { name: "Lucknow", revenue: 18.4, change: +3.2 },
  { name: "Kanpur", revenue: 15.8, change: -0.8 },
  { name: "Agra", revenue: 13.2, change: +4.1 },
  { name: "Varanasi", revenue: 11.6, change: +1.5 },
  { name: "Meerut", revenue: 9.8, change: -2.1 },
];

const TOP_RETAILERS = [
  { name: "Shop-123, Lucknow", bottles: 4280, revenue: "₹18.4L" },
  { name: "Retail-89, Kanpur", bottles: 3960, revenue: "₹16.8L" },
  { name: "Shop-041, Agra", bottles: 3710, revenue: "₹15.6L" },
  { name: "Retail-202, VNS", bottles: 3420, revenue: "₹14.2L" },
  { name: "Shop-317, Meerut", bottles: 3180, revenue: "₹13.1L" },
];

const COMPLIANCE_ALERTS = [
  { type: "Permit Violations", count: 3, color: "#E07B00" },
  { type: "Diversions Detected", count: 7, color: "#C00000" },
  { type: "Counterfeit Flags", count: 2, color: "#7C3AED" },
  { type: "Stale Inventory Nodes", count: 18, color: "#D97706" },
];

const REVENUE_TREND = [38.2, 41.8, 39.6, 44.2, 47.8, 52.1, 48.6, 53.4, 58.2, 54.8, 61.2, 62.4];
const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export default function CommissionerDashboard() {
  const [dateRange, setDateRange] = useState("today");

  const max = Math.max(...REVENUE_TREND);

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#0B1220", minHeight: "100vh", color: "#E8EDF5", padding: 20 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #2E75B6, #1a6b4a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🏛️</div>
            <span style={{ fontSize: 11, color: "#6B8BB8", letterSpacing: 2, textTransform: "uppercase" }}>UP Excise Department</span>
          </div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#E8EDF5" }}>Commissioner Overview</h1>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["today", "wtd", "mtd", "ytd"].map(r => (
            <button key={r} onClick={() => setDateRange(r)} style={{ padding: "5px 12px", borderRadius: 6, border: `1px solid ${dateRange === r ? "#2E75B6" : "#1C2840"}`, background: dateRange === r ? "#2E75B622" : "transparent", color: dateRange === r ? "#58A6FF" : "#6B8BB8", fontSize: 11, cursor: "pointer", fontWeight: dateRange === r ? 600 : 400, textTransform: "uppercase" }}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Revenue Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 16 }}>
        {[
          { label: "Revenue Today", value: `₹${METRICS.revenue.today} Cr`, sub: "↑ 8.2% vs yesterday", color: "#3FB950", icon: "💰" },
          { label: "Revenue MTD", value: `₹${METRICS.revenue.mtd} Cr`, sub: "↑ 4.7% vs last month", color: "#58A6FF", icon: "📅" },
          { label: "Revenue YTD", value: `₹${METRICS.revenue.ytd} Cr`, sub: "↑ 12.3% vs last year", color: "#E3B341", icon: "📈" },
        ].map(m => (
          <div key={m.label} style={{ background: "#111827", border: "1px solid #1C2840", borderRadius: 12, padding: 18, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: m.color }} />
            <div style={{ fontSize: 22, marginBottom: 4 }}>{m.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: m.color, letterSpacing: -1 }}>{m.value}</div>
            <div style={{ fontSize: 11, color: "#6B8BB8", marginTop: 2 }}>{m.label}</div>
            <div style={{ fontSize: 11, color: "#3FB950", marginTop: 4 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Inventory State */}
      <div style={{ background: "#111827", border: "1px solid #1C2840", borderRadius: 12, padding: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: "#6B8BB8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>State Inventory Overview</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {[
            { label: "Manufacturer", value: METRICS.inventory.manufacturer, color: "#1a6b4a", icon: "🏭" },
            { label: "Warehouse / Bond", value: METRICS.inventory.warehouse, color: "#2E75B6", icon: "🏢" },
            { label: "Retail Shops", value: METRICS.inventory.retail, color: "#7B2D8B", icon: "🏪" },
            { label: "In Transit", value: METRICS.inventory.transit, color: "#E07B00", icon: "🚛" },
          ].map(inv => (
            <div key={inv.label} style={{ background: "#0B1220", borderRadius: 8, padding: "12px 14px", borderLeft: `3px solid ${inv.color}` }}>
              <span style={{ fontSize: 18 }}>{inv.icon}</span>
              <div style={{ fontSize: 20, fontWeight: 700, color: inv.color, marginTop: 4 }}>{(inv.value / 1000).toFixed(0)}K</div>
              <div style={{ fontSize: 10, color: "#6B8BB8" }}>{inv.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        {/* Top Brands */}
        <div style={{ background: "#111827", border: "1px solid #1C2840", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12, color: "#6B8BB8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Top Brands</div>
          {TOP_BRANDS.map((b, i) => (
            <div key={b.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: i < TOP_BRANDS.length - 1 ? "1px solid #1C2840" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 18, height: 18, borderRadius: 4, background: "#1C2840", fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#6B8BB8" }}>{i + 1}</span>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>{b.name}</div>
                  <div style={{ fontSize: 9, color: "#6B8BB8" }}>{b.share}% share</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, fontWeight: 700 }}>{(b.sales / 1000).toFixed(0)}K</div>
                <div style={{ fontSize: 10, color: b.up ? "#3FB950" : "#F85149" }}>{b.up ? "▲" : "▼"}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Top Districts */}
        <div style={{ background: "#111827", border: "1px solid #1C2840", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12, color: "#6B8BB8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Top Districts by Revenue</div>
          {TOP_DISTRICTS.map((d, i) => {
            const max = Math.max(...TOP_DISTRICTS.map(x => x.revenue));
            return (
              <div key={d.name} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontSize: 11 }}>{d.name}</span>
                  <span style={{ fontSize: 11, fontWeight: 600 }}>₹{d.revenue}Cr <span style={{ color: d.change >= 0 ? "#3FB950" : "#F85149", fontSize: 10 }}>{d.change >= 0 ? "▲" : "▼"}{Math.abs(d.change)}%</span></span>
                </div>
                <div style={{ height: 4, background: "#1C2840", borderRadius: 2 }}>
                  <div style={{ height: "100%", width: `${(d.revenue / max) * 100}%`, background: "#2E75B6", borderRadius: 2 }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Compliance Alerts */}
        <div style={{ background: "#111827", border: "1px solid #1C2840", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12, color: "#6B8BB8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Compliance Status</div>
          {COMPLIANCE_ALERTS.map(a => (
            <div key={a.type} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0B1220", borderRadius: 8, padding: "10px 12px", marginBottom: 8, border: `1px solid ${a.color}33` }}>
              <span style={{ fontSize: 11, color: "#E8EDF5" }}>{a.type}</span>
              <span style={{ fontSize: 20, fontWeight: 800, color: a.color }}>{a.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Trend */}
      <div style={{ background: "#111827", border: "1px solid #1C2840", borderRadius: 12, padding: 16, marginTop: 12 }}>
        <div style={{ fontSize: 12, color: "#6B8BB8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Revenue Trend — Monthly (₹ Cr)</div>
        <svg viewBox="0 0 700 100" style={{ width: "100%", height: 100 }}>
          <defs>
            <linearGradient id="revGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#2E75B6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2E75B6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {REVENUE_TREND.map((v, i) => {
            const x = (i / (REVENUE_TREND.length - 1)) * 680 + 10;
            const y = 90 - (v / max) * 75;
            return <text key={i} x={x} y={100} fontSize={8} fill="#6B8BB8" textAnchor="middle">{MONTHS[i]}</text>;
          })}
          <polyline
            points={REVENUE_TREND.map((v, i) => `${(i / (REVENUE_TREND.length - 1)) * 680 + 10},${90 - (v / max) * 75}`).join(" ")}
            fill="none" stroke="#2E75B6" strokeWidth={2} strokeLinejoin="round"
          />
          {REVENUE_TREND.map((v, i) => {
            const x = (i / (REVENUE_TREND.length - 1)) * 680 + 10;
            const y = 90 - (v / max) * 75;
            return <circle key={i} cx={x} cy={y} r={i === REVENUE_TREND.length - 1 ? 4 : 2.5} fill={i === REVENUE_TREND.length - 1 ? "#3FB950" : "#2E75B6"} />;
          })}
        </svg>
      </div>
    </div>
  );
}
