import { useState } from "react";

// Geographically calibrated coordinates for Uttar Pradesh (scaled to 1000x700 canvas)
const DISTRICTS_GEO = [
  { name: "Saharanpur", x: 190, y: 80, revenue: 3.4, stock: 8400, violations: 2, intensity: 0.18 },
  { name: "Moradabad",  x: 320, y: 140, revenue: 4.8, stock: 11600, violations: 1, intensity: 0.25 },
  { name: "Meerut",     x: 170, y: 170, revenue: 9.8, stock: 26100, violations: 4, intensity: 0.52 },
  { name: "Ghaziabad",  x: 130, y: 200, revenue: 4.2, stock: 10400, violations: 3, intensity: 0.22 },
  { name: "Bareilly",   x: 410, y: 210, revenue: 5.4, stock: 13200, violations: 2, intensity: 0.28 },
  { name: "Aligarh",    x: 210, y: 280, revenue: 6.8, stock: 17400, violations: 5, intensity: 0.36 },
  { name: "Mathura",    x: 160, y: 320, revenue: 5.9, stock: 14800, violations: 1, intensity: 0.31 },
  { name: "Agra",       x: 190, y: 360, revenue: 13.2, stock: 37600, violations: 3, intensity: 0.70 },
  { name: "Lucknow",    x: 550, y: 350, revenue: 18.4, stock: 48200, violations: 2, intensity: 0.95 },
  { name: "Kanpur",     x: 500, y: 410, revenue: 15.8, stock: 41800, violations: 1, intensity: 0.82 },
  { name: "Jhansi",     x: 340, y: 550, revenue: 3.8, stock: 9200, violations: 0, intensity: 0.20 },
  { name: "Gorakhpur",  x: 820, y: 340, revenue: 7.4, stock: 19200, violations: 2, intensity: 0.40 },
  { name: "Prayagraj",  x: 680, y: 480, revenue: 8.9, stock: 22800, violations: 0, intensity: 0.48 },
  { name: "Varanasi",   x: 790, y: 490, revenue: 11.6, stock: 29400, violations: 1, intensity: 0.62 },
];

// Active permits connecting correct geographic points
const PERMITS_ACTIVE = [
  { id: "FL36-12389", from: { x: 170, y: 170 }, to: { x: 550, y: 350 }, status: "in_transit", qty: 18000, label: "Meerut → Lucknow" },
  { id: "FL36-12401", from: { x: 190, y: 360 }, to: { x: 190, y: 360 }, status: "delayed", qty: 960, label: "Agra Static Hold" },
  { id: "FL36-12415", from: { x: 550, y: 350 }, to: { x: 790, y: 490 }, status: "active", qty: 1200, label: "Lucknow → Varanasi" },
  { id: "FL36-12398", from: { x: 410, y: 210 }, to: { x: 320, y: 140 }, status: "in_transit", qty: 24000, label: "Bareilly → Moradabad" },
];

const VIOLATIONS_HOTSPOT = [
  { x: 210, y: 280, count: 5, label: "Aligarh - 5 violations" },
  { x: 170, y: 170, count: 4, label: "Meerut - 4 violations" },
  { x: 190, y: 360, count: 3, label: "Agra - 3 violations" },
];

const PERMIT_COLORS = { in_transit: "#2563eb", delayed: "#ef4444", active: "#10b981" };

