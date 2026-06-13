import { useState } from "react";

const DISTRICTS_GEO = [
  { name: "Lucknow", x: 52, y: 38, revenue: 18.4, stock: 48200, violations: 2, intensity: 0.95 },
  { name: "Kanpur", x: 44, y: 46, revenue: 15.8, stock: 41800, violations: 1, intensity: 0.82 },
  { name: "Agra", x: 28, y: 52, revenue: 13.2, stock: 37600, violations: 3, intensity: 0.70 },
  { name: "Varanasi", x: 72, y: 52, revenue: 11.6, stock: 29400, violations: 1, intensity: 0.62 },
  { name: "Meerut", x: 22, y: 22, revenue: 9.8, stock: 26100, violations: 4, intensity: 0.52 },
  { name: "Prayagraj", x: 60, y: 50, revenue: 8.9, stock: 22800, violations: 0, intensity: 0.48 },
  { name: "Gorakhpur", x: 74, y: 36, revenue: 7.4, stock: 19200, violations: 2, intensity: 0.40 },
  { name: "Aligarh", x: 30, y: 38, revenue: 6.8, stock: 17400, violations: 5, intensity: 0.36 },
  { name: "Mathura", x: 26, y: 46, revenue: 5.9, stock: 14800, violations: 1, intensity: 0.31 },
  { name: "Bareilly", x: 38, y: 24, revenue: 5.4, stock: 13200, violations: 2, intensity: 0.28 },
  { name: "Moradabad", x: 30, y: 18, revenue: 4.8, stock: 11600, violations: 1, intensity: 0.25 },
  { name: "Ghaziabad", x: 18, y: 28, revenue: 4.2, stock: 10400, violations: 3, intensity: 0.22 },
  { name: "Jhansi", x: 38, y: 64, revenue: 3.8, stock: 9200, violations: 0, intensity: 0.20 },
  { name: "Saharanpur", x: 22, y: 10, revenue: 3.4, stock: 8400, violations: 2, intensity: 0.18 },
];

const PERMITS_ACTIVE = [
  { id: "FL36-12389", from: { x: 44, y: 20 }, to: { x: 52, y: 38 }, status: "in_transit", qty: 18000 },
  { id: "FL36-12401", from: { x: 28, y: 52 }, to: { x: 28, y: 52 }, status: "delayed", qty: 960 },
  { id: "FL36-12415", from: { x: 60, y: 36 }, to: { x: 72, y: 52 }, status: "active", qty: 1200 },
  { id: "FL36-12398", from: { x: 36, y: 14 }, to: { x: 30, y: 18 }, status: "in_transit", qty: 24000 },
];

const VIOLATIONS_HOTSPOT = [
  { x: 30, y: 38, count: 5, label: "Aligarh — 5 violations" },
  { x: 22, y: 22, count: 4, label: "Meerut — 4 violations" },
  { x: 28, y: 52, count: 3, label: "Agra — 3 violations" },
];

const PERMIT_COLORS = { in_transit: "#58A6FF", delayed: "#F85149", active: "#3FB950" };

function intensityToColor(i) {
  const r = Math.round(30 + (1 - i) * 80);
  const g = Math.round(107 + i * 60);
  const b = Math.round(74 + i * 40);
  return `rgba(${Math.round(26 + i * 20)}, ${Math.round(107 * i + 40)}, ${Math.round(74 * i + 30)}, ${0.3 + i * 0.55})`;
}

