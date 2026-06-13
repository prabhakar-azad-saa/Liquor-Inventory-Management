import { useState } from "react";

const FORECAST_DATA = {
  demand: [
    { period: "Week 25", actual: 182400, forecast: 185200, lower: 179800, upper: 190600 },
    { period: "Week 26", actual: 188600, forecast: 192400, lower: 186200, upper: 198600 },
    { period: "Week 27", actual: null, forecast: 198200, lower: 191400, upper: 205000 },
    { period: "Week 28", actual: null, forecast: 204800, lower: 196200, upper: 213400 },
    { period: "Week 29 (Festival)", actual: null, forecast: 248600, lower: 234200, upper: 263000 },
    { period: "Week 30", actual: null, forecast: 212400, lower: 202800, upper: 222000 },
  ],
  revenue: [
    { month: "Apr", actual: 52.1, forecast: null },
    { month: "May", actual: 61.2, forecast: null },
    { month: "Jun", actual: 62.4, forecast: null },
    { month: "Jul", actual: null, forecast: 68.4, lower: 64.8, upper: 72.0 },
    { month: "Aug", actual: null, forecast: 74.2, lower: 69.6, upper: 78.8 },
    { month: "Sep", actual: null, forecast: 71.8, lower: 67.2, upper: 76.4 },
  ],
};

const SHORTAGES = [
  { sku: "Royal Stag 750ml", district: "Lucknow", currentStock: 4200, forecastDemand: 8600, daysLeft: 6, severity: "critical" },
  { sku: "Kingfisher Strong 650ml", district: "Varanasi", currentStock: 2800, forecastDemand: 5200, daysLeft: 9, severity: "warning" },
  { sku: "Officer's Choice 375ml", district: "Meerut", currentStock: 1900, forecastDemand: 3100, daysLeft: 10, severity: "warning" },
  { sku: "Magic Moments 180ml", district: "Agra", currentStock: 800, forecastDemand: 2400, daysLeft: 5, severity: "critical" },
];

const OVERSTOCKS = [
  { sku: "McDowell's 1L", district: "Gorakhpur", stock: 6800, forecast: 1200, excessDays: 84 },
  { sku: "Haywards 5000 650ml", district: "Aligarh", stock: 4200, forecast: 900, excessDays: 71 },
];

const EVENTS = [
  { name: "Eid Al-Adha", date: "17 Jun 2026", impact: "+28%", category: "Religious Festival" },
  { name: "Independence Day", date: "15 Aug 2026", impact: "+12%", category: "National Holiday" },
  { name: "Navratri", date: "22 Sep 2026", impact: "-18%", category: "Religious Festival" },
  { name: "Dussehra", date: "02 Oct 2026", impact: "+22%", category: "Festival" },
  { name: "Diwali", date: "20 Oct 2026", impact: "+42%", category: "Major Festival" },
];

