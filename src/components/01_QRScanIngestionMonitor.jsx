import { useState, useEffect } from "react";

const SOURCES = [
  { id: "manufacturer", label: "Manufacturer", color: "#0759d6", events: 0 },
  { id: "warehouse", label: "Warehouse / Bond", color: "#0759d6", events: 0 },
  { id: "retail", label: "Retail Shop", color: "#f5820b", events: 0 },
  { id: "enforcement", label: "Flying Squad", color: "#e51624", events: 0 },
  { id: "citizen", label: "Citizen App", color: "#f5820b", events: 0 },
];

const FLAGS = ["location_mismatch", "already_sold", "record_not_found"];

const SOURCE_META = {
  manufacturer: {
    subtitle: "Primary Source",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M5 21V9l5 3V9l5 3V5h4v16" />
        <path d="M8 17h1" />
        <path d="M12 17h1" />
        <path d="M16 17h1" />
      </svg>
    ),
  },
  warehouse: {
    subtitle: "Secondary Source",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M4 10 12 4l8 6" />
        <path d="M6 10v11" />
        <path d="M18 10v11" />
        <path d="M9 21v-7h6v7" />
        <path d="M8 10h8" />
      </svg>
    ),
  },
  retail: {
    subtitle: "Retail Channel",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 10h16l-1-5H5l-1 5Z" />
        <path d="M6 10v10" />
        <path d="M18 10v10" />
        <path d="M8 20v-6h4v6" />
        <path d="M14 14h2" />
      </svg>
    ),
  },
  enforcement: {
    subtitle: "Enforcement Source",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
        <circle cx="12" cy="10" r="2.3" />
        <path d="M8.5 16a4 4 0 0 1 7 0" />
      </svg>
    ),
  },
  citizen: {
    subtitle: "Public Source",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="2.8" width="10" height="18.4" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
};

function randomBetween(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

function generateEvent(id) {
  const brands = ["Royal Stag", "Officer's Choice", "McDowell's", "Kingfisher", "Haywards 5000", "Magic Moments"];
  const districts = ["Lucknow", "Kanpur", "Agra", "Varanasi", "Meerut", "Prayagraj"];
  const sizes = ["180ml", "375ml", "750ml", "1000ml"];
  const scannerTypes = ["retail_pos", "citizen", "enforcement", "warehouse"];
  const hasFlag = Math.random() < 0.08;
  return {
    id,
    qr_uid: "QRX" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    brand: brands[randomBetween(0, brands.length - 1)],
    district: districts[randomBetween(0, districts.length - 1)],
    size: sizes[randomBetween(0, sizes.length - 1)],
    scanner: scannerTypes[randomBetween(0, scannerTypes.length - 1)],
    flag: hasFlag ? FLAGS[randomBetween(0, FLAGS.length - 1)] : null,
    ts: new Date().toLocaleTimeString("en-IN"),
    source: SOURCES[randomBetween(0, SOURCES.length - 1)].id,
  };
}

function ArrowBadge({ inverse = false }) {
  return (
    <div style={{
      width: "30px",
      height: "30px",
      borderRadius: "50%",
      border: inverse ? "1px solid rgba(255,255,255,.5)" : "1px solid #b8c4d4",
      color: inverse ? "#fff" : "#8b9aad",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flex: "0 0 auto"
    }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17 17 7" />
        <path d="M9 7h8v8" />
      </svg>
    </div>
  );
}

function TrendText({ tone = "up", children }) {
  const color = tone === "down" ? "#ff4d47" : tone === "warn" ? "#ff8a1a" : "#22c76a";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "6px", color, fontSize: "12px", fontWeight: "800" }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {tone === "down" ? <path d="M12 5v14M5 12l7 7 7-7" /> : <path d="M12 19V5M5 12l7-7 7 7" />}
      </svg>
      <span>{children}</span>
    </div>
  );
}

function MiniBars({ color = "#22c76a" }) {
  const bars = [5, 8, 15, 10, 25, 33, 21, 41, 29, 50, 38, 31];
  return (
    <svg width="100" height="38" viewBox="0 0 132 58" aria-hidden="true">
      {bars.map((height, index) => (
        <rect
          key={index}
          x={index * 10 + 5}
          y={54 - height}
          width="3"
          height={height}
          rx="1.5"
          fill={color}
          opacity={index < 2 ? 0.55 : 1}
        />
      ))}
    </svg>
  );
}