export default function GISMapDashboard() {
  const [layer, setLayer] = useState("revenue");
  const [hover, setHover] = useState(null);
  const [showPermits, setShowPermits] = useState(true);
  const [showViolations, setShowViolations] = useState(true);

  const getValue = (d) => {
    if (layer === "revenue") return `₹${d.revenue}Cr`;
    if (layer === "stock") return `${(d.stock / 1000).toFixed(1)}K`;
    return `${d.violations} violations`;
  };

  const getBubbleSize = (d) => {
    if (layer === "revenue") return 8 + d.intensity * 22;
    if (layer === "stock") return 8 + (d.stock / 48200) * 22;
    return 8 + Math.min(d.violations * 4, 20);
  };

  const getBubbleColor = (d) => {
    if (layer === "violations") return d.violations > 3 ? "#F85149" : d.violations > 1 ? "#E3B341" : "#3FB950";
    return `rgba(46, 117, 182, ${0.4 + d.intensity * 0.5})`;
  };

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif", background: "#0D1117", minHeight: "100vh", color: "#E6EDF3", padding: 20 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 11, color: "#58A6FF", letterSpacing: 2, textTransform: "uppercase" }}>Geospatial Intelligence</div>
          <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700 }}>GIS / Map Dashboard</h1>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["revenue", "stock", "violations"].map(l => (
            <button key={l} onClick={() => setLayer(l)} style={{ padding: "5px 12px", borderRadius: 7, border: `1px solid ${layer === l ? "#58A6FF" : "#30363D"}`, background: layer === l ? "#58A6FF22" : "transparent", color: layer === l ? "#58A6FF" : "#8B949E", fontSize: 11, cursor: "pointer", fontWeight: layer === l ? 600 : 400 }}>
              {l === "revenue" ? "💰 Revenue" : l === "stock" ? "📦 Stock" : "🚨 Violations"}
            </button>
          ))}
          <div style={{ width: 1, background: "#30363D", margin: "0 4px" }} />
          <button onClick={() => setShowPermits(p => !p)} style={{ padding: "5px 12px", borderRadius: 7, border: `1px solid ${showPermits ? "#58A6FF44" : "#30363D"}`, background: showPermits ? "#1C3050" : "transparent", color: showPermits ? "#58A6FF" : "#8B949E", fontSize: 11, cursor: "pointer" }}>
            🚛 Permits
          </button>
          <button onClick={() => setShowViolations(v => !v)} style={{ padding: "5px 12px", borderRadius: 7, border: `1px solid ${showViolations ? "#F8514944" : "#30363D"}`, background: showViolations ? "#2D1515" : "transparent", color: showViolations ? "#F85149" : "#8B949E", fontSize: 11, cursor: "pointer" }}>
            ⚠️ Hotspots
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16 }}>
        {/* Map Canvas */}
        <div style={{ background: "#161B22", borderRadius: 12, border: "1px solid #30363D", position: "relative", overflow: "hidden" }}>
          <svg viewBox="0 0 100 80" style={{ width: "100%", height: "100%", minHeight: 420 }} preserveAspectRatio="xMidYMid meet">
            {/* UP state outline (simplified polygon) */}
            <polygon
              points="10,8 35,4 55,6 78,8 90,18 92,34 88,52 80,66 65,72 48,74 30,70 14,60 8,44 6,28"
              fill="#1C2840" stroke="#30363D" strokeWidth="0.5"
            />
            {/* Grid lines */}
            {[20, 40, 60, 80].map(v => (
              <g key={v}>
                <line x1={v} y1={0} x2={v} y2={80} stroke="#21262D" strokeWidth={0.3} />
                <line x1={0} y1={v} x2={100} y2={v} stroke="#21262D" strokeWidth={0.3} />
              </g>
            ))}

            {/* Active permit routes */}
            {showPermits && PERMITS_ACTIVE.map(p => (
              <g key={p.id}>
                <line
                  x1={p.from.x} y1={p.from.y} x2={p.to.x} y2={p.to.y}
                  stroke={PERMIT_COLORS[p.status]} strokeWidth={1.2} strokeDasharray={p.status === "delayed" ? "2,2" : "none"} opacity={0.7}
                />
                <circle cx={(p.from.x + p.to.x) / 2} cy={(p.from.y + p.to.y) / 2} r={1.5} fill={PERMIT_COLORS[p.status]} />
              </g>
            ))}

            {/* Violation hotspots */}
            {showViolations && VIOLATIONS_HOTSPOT.map((v, i) => (
              <g key={i}>
                <circle cx={v.x} cy={v.y} r={8} fill="#F85149" opacity={0.12} />
                <circle cx={v.x} cy={v.y} r={5} fill="#F85149" opacity={0.18} />
              </g>
            ))}

            {/* District bubbles */}
            {DISTRICTS_GEO.map(d => {
              const r = getBubbleSize(d);
              const isHover = hover === d.name;
              return (
                <g key={d.name} onMouseEnter={() => setHover(d.name)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
                  <circle cx={d.x} cy={d.y} r={r} fill={getBubbleColor(d)} stroke={isHover ? "#E6EDF3" : getBubbleColor(d)} strokeWidth={isHover ? 0.8 : 0.3} opacity={isHover ? 1 : 0.85} />
                  {(r > 14 || isHover) && (
                    <text x={d.x} y={d.y + 1} fontSize={isHover ? 4.5 : 3.8} fill="#E6EDF3" textAnchor="middle" fontWeight={isHover ? "bold" : "normal"}>
                      {d.name}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Map title */}
            <text x={50} y={78} fontSize={3.5} fill="#8B949E" textAnchor="middle">Uttar Pradesh — District View</text>
          </svg>

          {/* Hover Tooltip */}
          {hover && (() => {
            const d = DISTRICTS_GEO.find(x => x.name === hover);
            return d ? (
              <div style={{ position: "absolute", bottom: 16, left: 16, background: "#21262D", border: "1px solid #30363D", borderRadius: 8, padding: "10px 14px", minWidth: 180 }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{d.name}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                  {[["Revenue", `₹${d.revenue}Cr`], ["Stock", `${d.stock.toLocaleString()}`], ["Violations", d.violations], ["Intensity", `${Math.round(d.intensity * 100)}%`]].map(([k, v]) => (
                    <div key={k}><div style={{ fontSize: 9, color: "#8B949E" }}>{k}</div><div style={{ fontSize: 12, fontWeight: 600 }}>{v}</div></div>
                  ))}
                </div>
              </div>
            ) : null;
          })()}

          {/* Legend */}
          <div style={{ position: "absolute", top: 12, right: 12, background: "#21262D99", borderRadius: 8, padding: "8px 12px" }}>
            <div style={{ fontSize: 10, color: "#8B949E", marginBottom: 6 }}>Layer: {layer}</div>
            {layer === "violations" && (
              <>
                {[["#3FB950", "0–1"], ["#E3B341", "2–3"], ["#F85149", "4+"]].map(([c, l]) => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                    <span style={{ fontSize: 10 }}>{l}</span>
                  </div>
                ))}
              </>
            )}
            {showPermits && (
              <>
                <div style={{ fontSize: 10, color: "#8B949E", marginTop: 6, marginBottom: 4 }}>Permit Routes</div>
                {[["#3FB950", "Active"], ["#58A6FF", "In Transit"], ["#F85149", "Delayed"]].map(([c, l]) => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                    <div style={{ width: 16, height: 2, background: c }} />
                    <span style={{ fontSize: 10 }}>{l}</span>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Side Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Top Districts */}
          <div style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 12, color: "#8B949E", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Top 5 Districts</div>
            {DISTRICTS_GEO.sort((a, b) => b.revenue - a.revenue).slice(0, 5).map((d, i) => (
              <div key={d.name} onMouseEnter={() => setHover(d.name)} onMouseLeave={() => setHover(null)}
                style={{ padding: "6px 8px", borderRadius: 6, marginBottom: 4, background: hover === d.name ? "#21262D" : "transparent", cursor: "pointer", transition: "background 0.15s" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12 }}>{d.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#58A6FF" }}>₹{d.revenue}Cr</span>
                </div>
                <div style={{ height: 3, background: "#21262D", borderRadius: 2, marginTop: 4 }}>
                  <div style={{ height: "100%", width: `${d.intensity * 100}%`, background: "#2E75B6", borderRadius: 2 }} />
                </div>
              </div>
            ))}
          </div>

          {/* Active Permits */}
          <div style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 12, color: "#8B949E", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Active Permits</div>
            {PERMITS_ACTIVE.map(p => (
              <div key={p.id} style={{ background: "#21262D", borderRadius: 8, padding: "8px 10px", marginBottom: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                  <span style={{ fontSize: 11, fontFamily: "monospace", color: "#58A6FF" }}>{p.id}</span>
                  <span style={{ fontSize: 10, color: PERMIT_COLORS[p.status], fontWeight: 600 }}>{p.status.replace("_", " ").toUpperCase()}</span>
                </div>
                <div style={{ fontSize: 10, color: "#8B949E" }}>{p.qty.toLocaleString()} bottles</div>
              </div>
            ))}
          </div>

          {/* Violation Hotspots */}
          {showViolations && (
            <div style={{ background: "#161B22", border: "1px solid #F8514933", borderRadius: 12, padding: 14 }}>
              <div style={{ fontSize: 12, color: "#F85149", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Violation Hotspots</div>
              {VIOLATIONS_HOTSPOT.map((v, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: "1px solid #21262D" }}>
                  <span style={{ fontSize: 11 }}>{v.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#F85149" }}>{v.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
