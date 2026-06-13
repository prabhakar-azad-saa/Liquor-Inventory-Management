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

const COMPLIANCE_ALERTS = [
  { type: "Permit Violations", count: 3, color: "#ea580c", bg: "rgba(234, 88, 12, 0.06)" },
  { type: "Diversions Detected", count: 7, color: "#df1c1c", bg: "rgba(223, 28, 28, 0.06)" },
  { type: "Counterfeit Flags", count: 2, color: "#2563eb", bg: "rgba(37, 99, 235, 0.06)" },
  { type: "Stale Inventory Nodes", count: 18, color: "#d97706", bg: "rgba(217, 119, 6, 0.06)" },
];

const REVENUE_TREND = [38.2, 41.8, 39.6, 44.2, 47.8, 52.1, 48.6, 53.4, 58.2, 54.8, 61.2, 62.4];
const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];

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

export default function CommissionerDashboard() {
  const [dateRange, setDateRange] = useState("today");

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", background: "#f8fafc", minHeight: "100vh", color: "#1e293b", padding: "32px" }}>
      
      {/* High-Level Command Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#ea580c", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>UP Excise Department</div>
          <h1 style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.5px" }}>Commissioner Executive Overview</h1>
        </div>
        
        {/* Modern Compound Tab Switcher */}
        <div style={{ display: "flex", background: "#f1f5f9", borderRadius: "10px", padding: "4px", border: "1px solid #e2e8f0" }}>
          {["today", "wtd", "mtd", "ytd"].map(r => (
            <button
              key={r}
              onClick={() => setDateRange(r)}
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "8px",
                fontSize: "12px",
                cursor: "pointer",
                background: dateRange === r ? "#ffffff" : "transparent",
                color: dateRange === r ? "#0f172a" : "#64748b",
                fontWeight: "600",
                textTransform: "uppercase",
                boxShadow: dateRange === r ? "0 1px 3px rgba(0, 0, 0, 0.05)" : "none",
                transition: "all 0.15s cubic-bezier(0.16, 1, 0.3, 1)"
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* State Fiscal Performance Indicators */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginBottom: "24px" }}>
        {[
          { label: "State Revenue Today", value: `₹${METRICS.revenue.today} ${METRICS.revenue.unit}`, sub: "+8.2% vs yesterday", color: "#059669" },
          { label: "Revenue Month-To-Date (MTD)", value: `₹${METRICS.revenue.mtd} ${METRICS.revenue.unit}`, sub: "+4.7% vs last month", color: "#2563eb" },
          { label: "Revenue Year-To-Date (YTD)", value: `₹${METRICS.revenue.ytd} ${METRICS.revenue.unit}`, sub: "+12.3% vs last year", color: "#ea580c" },
        ].map((m) => (
          <div key={m.label} style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "24px",
            boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)"
          }}>
            <div style={{ fontSize: "32px", fontWeight: "800", color: "#0f172a", letterSpacing: "-1px", fontVariantNumeric: "tabular-nums" }}>{m.value}</div>
            <div style={{ fontSize: "11px", color: "#64748b", fontWeight: "700", marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>{m.label}</div>
            <div style={{ fontSize: "12px", color: "#059669", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px", marginTop: "16px" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="18 15 12 9 6 15" /></svg>
              {m.sub}
            </div>
          </div>
        ))}
      </div>

      {/* State Inventory Telemetry Matrix */}
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "24px", marginBottom: "24px", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)" }}>
        <div style={{ fontSize: "12px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>State Inventory Stock Breakdown</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          {[
            { label: "Manufacturer stock", value: METRICS.inventory.manufacturer, color: "#2563eb" },
            { label: "Warehouse / Bond stock", value: METRICS.inventory.warehouse, color: "#3b82f6" },
            { label: "Retail Shops stock", value: METRICS.inventory.retail, color: "#ea580c" },
            { label: "In Transit stock", value: METRICS.inventory.transit, color: "#d97706" },
          ].map((inv) => (
            <div key={inv.label} style={{ background: "#f8fafc", borderRadius: "10px", padding: "14px 18px", border: "1px solid #e2e8f0" }}>
              <div style={{ fontSize: "22px", fontWeight: "800", color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>
                {(inv.value / 1000).toLocaleString("en-IN", { maximumFractionDigits: 0 })}K
              </div>
              <div style={{ fontSize: "10.5px", color: "#64748b", fontWeight: "700", marginTop: "2px", textTransform: "uppercase", letterSpacing: "0.3px" }}>{inv.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Structural Bento Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px", marginBottom: "24px" }}>
        
        {/* Top Brands Panel */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "24px", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)" }}>
          <div style={{ fontSize: "12px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "18px" }}>Top Performing Brands</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {TOP_BRANDS.map((b, i) => (
              <div key={b.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "22px", height: "22px", borderRadius: "6px", background: "#f1f5f9", fontSize: "11px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}>{i + 1}</span>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "600", color: "#0f172a" }}>{b.name}</div>
                    <div style={{ fontSize: "11.5px", color: "#64748b", marginTop: "1px" }}>{b.share}% share</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>{(b.sales / 1000).toFixed(0)}K</div>
                  <div style={{ fontSize: "11px", color: b.up ? "#059669" : "#df1c1c", fontWeight: "600", marginTop: "1px" }}>{b.up ? "▲ Up" : "▼ Down"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Districts Bar Array */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "24px", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)" }}>
          <div style={{ fontSize: "12px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "18px" }}>Top Districts by Revenue</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {TOP_DISTRICTS.map((d) => {
              const max = Math.max(...TOP_DISTRICTS.map(x => x.revenue));
              return (
                <div key={d.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: "#0f172a" }}>{d.name}</span>
                    <span style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>
                      ₹{d.revenue} Cr <span style={{ color: d.change >= 0 ? "#059669" : "#df1c1c", fontSize: "11px", fontWeight: "600", marginLeft: "4px" }}>{d.change >= 0 ? "▲" : "▼"}{Math.abs(d.change)}%</span>
                    </span>
                  </div>
                  <div style={{ height: "5px", background: "#f1f5f9", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(d.revenue / max) * 100}%`, background: "#2563eb", borderRadius: "3px" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security and Compliance Alerts Panel */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "24px", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)" }}>
          <div style={{ fontSize: "12px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "18px" }}>Compliance & Security Alerts</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {COMPLIANCE_ALERTS.map(a => (
              <div key={a.type} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: a.bg,
                borderRadius: "10px",
                padding: "12px 16px",
                border: `1px solid ${a.color}15`
              }}>
                <span style={{ fontSize: "12.5px", color: "#334155", fontWeight: "600" }}>{a.type}</span>
                <span style={{ fontSize: "20px", fontWeight: "800", color: a.color, fontVariantNumeric: "tabular-nums" }}>{a.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Observation-Grade Curve Metrics Visualization */}
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "24px", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)" }}>
        <div style={{ fontSize: "12px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "20px" }}>Monthly Revenue Trend (₹ Crores)</div>
        
        <div style={{ position: "relative" }}>
          <svg viewBox="0 0 700 130" style={{ width: "100%", height: "150px", overflow: "visible" }}>
            <defs>
              <linearGradient id="commRevGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.00" />
              </linearGradient>
            </defs>

            {/* Sharp Horizontal Grid Guides */}
            {[20, 50, 80, 110].map(y => (
              <g key={y}>
                <line x1="35" y1={y} x2="685" y2={y} stroke="#f1f5f9" strokeWidth="1.5" />
                <text x="22" y={y + 3} fontSize="9.5" fill="#94a3b8" textAnchor="end" fontWeight="600" style={{ fontVariantNumeric: "tabular-nums" }}>
                  ₹{Math.round((110 - y) * 0.5 + 35)}C
                </text>
              </g>
            ))}

            {/* Continuous X-Axis Labels */}
            {REVENUE_TREND.map((v, i) => {
              const x = (i / (REVENUE_TREND.length - 1)) * 640 + 45;
              return <text key={i} x={x} y="130" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="600">{MONTHS[i]}</text>;
            })}

            {/* Render Fluid Cubic Tracking Path */}
            {(() => {
              const points = REVENUE_TREND.map((v, i) => {
                const x = (i / (REVENUE_TREND.length - 1)) * 640 + 45;
                const y = 110 - ((v - 35) / 30) * 90;
                return { x, y };
              });

              const lineD = getBezierPath(points);
              const areaD = `${lineD} L ${points[points.length - 1].x} 110 L ${points[0].x} 110 Z`;

              return (
                <g>
                  <path d={areaD} fill="url(#commRevGrad)" />
                  <path d={lineD} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
                  {points.map((pt, i) => {
                    const isLast = i === points.length - 1;
                    return (
                      <circle
                        key={i}
                        cx={pt.x}
                        cy={pt.y}
                        r={isLast ? "4.5" : "3.5"}
                        fill={isLast ? "#059669" : "#ffffff"}
                        stroke={isLast ? "#059669" : "#2563eb"}
                        strokeWidth="2.5"
                      />
                    );
                  })}
                </g>
              );
            })()}
          </svg>
        </div>
      </div>
    </div>
  );
}