export default function PredictiveDashboard() {
  const [activeView, setActiveView] = useState("demand");

  const maxDemand = Math.max(...FORECAST_DATA.demand.map(d => d.upper || d.forecast));
  const maxRevenue = Math.max(...FORECAST_DATA.revenue.map(d => d.upper || d.forecast || d.actual || 0));

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif", background: "#F5F7FA", minHeight: "100vh", padding: 20 }}>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 11, color: "#7C3AED", letterSpacing: 2, textTransform: "uppercase" }}>AI-Powered Forecasting</div>
          <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, color: "#1F3864" }}>Predictive Analytics Dashboard</h1>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["demand", "revenue", "alerts"].map(v => (
            <button key={v} onClick={() => setActiveView(v)} style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid #D1D5DB", fontSize: 12, cursor: "pointer", background: activeView === v ? "#7C3AED" : "#fff", color: activeView === v ? "#fff" : "#374151", fontWeight: activeView === v ? 600 : 400 }}>
              {v === "demand" ? "Demand Forecast" : v === "revenue" ? "Revenue Forecast" : "Stock Alerts"}
            </button>
          ))}
          
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Forecast Accuracy (MAPE)", value: "94.2%", sub: "Last 90 days", color: "#7C3AED" },
          { label: "Projected Jul Revenue", value: "₹68.4 Cr", sub: "+9.6% vs Jun", color: "#2E75B6" },
          { label: "Shortage Alerts", value: SHORTAGES.length, sub: "Next 2 weeks", color: "#DC2626" },
          { label: "Overstock Alerts", value: OVERSTOCKS.length, sub: "Review needed", color: "#D97706" },
        ].map(k => (
          <div key={k.label} style={{ background: "#fff", borderRadius: 12, padding: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", borderTop: `3px solid ${k.color}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: k.color }}>{k.value}</div>
            <div style={{ fontSize: 11, color: "#6B7280" }}>{k.label}</div>
            <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {activeView === "demand" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864", marginBottom: 4 }}>Weekly Demand Forecast (Bottles)</div>
            <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 10, color: "#6B7280" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 12, height: 3, background: "#2E75B6" }} /> Actual</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 12, height: 3, background: "#7C3AED", borderStyle: "dashed", borderTop: "2px dashed #7C3AED", height: 0 }} /> Forecast</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 12, height: 8, background: "#7C3AED22" }} /> 90% CI</span>
            </div>
            <svg viewBox="0 0 400 180" style={{ width: "100%" }}>
              {FORECAST_DATA.demand.map((d, i) => {
                const x = (i / (FORECAST_DATA.demand.length - 1)) * 370 + 15;
                const yF = 160 - (d.forecast / maxDemand) * 130;
                const yA = d.actual ? 160 - (d.actual / maxDemand) * 130 : null;
                const yU = d.upper ? 160 - (d.upper / maxDemand) * 130 : null;
                const yL = d.lower ? 160 - (d.lower / maxDemand) * 130 : null;
                return (
                  <g key={i}>
                    {yU && yL && <rect x={x - 10} y={yU} width={20} height={yL - yU} fill="#7C3AED22" />}
                    {yA && <circle cx={x} cy={yA} r={4} fill="#2E75B6" />}
                    <circle cx={x} cy={yF} r={4} fill={d.actual ? "#2E75B622" : d.period.includes("Festival") ? "#DC2626" : "#7C3AED"} stroke={d.actual ? "#2E75B6" : "#7C3AED"} strokeWidth={1.5} />
                    <text x={x} y={175} fontSize={8} fill="#9CA3AF" textAnchor="middle">{d.period.replace("Week ", "W")}</text>
                  </g>
                );
              })}
            </svg>
            <div style={{ background: "#FEF2F2", borderRadius: 8, padding: "8px 12px", fontSize: 11, color: "#DC2626", marginTop: 8 }}>
              ⚠️ Week 29 — Festival spike (+36%) predicted. Pre-stock recommended by Week 27.
            </div>
          </div>

          {/* Calendar Events */}
          <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864", marginBottom: 12 }}>📅 Upcoming Event Demand Impact</div>
            {EVENTS.map(e => (
              <div key={e.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #F9FAFB" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{e.name}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>{e.date} · {e.category}</div>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: e.impact.startsWith("+") ? "#059669" : "#DC2626", background: e.impact.startsWith("+") ? "#F0FDF4" : "#FEF2F2", padding: "4px 10px", borderRadius: 8 }}>
                  {e.impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeView === "revenue" && (
        <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864", marginBottom: 12 }}>Revenue Forecast — Actual vs Projected (₹ Cr)</div>
          <svg viewBox="0 0 600 200" style={{ width: "100%", height: 200 }}>
            {FORECAST_DATA.revenue.map((d, i) => {
              const x = (i / (FORECAST_DATA.revenue.length - 1)) * 560 + 20;
              const yA = d.actual ? 180 - (d.actual / maxRevenue) * 140 : null;
              const yF = d.forecast ? 180 - (d.forecast / maxRevenue) * 140 : null;
              return (
                <g key={i}>
                  {yA && <circle cx={x} cy={yA} r={5} fill="#2E75B6" />}
                  {yF && <circle cx={x} cy={yF} r={5} fill="#7C3AED" strokeDasharray="4" />}
                  <text x={x} y={196} fontSize={9} fill="#9CA3AF" textAnchor="middle">{d.month}</text>
                  {(yA || yF) && <text x={x} y={(yA || yF) - 8} fontSize={8} fill="#374151" textAnchor="middle">₹{(d.actual || d.forecast)}</text>}
                </g>
              );
            })}
          </svg>
          <div style={{ display: "flex", gap: 16, fontSize: 11, color: "#6B7280", marginTop: 8 }}>
            <span><span style={{ color: "#2E75B6", fontWeight: 700 }}>●</span> Actual Revenue</span>
            <span><span style={{ color: "#7C3AED", fontWeight: 700 }}>●</span> Forecasted Revenue</span>
          </div>
        </div>
      )}

      {activeView === "alerts" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#DC2626", marginBottom: 12 }}>🔴 Predicted Shortage Alerts</div>
            {SHORTAGES.map(s => (
              <div key={s.sku + s.district} style={{ background: s.severity === "critical" ? "#FEF2F2" : "#FFFBEB", borderRadius: 10, padding: 12, marginBottom: 8, border: `1px solid ${s.severity === "critical" ? "#FECACA" : "#FDE68A"}` }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{s.sku}</div>
                <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 6 }}>{s.district}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                  <div><div style={{ fontSize: 9, color: "#9CA3AF" }}>Current Stock</div><div style={{ fontSize: 12, fontWeight: 600 }}>{s.currentStock.toLocaleString()}</div></div>
                  <div><div style={{ fontSize: 9, color: "#9CA3AF" }}>Forecast Demand</div><div style={{ fontSize: 12, fontWeight: 600, color: "#DC2626" }}>{s.forecastDemand.toLocaleString()}</div></div>
                  <div><div style={{ fontSize: 9, color: "#9CA3AF" }}>Days Left</div><div style={{ fontSize: 12, fontWeight: 700, color: s.severity === "critical" ? "#DC2626" : "#D97706" }}>{s.daysLeft}d</div></div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#D97706", marginBottom: 12 }}>🟡 Overstock Alerts</div>
            {OVERSTOCKS.map(s => (
              <div key={s.sku} style={{ background: "#FFFBEB", borderRadius: 10, padding: 12, marginBottom: 8, border: "1px solid #FDE68A" }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{s.sku}</div>
                <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 6 }}>{s.district}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                  <div><div style={{ fontSize: 9, color: "#9CA3AF" }}>Current Stock</div><div style={{ fontSize: 12, fontWeight: 600 }}>{s.stock.toLocaleString()}</div></div>
                  <div><div style={{ fontSize: 9, color: "#9CA3AF" }}>Monthly Forecast</div><div style={{ fontSize: 12, fontWeight: 600 }}>{s.forecast.toLocaleString()}</div></div>
                  <div><div style={{ fontSize: 9, color: "#9CA3AF" }}>Excess Days</div><div style={{ fontSize: 12, fontWeight: 700, color: "#D97706" }}>{s.excessDays}d</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