export default function GISMapDashboard() {
  const [layer, setLayer] = useState("revenue");
  const [hover, setHover] = useState(null);
  const [showPermits, setShowPermits] = useState(true);
  const [showViolations, setShowViolations] = useState(true);

  const getBubbleSize = (d) => {
    if (layer === "revenue") return 14 + d.intensity * 24;
    if (layer === "stock") return 14 + (d.stock / 48200) * 24;
    return 14 + Math.min(d.violations * 5, 25);
  };

  const getBubbleColor = (d) => {
    if (layer === "violations") {
      return d.violations > 3 ? "#ef4444" : d.violations > 1 ? "#f59e0b" : "#10b981";
    }
    return `rgba(37, 99, 235, ${0.15 + d.intensity * 0.7})`;
  };

  const topDistricts = [...DISTRICTS_GEO].sort((a, b) => b.revenue - a.revenue).slice(0, 5);

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", background: "#f8fafc", minHeight: "100vh", padding: "32px", color: "#1e293b" }}>
      
      {/* Header Panel */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", marginBottom: "32px", flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: "12px", color: "#2563eb", letterSpacing: "2px", fontWeight: "700", textTransform: "uppercase" }}>State Operations Map</div>
          <h1 style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.5px" }}>GIS Logistics & Revenue Command</h1>
        </div>

        {/* Dynamic Controls Layout */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center", background: "#ffffff", padding: "6px", borderRadius: "12px", border: "1px solid #e2e8f0", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
          {["revenue", "stock", "violations"].map((l) => (
            <button
              key={l}
              onClick={() => setLayer(l)}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                background: layer === l ? "#0f172a" : "transparent",
                color: layer === l ? "#ffffff" : "#64748b",
                fontSize: "12px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "all 0.15s ease"
              }}
            >
              {l === "revenue" ? "Revenue View" : l === "stock" ? "Stock Registry" : "Alert Density"}
            </button>
          ))}

          <div style={{ width: "1px", height: "20px", background: "#e2e8f0", margin: "0 6px" }} />

          <button
            onClick={() => setShowPermits((p) => !p)}
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
              background: showPermits ? "#eff6ff" : "#ffffff",
              color: showPermits ? "#2563eb" : "#64748b",
              fontSize: "12px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Transit Paths
          </button>

          <button
            onClick={() => setShowViolations((v) => !v)}
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
              background: showViolations ? "#fef2f2" : "#ffffff",
              color: showViolations ? "#ef4444" : "#64748b",
              fontSize: "12px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Risk Hotspots
          </button>
        </div>
      </div>

      {/* Primary Layout Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "32px", alignItems: "start" }}>
        
        {/* Geographic Map Window */}
        <div style={{ background: "#ffffff", borderRadius: "20px", border: "1px solid #e2e8f0", position: "relative", overflow: "hidden", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.02)" }}>
          <svg viewBox="0 0 1000 700" style={{ width: "100%", height: "auto", display: "block" }} preserveAspectRatio="xMidYMid meet">
            
            {/* Topographic Dotted Overlay Grid */}
            <defs>
              <pattern id="dotGrid" width="25" height="25" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#cbd5e1" opacity="0.6" />
              </pattern>
            </defs>
            <rect width="1000" height="700" fill="url(#dotGrid)" />

            {/* Simulated Regional UP Boundary Border Contour */}
            <path
              d="M 120 180 Q 150 60 210 50 Q 320 100 380 120 T 560 140 Q 640 220 750 210 T 880 270 Q 940 380 860 480 T 780 580 Q 650 640 500 580 T 310 540 Q 250 590 180 500 T 110 320 Z"
              fill="#f8fafc"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="4,4"
            />

            {/* Clean Curved Logistical Routes */}
            {showPermits && PERMITS_ACTIVE.map((p) => {
              const mx = (p.from.x + p.to.x) / 2;
              const my = (p.from.y + p.to.y) / 2 - 40; // Curve elevation factor
              return (
                <g key={p.id}>
                  <path
                    d={`M ${p.from.x} ${p.from.y} Q ${mx} ${my} ${p.to.x} ${p.to.y}`}
                    fill="none"
                    stroke={PERMIT_COLORS[p.status]}
                    strokeWidth={p.status === "delayed" ? 2 : 2.5}
                    strokeDasharray={p.status === "delayed" ? "5,5" : "none"}
                    opacity={0.75}
                  />
                  {/* Dynamic Midpoint Beacon Tracking */}
                  <circle cx={mx} cy={my + 20} r={4} fill={PERMIT_COLORS[p.status]} />
                  <circle cx={mx} cy={my + 20} r={10} fill="none" stroke={PERMIT_COLORS[p.status]} strokeWidth={1.5} opacity={0.3} />
                </g>
              );
            })}

            {/* Transparent Incident Radiation Circles */}
            {showViolations && VIOLATIONS_HOTSPOT.map((v) => (
              <g key={v.label}>
                <circle cx={v.x} cy={v.y} r={45} fill="#ef4444" opacity={0.05} />
                <circle cx={v.x} cy={v.y} r={20} fill="#ef4444" opacity={0.09} />
              </g>
            ))}

            {/* Interactive District Enterprise Anchors */}
            {DISTRICTS_GEO.map((d) => {
              const r = getBubbleSize(d);
              const isHover = hover === d.name;
              return (
                <g key={d.name} onMouseEnter={() => setHover(d.name)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
                  {isHover && (
                    <circle cx={d.x} cy={d.y} r={r + 6} fill="none" stroke="#2563eb" strokeWidth={2} opacity={0.35} />
                  )}
                  <circle
                    cx={d.x}
                    cy={d.y}
                    r={r}
                    fill={getBubbleColor(d)}
                    stroke={isHover ? "#0f172a" : "#ffffff"}
                    strokeWidth={isHover ? 2 : 1.5}
                    style={{ transition: "all 0.15s ease-out" }}
                  />
                  <text
                    x={d.x}
                    y={d.y - r - 8}
                    fontSize="12px"
                    fill={isHover ? "#0f172a" : "#64748b"}
                    textAnchor="middle"
                    fontWeight={isHover ? "700" : "600"}
                  >
                    {d.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Dynamic Popup Hud */}
          {hover && (() => {
            const d = DISTRICTS_GEO.find((x) => x.name === hover);
            return d ? (
              <div style={{ position: "absolute", bottom: "24px", left: "24px", background: "rgba(255, 255, 255, 0.96)", backdropFilter: "blur(8px)", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px", minWidth: "260px", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}>
                <div style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a", marginBottom: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span>{d.name} Hub</span>
                  <span style={{ fontSize: "10px", background: "#f1f5f9", padding: "2px 8px", borderRadius: "4px", color: "#64748b", fontWeight: "700" }}>Active Sector</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  {[
                    ["Revenue Generated", `₹${d.revenue} Cr`],
                    ["Stockpile Index", d.stock.toLocaleString()],
                    ["System Alerts", d.violations],
                    ["Activity Flow", `${Math.round(d.intensity * 100)}%`],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div style={{ fontSize: "10px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" }}>{k}</div>
                      <div style={{ fontSize: "14px", fontWeight: "700", color: "#1e293b", marginTop: "2px" }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null;
          })()}

          {/* Floating Map Legend Grid */}
          <div style={{ position: "absolute", top: "24px", right: "24px", background: "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(4px)", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "14px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", width: "170px" }}>
            <div style={{ fontSize: "10px", color: "#64748b", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px" }}>Active Indicator</div>
            
            {layer === "violations" ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {[["#10b981", "Normal Risk"], ["#f59e0b", "Attention Area"], ["#ef4444", "Critical Priority"]].map(([c, l]) => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: c }} />
                    <span style={{ fontSize: "11px", fontWeight: "600", color: "#475569" }}>{l}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgba(37, 99, 235, 0.4)" }} />
                <span style={{ fontSize: "11px", fontWeight: "600", color: "#475569" }}>Regional Node</span>
              </div>
            )}

            {showPermits && (
              <div style={{ marginTop: "12px", borderTop: "1px solid #e2e8f0", paddingTop: "10px" }}>
                <div style={{ fontSize: "9px", color: "#64748b", fontWeight: "700", marginBottom: "6px" }}>VECTORS</div>
                {[["#10b981", "Active Route"], ["#2563eb", "Standard Flight"], ["#ef4444", "Delayed Hold"]].map(([c, l]) => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                    <div style={{ width: "14px", height: "3px", borderRadius: "2px", background: c }} />
                    <span style={{ fontSize: "11px", fontWeight: "600", color: "#475569" }}>{l}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Informative Sideboard Panels */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          {/* Top Performers Metric List */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.01)" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Top Performing Sectors</div>
            {topDistricts.map((d) => (
              <div
                key={d.name}
                onMouseEnter={() => setHover(d.name)}
                onMouseLeave={() => setHover(null)}
                style={{
                  padding: "10px 12px",
                  borderRadius: "8px",
                  marginBottom: "4px",
                  background: hover === d.name ? "#f8fafc" : "transparent",
                  cursor: "pointer",
                  transition: "background 0.15s ease"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "14px", fontWeight: "600", color: "#334155" }}>{d.name}</span>
                  <span style={{ fontSize: "14px", fontWeight: "700", color: "#2563eb" }}>₹{d.revenue} Cr</span>
                </div>
                <div style={{ height: "6px", background: "#f1f5f9", borderRadius: "3px", marginTop: "8px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${d.intensity * 100}%`, background: "#2563eb", borderRadius: "3px" }} />
                </div>
              </div>
            ))}
          </div>

          {/* Connected Fleet Systems */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Fleet Vectors In-Transit</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {PERMITS_ACTIVE.map((p) => (
                <div key={p.id} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                    <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#0f172a", fontWeight: "700" }}>{p.id}</span>
                    <span style={{ fontSize: "10px", color: PERMIT_COLORS[p.status], fontWeight: "700", textTransform: "uppercase", background: "#ffffff", padding: "2px 8px", borderRadius: "4px", border: "1px solid #e2e8f0" }}>
                      {p.status.replace("_", " ")}
                    </span>
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748b", display: "flex", justifyContent: "space-between" }}>
                    <span>{p.label}</span>
                    <strong style={{ color: "#1e293b" }}>{p.qty.toLocaleString()} units</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Operational Warnings exceptions */}
          {showViolations && (
            <div style={{ background: "#ffffff", border: "1px solid #fee2e2", borderRadius: "16px", padding: "20px" }}>
              <div style={{ fontSize: "13px", fontWeight: "700", color: "#dc2626", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Active Threat Alerts</div>
              {VIOLATIONS_HOTSPOT.map((v) => (
                <div key={v.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f1f5f9", fontSize: "13px" }}>
                  <span style={{ color: "#475569", fontWeight: "600" }}>{v.label.split(" - ")[0]} Hub</span>
                  <span style={{ fontWeight: "700", color: "#dc2626", background: "#fef2f2", padding: "2px 8px", borderRadius: "4px" }}>{v.count} Critical</span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}