function MiniLine({ color = "#ff4d47", filled = false }) {
  const path = "M5 42 C16 40 17 48 28 38 S45 25 55 31 68 47 82 30 96 34 108 12 126 31";
  return (
    <svg width="100" height="38" viewBox="0 0 132 58" aria-hidden="true">
      {filled && (
        <path
          d={`${path} L126 56 L5 56 Z`}
          fill={`url(#area-${color.replace("#", "")})`}
          opacity=".9"
        />
      )}
      {filled && (
        <defs>
          <linearGradient id={`area-${color.replace("#", "")}`} x1="0" y1="10" x2="0" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor={color} stopOpacity=".52" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
      )}
      <path d={path} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function QRScanIngestionMonitor() {
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({ total: 482310, rate: 0, errors: 12, flagged: 38 });
  const [sourceCounts, setSourceCounts] = useState({ manufacturer: 128450, warehouse: 87420, retail: 31280, enforcement: 2040, citizen: 1840 });
  const [running, setRunning] = useState(true);
  const [idCounter, setIdCounter] = useState(1);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      const batch = randomBetween(3, 9);
      setIdCounter(c => {
        const newEvents = Array.from({ length: batch }, (_, i) => generateEvent(c + i));
        setEvents(prev => [...newEvents, ...prev].slice(0, 60));
        setStats(s => ({
          total: s.total + batch,
          rate: randomBetween(380, 520),
          errors: s.errors + (Math.random() < 0.1 ? 1 : 0),
          flagged: s.flagged + newEvents.filter(e => e.flag).length,
        }));
        setSourceCounts(sc => {
          const updated = { ...sc };
          newEvents.forEach(e => { updated[e.source] = (updated[e.source] || 0) + 1; });
          return updated;
        });
        return c + batch;
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [running]);

  const totalSourceCount = Object.values(sourceCounts).reduce((a, b) => a + b, 0) || 1;

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f0f4f9", minHeight: "100vh", color: "#08265f", padding: "28px" }}>
      {/* Header Banner */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#f5820b", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase", marginBottom: "4px" }}>UP Excise Platform</div>
          <h1 style={{ margin: 0, fontSize: "24px", fontWeight: "800", color: "#071d4b" }}>QR Scan Event Ingestion Monitor</h1>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {/* Pulsing indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", background: running ? "#ECFDF5" : "#FEF2F2", border: `1px solid ${running ? "#A7F3D0" : "#FCA5A5"}`, padding: "6px 14px", borderRadius: "20px" }}>
            <span style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: running ? "#009d57" : "#e51624",
              display: "inline-block",
              boxShadow: running ? "0 0 8px #009d57" : "none"
            }} />
            <span style={{ fontSize: "12px", fontWeight: "700", color: running ? "#009d57" : "#e51624" }}>{running ? "LIVE FEED ACTIVE" : "PAUSED"}</span>
          </div>
          <button
            onClick={() => setRunning(r => !r)}
            style={{
              background: running ? "#fff" : "#031e49",
              border: "1px solid #dce4ef",
              color: running ? "#52617a" : "#fff",
              padding: "8px 16px",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: "700",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              boxShadow: "0 1px 3px rgba(28, 55, 90, .04)"
            }}
          >
            {running ? (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
                Pause
              </>
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                Resume
              </>
            )}
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(230px, 1fr))", gap: "20px", marginBottom: "28px" }}>
        {[
          {
            label: "Total QR Scans",
            value: stats.total.toLocaleString("en-IN"),
            primary: true,
            trend: <TrendText>12.4% <span style={{ color: "rgba(255,255,255,.68)", fontWeight: "700" }}>vs yesterday</span></TrendText>,
            chart: <MiniLine color="#4ea0ff" filled />,
            footer: [["Today", "14,221"], ["Avg / Hr", "593"]],
          },
          {
            label: "Scan Rate (Scans / Sec)",
            value: stats.rate.toLocaleString(),
            trend: <TrendText>8.3% <span style={{ color: "#7b8798", fontWeight: "700" }}>vs yesterday</span></TrendText>,
            chart: <MiniBars color="#22c76a" />,
            footer: [["Peak", "612/sec"], ["Avg / Min", "24,180"]],
          },
          {
            label: "Verification Errors",
            value: stats.errors.toLocaleString(),
            trend: <TrendText tone="down">18.2% <span style={{ color: "#7b8798", fontWeight: "700" }}>vs yesterday</span></TrendText>,
            chart: <MiniLine color="#ff4d47" />,
            footer: [["Today", stats.errors.toLocaleString()], ["This Week", "96"]],
          },
          {
            label: "Anomaly Flags",
            value: stats.flagged.toLocaleString(),
            trend: <TrendText tone="warn">5 New <span style={{ color: "#7b8798", fontWeight: "700" }}>today</span></TrendText>,
            chart: <MiniBars color="#ff8a1a" />,
            footer: [["Open", stats.flagged.toLocaleString()], ["Resolved", "132"]],
          },
        ].map((k) => (
          <div
            key={k.label}
            style={{
              minHeight: "218px",
              position: "relative",
              overflow: "hidden",
              background: k.primary ? "linear-gradient(145deg, #073383 0%, #08266d 48%, #06205c 100%)" : "#fff",
              border: k.primary ? "1px solid rgba(255,255,255,.16)" : "1px solid #e6ebf2",
              borderRadius: "8px",
              padding: "22px 22px 18px",
              boxShadow: k.primary ? "0 15px 32px rgba(5, 35, 100, .22)" : "0 12px 28px rgba(22, 42, 70, .08)",
              color: k.primary ? "#fff" : "#07111f",
            }}
          >
            {k.primary && (
              <>
                <div style={{ position: "absolute", inset: "auto -30px -42px 56px", height: "92px", background: "radial-gradient(circle, rgba(19,95,212,.52), rgba(7,35,96,0) 68%)" }} />
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "66px", background: "linear-gradient(180deg, rgba(21,73,166,0), rgba(5,29,89,.9))" }} />
              </>
            )}

            <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
              <div style={{ fontSize: "12px", lineHeight: 1.2, color: k.primary ? "#fff" : "#202b3a", fontWeight: "900", letterSpacing: "0" }}>
                {k.label.toUpperCase()}
              </div>
              <ArrowBadge inverse={k.primary} />
            </div>

            <div style={{ position: "relative", zIndex: 1, marginTop: "18px", fontSize: "34px", lineHeight: 1, color: k.primary ? "#fff" : "#050b18", fontWeight: "900", letterSpacing: "0", fontVariantNumeric: "tabular-nums" }}>
              {k.value}
            </div>

            <div style={{ position: "relative", zIndex: 2, marginTop: "18px", maxWidth: "190px" }}>
              {k.trend}
            </div>

            <div style={{
              position: "absolute",
              zIndex: 1,
              right: "22px",
              top: "104px",
              width: "104px",
              height: "42px",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              opacity: k.primary ? 0.9 : 1,
              pointerEvents: "none",
            }}>
              {k.chart}
            </div>

            <div style={{ position: "absolute", zIndex: 2, left: "22px", right: "22px", bottom: "18px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {k.footer.map(([label, value]) => (
                <div key={label} style={{
                  padding: k.primary ? "10px 8px 0 0" : 0,
                  borderTop: k.primary ? "1px solid rgba(255,255,255,.08)" : "0",
                }}>
                  <div style={{ fontSize: "11px", color: k.primary ? "rgba(255,255,255,.62)" : "#7b8798", fontWeight: "800" }}>{label}</div>
                  <div style={{ marginTop: "5px", fontSize: "16px", color: k.primary ? "#fff" : "#111827", fontWeight: "900" }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {/* Source Breakdown */}
        <div style={{ background: "#f8fbff", border: "1px solid #e7edf7", borderRadius: "8px", padding: "16px 12px", boxShadow: "0 8px 20px rgba(25, 45, 75, .06)" }}>
          <div style={{ fontSize: "13px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "18px", display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></svg>
            Ingestion Sources Breakdown
          </div>
          {SOURCES.map(s => {
            const count = sourceCounts[s.id] || 0;
            const pct = Math.round((count / totalSourceCount) * 100);
            const meta = SOURCE_META[s.id];
            return (
              <div
                key={s.id}
                style={{
                  position: "relative",
                  minHeight: "62px",
                  display: "grid",
                  gridTemplateColumns: "42px minmax(0, 1fr) auto auto",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "8px",
                  padding: "9px 12px",
                  border: "1px solid #e4ebf6",
                  borderRadius: "8px",
                  background: "#fff",
                  boxShadow: "0 6px 16px rgba(30, 54, 92, .07)",
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    display: "grid",
                    placeItems: "center",
                    borderRadius: "50%",
                    color: "#fff",
                    background: `linear-gradient(145deg, ${s.color}, ${s.color}cc)`,
                    boxShadow: `0 8px 20px ${s.color}35`,
                  }}
                >
                  {meta.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ color: "#162046", fontSize: "13px", fontWeight: "800", lineHeight: 1.1 }}>{s.label}</div>
                  <div style={{ marginTop: "3px", color: "#6d7da3", fontSize: "10.5px", fontWeight: "650" }}>{meta.subtitle}</div>
                  <div style={{ height: "4px", marginTop: "8px", borderRadius: "999px", background: "#e8ecfa", overflow: "hidden" }}>
                    <div style={{ width: `${pct}%`, height: "100%", borderRadius: "999px", background: s.color, transition: "width 0.4s ease" }} />
                  </div>
                </div>
                <div style={{ color: s.color, fontSize: "13px", fontWeight: "850", fontVariantNumeric: "tabular-nums" }}>
                  {count.toLocaleString("en-IN")}
                </div>
                <div
                  style={{
                    minWidth: "44px",
                    padding: "5px 8px",
                    borderRadius: "8px",
                    background: `${s.color}12`,
                    color: s.color,
                    fontSize: "12px",
                    fontWeight: "850",
                    textAlign: "center",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {pct}%
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Failure Feed */}
        <div style={{ background: "#fff", border: "1px solid #e4ebf6", borderRadius: "8px", padding: 0, overflow: "hidden", boxShadow: "0 8px 20px rgba(25, 45, 75, .06)" }}>
          <div style={{ height: "50px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px", borderBottom: "1px solid #eef2f7" }}>
            <div style={{ color: "#081a4a", fontSize: "13px", fontWeight: "900", letterSpacing: ".2px", textTransform: "uppercase" }}>Live Failure Feed</div>
            <div style={{ display: "flex", alignItems: "center", gap: "5px", color: "#ff2238", fontSize: "12px", fontWeight: "750" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M8 8a6 6 0 0 0 0 8" />
                <path d="M5 5a10 10 0 0 0 0 14" />
                <path d="M16 8a6 6 0 0 1 0 8" />
                <path d="M19 5a10 10 0 0 1 0 14" />
              </svg>
              Live
            </div>
          </div>

          <div style={{ position: "relative", padding: "8px 16px 12px 18px" }}>
            <div style={{ position: "absolute", left: "24px", top: "27px", bottom: "14px", width: "2px", background: "#e7edf7" }} />
            {[
              { title: "Location Mismatch", detail: "Route deviation detected", time: "09:42:31 PM", district: "Varanasi", color: "#ff2433", count: Math.max(1, Math.round(stats.flagged * 0.32)) },
              { title: "Duplicate Scan", detail: "Cloned QR label detected", time: "09:38:14 PM", district: "Lucknow", color: "#ff7a16", count: Math.max(1, Math.round(stats.flagged * 0.11)) },
              { title: "Counterfeit / Not Found", detail: "Not found in registry", time: "09:35:47 PM", district: "Kanpur", color: "#ff2433", count: Math.max(1, Math.round(stats.flagged * 0.05)) },
              { title: "Location Mismatch", detail: "Route deviation detected", time: "09:30:26 PM", district: "Prayagraj", color: "#ffc20d", count: Math.max(1, Math.round(stats.flagged * 0.18)) },
              { title: "Duplicate Scan", detail: "Cloned QR label detected", time: "09:27:11 PM", district: "Gorakhpur", color: "#ff2433", count: Math.max(1, Math.round(stats.flagged * 0.08)) },
            ].map((item, index, list) => (
              <div
                key={`${item.time}-${item.title}-${item.district}`}
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "20px minmax(0, 1fr) auto",
                  gap: "12px",
                  padding: "9px 0 10px",
                  borderBottom: index < list.length - 1 ? "1px solid #eef2f7" : "0",
                }}
              >
                <div style={{ position: "relative", zIndex: 1, paddingTop: "14px" }}>
                  <span style={{ display: "block", width: "14px", height: "14px", borderRadius: "50%", background: item.color, boxShadow: `0 0 0 3px ${item.color}14` }} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ color: "#67779d", fontSize: "11px", fontWeight: "750", lineHeight: 1 }}>{item.time}</div>
                  <div style={{ marginTop: "5px", color: "#102258", fontSize: "14px", fontWeight: "900", lineHeight: 1.1 }}>{item.title}</div>
                  <div style={{ marginTop: "5px", color: "#59709b", fontSize: "12px", fontWeight: "650", lineHeight: 1.2 }}>{item.detail}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "center", gap: "8px", minWidth: "78px" }}>
                  <span style={{ minWidth: "39px", padding: "6px 8px", borderRadius: "8px", background: `${item.color}12`, color: item.color, fontSize: "12px", fontWeight: "900", textAlign: "center" }}>
                    +{item.count}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "#506b9d", fontSize: "11.5px", fontWeight: "700" }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {item.district}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            style={{
              width: "100%",
              height: "48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
              border: 0,
              borderTop: "1px solid #eef2f7",
              borderRadius: 0,
              color: "#0759d6",
              background: "#fbfdff",
              fontSize: "13px",
              fontWeight: "850",
              cursor: "pointer",
            }}
          >
            View all incidents
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Live Event Feed */}
      <div style={{ marginTop: "24px", background: "#fff", border: "1px solid #dce4ef", borderRadius: "7px", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)" }}>
        <div style={{ fontSize: "13px", fontWeight: "800", color: "#071d4b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "6px" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
          Live Ingestion Event Stream
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #dce4ef", background: "#f0f4f9" }}>
                {["Timestamp", "QR UID", "Brand SKU", "Package Size", "District Scope", "Scanner POS", "Verification Status"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: "#435477", fontWeight: "700", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {events.slice(0, 10).map((e, idx) => (
                <tr key={e.id} style={{ borderBottom: "1px solid #edf3f9", background: idx === 0 && running ? "#FFF7ED" : "transparent", transition: "background 0.3s" }}>
                  <td style={{ padding: "10px 12px", color: "#0759d6", fontWeight: "700" }}>{e.ts}</td>
                  <td style={{ padding: "10px 12px", fontFamily: "'Courier New', Courier, monospace", color: "#08265f", fontWeight: "700", fontSize: "13.5px" }}>{e.qr_uid}</td>
                  <td style={{ padding: "10px 12px", fontWeight: "700" }}>{e.brand}</td>
                  <td style={{ padding: "10px 12px", color: "#435477" }}>{e.size}</td>
                  <td style={{ padding: "10px 12px", color: "#435477", fontWeight: "600" }}>{e.district}</td>
                  <td style={{ padding: "10px 12px", color: "#435477", fontFamily: "monospace" }}>{e.scanner}</td>
                  <td style={{ padding: "10px 12px" }}>
                    {e.flag ? (
                      <span style={{ background: "#FEF2F2", color: "#e51624", border: "1px solid #FCA5A5", padding: "3px 8px", borderRadius: "4px", fontSize: "10px", fontWeight: "800" }}>
                        {e.flag.replace(/_/g, " ").toUpperCase()}
                      </span>
                    ) : (
                      <span style={{ background: "#ECFDF5", color: "#009d57", border: "1px solid #A7F3D0", padding: "3px 8px", borderRadius: "4px", fontSize: "10px", fontWeight: "800" }}>
                        VERIFIED SECURE
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {events.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: "30px", textAlign: "center", color: "#435477", fontWeight: "600" }}>
                    Waiting for events. Mobile scanning active...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
