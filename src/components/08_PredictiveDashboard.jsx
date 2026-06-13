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

export default function PredictiveDashboard() {
  const [activeView, setActiveView] = useState("demand");

  const maxDemand = Math.max(...FORECAST_DATA.demand.map(d => d.upper || d.forecast));
  const maxRevenue = Math.max(...FORECAST_DATA.revenue.map(d => d.upper || d.forecast || d.actual || 0));

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f0f4f9", minHeight: "100vh", padding: "28px", color: "#08265f" }}>
      {/* Header Banner */}
      <div style={{ marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#f5820b", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>AI-Powered Forecasting</div>
          <h1 style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "800", color: "#071d4b" }}>Predictive Analytics Dashboard</h1>
        </div>
        <div style={{ display: "flex", background: "#edf3f9", borderRadius: "5px", padding: "3px", border: "1px solid #dce4ef" }}>
          {["demand", "revenue", "alerts"].map(v => (
            <button
              key={v}
              onClick={() => setActiveView(v)}
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "5px",
                fontSize: "12px",
                cursor: "pointer",
                background: activeView === v ? "#031e49" : "transparent",
                color: activeView === v ? "#fff" : "#52617a",
                fontWeight: "700",
                transition: "all 0.15s"
              }}
            >
              {v === "demand" ? "Demand Forecast" : v === "revenue" ? "Revenue Forecast" : "Alerts Summary"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "28px" }}>
        {[
          { label: "Forecast Accuracy (MAPE)", value: "94.2%", sub: "Evaluated over last 90 days", color: "#071d4b" },
          { label: "Projected Jul Revenue", value: "₹68.4 Cr", sub: "▲ 9.6% vs Jun actuals", color: "#0759d6" },
          { label: "Shortage Alerts Active", value: SHORTAGES.length, sub: "Critical stock runout in 2 weeks", color: "#e51624" },
          { label: "Overstock Alerts Raised", value: OVERSTOCKS.length, sub: "Excess capital lockup review", color: "#f5820b" },
        ].map((k, idx) => (
          <div key={k.label} className={`theme-metric-card ${idx === 0 ? "theme-metric-card-primary" : ""}`} style={{
            background: "#fff",
            borderRadius: "7px",
            padding: "20px",
            boxShadow: "0 1px 3px rgba(28, 55, 90, .04)",
            border: "1px solid #dce4ef",
            borderTop: `4px solid ${k.color}`
          }}>
            <div className="theme-metric-value" style={{ fontSize: "28px", fontWeight: "800", color: k.color, fontFamily: "'Segoe UI', sans-serif" }}>{k.value}</div>
            <div className="theme-metric-label" style={{ fontSize: "12.5px", color: "#435477", fontWeight: "700", marginTop: "4.5px" }}>{k.label.toUpperCase()}</div>
            <div className="theme-metric-sub" style={{ fontSize: "11px", color: "#435477", marginTop: "4px" }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {activeView === "demand" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          {/* Demand Chart Card */}
          <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
            <div style={{ fontSize: "13px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "12px" }}>Weekly Demand Forecast (Bottles)</div>
            <div style={{ display: "flex", gap: "16px", marginBottom: "16px", fontSize: "11px", color: "#435477", fontWeight: "700" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#0759d6" }} /> Actual</span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#f5820b" }} /> Forecast</span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: "16px", height: "10px", background: "rgba(234, 88, 12, 0.15)", borderRadius: "2px" }} /> Confidence Band</span>
            </div>
            
            {/* MODERN CURVED DEMAND CHART */}
            <svg viewBox="0 0 400 180" style={{ width: "100%", height: "200px", overflow: "visible" }}>
              <defs>
                <linearGradient id="demandForecastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff7100" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#ff7100" stopOpacity="0.00" />
                </linearGradient>
              </defs>

              {/* Dotted gridlines */}
              {[40, 80, 120, 160].map(y => (
                <line key={y} x1="15" y1={y} x2="385" y2={y} stroke="#dce4ef" strokeWidth="1" strokeDasharray="3 3" />
              ))}

              {/* Confidence Interval Bands */}
              {(() => {
                const upperPoints = FORECAST_DATA.demand.map((d, i) => ({ x: 25 + i * 66, y: 155 - ((d.upper - 170000) / 100000) * 110 }));
                const lowerPoints = FORECAST_DATA.demand.map((d, i) => ({ x: 25 + i * 66, y: 155 - ((d.lower - 170000) / 100000) * 110 }));

                const upperBezier = getBezierPath(upperPoints);
                const lowerBezier = getBezierPath(lowerPoints);

                // Build a closed polygon path connecting upper curve to lower curve (reversed)
                const revLowerPoints = [...lowerPoints].reverse();
                let polygonD = `${upperBezier} L ${revLowerPoints[0].x} ${revLowerPoints[0].y}`;
                for (let i = 0; i < revLowerPoints.length - 1; i++) {
                  const p0 = revLowerPoints[i];
                  const p1 = revLowerPoints[i + 1];
                  const cpX1 = p0.x + (p1.x - p0.x) / 2;
                  const cpY1 = p0.y;
                  const cpX2 = p0.x + (p1.x - p0.x) / 2;
                  const cpY2 = p1.y;
                  polygonD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p1.x} ${p1.y}`;
                }
                polygonD += " Z";

                return <path d={polygonD} fill="rgba(234, 88, 12, 0.08)" stroke="none" />;
              })()}

              {/* Curve rendering */}
              {(() => {
                const forecastPoints = FORECAST_DATA.demand.map((d, i) => ({ x: 25 + i * 66, y: 155 - ((d.forecast - 170000) / 100000) * 110 }));
                const actualPoints = FORECAST_DATA.demand.filter(d => d.actual !== null).map((d, i) => ({ x: 25 + i * 66, y: 155 - ((d.actual - 170000) / 100000) * 110 }));

                const forecastPath = getBezierPath(forecastPoints);
                const actualPath = getBezierPath(actualPoints);

                return (
                  <g>
                    {/* Shaded Area under forecast curve */}
                    <path d={`${forecastPath} L ${forecastPoints[forecastPoints.length - 1].x} 155 L ${forecastPoints[0].x} 155 Z`} fill="url(#demandForecastGrad)" />
                    {/* Forecast line */}
                    <path d={forecastPath} fill="none" stroke="#ff7100" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 3" />
                    {/* Actual line */}
                    {actualPoints.length > 0 && (
                      <path d={actualPath} fill="none" stroke="#075ee6" strokeWidth="2.5" strokeLinecap="round" />
                    )}

                    {/* Node points */}
                    {FORECAST_DATA.demand.map((d, i) => {
                      const fx = 25 + i * 66;
                      const fy = 155 - ((d.forecast - 170000) / 100000) * 110;
                      const ay = d.actual ? 155 - ((d.actual - 170000) / 100000) * 110 : null;
                      return (
                        <g key={i}>
                          <text x={fx} y="174" fontSize="8.5" fill="#52617a" textAnchor="middle" fontWeight="700">{d.period.replace("Week ", "W")}</text>
                          {ay && <circle cx={fx} cy={ay} r="4.5" fill="#075ee6" stroke="#fff" strokeWidth="1.5" />}
                          <circle cx={fx} cy={fy} r="4" fill={d.actual ? "#fff" : d.period.includes("Festival") ? "#e51624" : "#f5820b"} stroke={d.actual ? "#0759d6" : "#f5820b"} strokeWidth="2" />
                        </g>
                      );
                    })}
                  </g>
                );
              })()}
            </svg>
            <div style={{ background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: "5px", padding: "10px 14px", fontSize: "11.5px", color: "#e51624", marginTop: "12px", display: "flex", gap: "6px" }}>
              <span>⚠️</span>
              <span><strong>Week 29 (Festival Spike)</strong> predicted demand surge of (+36%). Stocking timeline required by Week 27.</span>
            </div>
          </div>

          {/* Event Impact Calendar */}
          <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
            <div style={{ fontSize: "13px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
              Upcoming Calendar Demand Impacts
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {EVENTS.map(e => (
                <div key={e.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", border: "1px solid #edf3f9", borderRadius: "5px", background: "#f0f4f9" }}>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "700", color: "#071d4b" }}>{e.name}</div>
                    <div style={{ fontSize: "11px", color: "#435477", marginTop: "2px" }}>{e.date} · {e.category}</div>
                  </div>
                  <span style={{
                    fontSize: "12.5px",
                    fontWeight: "800",
                    color: e.impact.startsWith("+") ? "#009d57" : "#e51624",
                    background: e.impact.startsWith("+") ? "#F0FDF4" : "#FEF2F2",
                    padding: "4px 10px",
                    borderRadius: "5px",
                    border: `1px solid ${e.impact.startsWith("+") ? "#DCFCE7" : "#FEE2E2"}`
                  }}>
                    {e.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeView === "revenue" && (
        <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "24px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Revenue Forecast — Actual vs Projected (₹ Cr)</div>
              <p style={{ fontSize: "11.5px", color: "#435477", marginTop: "2px" }}>Smooth Bezier lines comparing historical actuals and future projections.</p>
            </div>
            <div style={{ display: "flex", gap: "16px", fontSize: "11px", color: "#435477", fontWeight: "700" }}>
              <span><span style={{ color: "#0759d6", fontWeight: "800" }}>●</span> Actual Revenue</span>
              <span><span style={{ color: "#f5820b", fontWeight: "800" }}>●</span> Projected Trend</span>
            </div>
          </div>

          <svg viewBox="0 0 600 200" style={{ width: "100%", height: "240px", overflow: "visible" }}>
            <defs>
              <linearGradient id="predictiveRevGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff7100" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#ff7100" stopOpacity="0.00" />
              </linearGradient>
            </defs>

            {/* Dotted grid lines */}
            {[40, 85, 130, 175].map(y => (
              <line key={y} x1="30" y1={y} x2="570" y2={y} stroke="#dce4ef" strokeWidth="1" strokeDasharray="3 3" />
            ))}

            {/* Render curve line */}
            {(() => {
              // Map all 6 months values to X (30 to 570) and Y (175 to 40)
              const points = FORECAST_DATA.revenue.map((d, i) => {
                const val = d.actual || d.forecast || 0;
                const x = (i / (FORECAST_DATA.revenue.length - 1)) * 540 + 30;
                // Map values (50 to 80) into Y range (175 to 40)
                const y = 175 - ((val - 50) / 30) * 135;
                return { x, y, isActual: d.actual !== null };
              });

              const lineD = getBezierPath(points);
              const areaD = `${lineD} L ${points[points.length - 1].x} 175 L ${points[0].x} 175 Z`;

              return (
                <g>
                  <path d={areaD} fill="url(#predictiveRevGrad)" />
                  <path d={lineD} fill="none" stroke="#ff7100" strokeWidth="2.5" strokeLinecap="round" />
                  
                  {points.map((pt, i) => {
                    const original = FORECAST_DATA.revenue[i];
                    return (
                      <g key={i}>
                        <circle cx={pt.x} cy={pt.y} r="5" fill="#fff" stroke={pt.isActual ? "#0759d6" : "#f5820b"} strokeWidth="2.5" />
                        <text x={pt.x} y="194" fontSize="10.5" fill="#52617a" textAnchor="middle" fontWeight="700">{original.month}</text>
                        <text x={pt.x} y={pt.y - 10} fontSize="10" fill="#061d4e" textAnchor="middle" fontWeight="800">₹{(original.actual || original.forecast)} Cr</text>
                      </g>
                    );
                  })}
                </g>
              );
            })()}
          </svg>
        </div>
      )}

      {activeView === "alerts" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          {/* predicted shortage */}
          <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
            <div style={{ fontSize: "13px", fontWeight: "800", color: "#e51624", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
              Predicted Shortage Registry Warnings
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {SHORTAGES.map((s, idx) => (
                <div key={idx} style={{
                  background: s.severity === "critical" ? "#FEF2F2" : "#FFFBEB",
                  borderRadius: "7px",
                  padding: "16px",
                  border: `1px solid ${s.severity === "critical" ? "#FEE2E2" : "#FEF3C7"}`,
                  borderLeft: `4px solid ${s.severity === "critical" ? "#e51624" : "#f5820b"}`
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: "13.5px", fontWeight: "700", color: "#071d4b" }}>{s.sku}</div>
                    <span style={{ fontSize: "11px", fontWeight: "800", color: s.severity === "critical" ? "#e51624" : "#f5820b" }}>{s.severity.toUpperCase()}</span>
                  </div>
                  <div style={{ fontSize: "11.5px", color: "#435477", marginTop: "2px" }}>District Node: {s.district}</div>
                  
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginTop: "12px" }}>
                    <div style={{ background: "#fff", border: "1px solid #dce4ef", borderRadius: "5px", padding: "6px 8px" }}>
                      <div style={{ fontSize: "8.5px", color: "#435477", fontWeight: "800" }}>CURRENT STOCK</div>
                      <div style={{ fontSize: "12px", fontWeight: "700", color: "#08265f", marginTop: "1px" }}>{s.currentStock.toLocaleString()}</div>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #dce4ef", borderRadius: "5px", padding: "6px 8px" }}>
                      <div style={{ fontSize: "8.5px", color: "#435477", fontWeight: "800" }}>PROJECTED DEMAND</div>
                      <div style={{ fontSize: "12px", fontWeight: "700", color: "#e51624", marginTop: "1px" }}>{s.forecastDemand.toLocaleString()}</div>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #dce4ef", borderRadius: "5px", padding: "6px 8px" }}>
                      <div style={{ fontSize: "8.5px", color: "#435477", fontWeight: "800" }}>RUNOUT LIMIT</div>
                      <div style={{ fontSize: "12px", fontWeight: "800", color: s.severity === "critical" ? "#e51624" : "#f5820b", marginTop: "1px" }}>{s.daysLeft} days left</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* predicted overstock */}
          <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
            <div style={{ fontSize: "13px", fontWeight: "800", color: "#f5820b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              Predicted Overstock Capital Alerts
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {OVERSTOCKS.map((s, idx) => (
                <div key={idx} style={{
                  background: "#FFF7ED",
                  borderRadius: "7px",
                  padding: "16px",
                  border: "1px solid #FFEDD5",
                  borderLeft: "4px solid #f5820b"
                }}>
                  <div style={{ fontSize: "13.5px", fontWeight: "700", color: "#071d4b" }}>{s.sku}</div>
                  <div style={{ fontSize: "11.5px", color: "#435477", marginTop: "2px" }}>District Node: {s.district}</div>
                  
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginTop: "12px" }}>
                    <div style={{ background: "#fff", border: "1px solid #dce4ef", borderRadius: "5px", padding: "6px 8px" }}>
                      <div style={{ fontSize: "8.5px", color: "#435477", fontWeight: "800" }}>CURRENT STOCK</div>
                      <div style={{ fontSize: "12px", fontWeight: "700", color: "#08265f", marginTop: "1px" }}>{s.stock.toLocaleString()}</div>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #dce4ef", borderRadius: "5px", padding: "6px 8px" }}>
                      <div style={{ fontSize: "8.5px", color: "#435477", fontWeight: "800" }}>MONTHLY DEMAND</div>
                      <div style={{ fontSize: "12px", fontWeight: "700", color: "#435477", marginTop: "1px" }}>{s.forecast.toLocaleString()}</div>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #dce4ef", borderRadius: "5px", padding: "6px 8px" }}>
                      <div style={{ fontSize: "8.5px", color: "#435477", fontWeight: "800" }}>EXCESS CAPITAL</div>
                      <div style={{ fontSize: "12px", fontWeight: "800", color: "#f5820b", marginTop: "1px" }}>{s.excessDays} days overflow</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
