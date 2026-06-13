import { useState, useEffect } from "react";

const SOURCES = [
  { id: "manufacturer", label: "Manufacturer", color: "#1a6b4a", events: 0 },
  { id: "warehouse", label: "Warehouse / Bond", color: "#2E75B6", events: 0 },
  { id: "retail", label: "Retail Shop", color: "#7B2D8B", events: 0 },
  { id: "enforcement", label: "Flying Squad", color: "#C00000", events: 0 },
  { id: "citizen", label: "Citizen App", color: "#E07B00", events: 0 },
];

const FLAGS = ["location_mismatch", "already_sold", "record_not_found"];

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

export default function QRScanIngestionMonitor() {
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({ total: 482310, rate: 0, errors: 12, flagged: 38 });
  const [sourceCounts, setSourceCounts] = useState({ manufacturer: 0, warehouse: 0, retail: 0, enforcement: 0, citizen: 0 });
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
    }, 800);
    return () => clearInterval(interval);
  }, [running]);

  const totalSourceCount = Object.values(sourceCounts).reduce((a, b) => a + b, 0) || 1;

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#0D1117", minHeight: "100vh", color: "#E6EDF3", padding: "20px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 11, color: "#58A6FF", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>UP Excise Platform</div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#E6EDF3" }}>QR Scan Event Ingestion Monitor</h1>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: running ? "#3FB950" : "#F85149", marginTop: 6, boxShadow: running ? "0 0 8px #3FB950" : "none" }} />
          <span style={{ fontSize: 12, color: running ? "#3FB950" : "#F85149" }}>{running ? "LIVE" : "PAUSED"}</span>
          <button
            onClick={() => setRunning(r => !r)}
            style={{ background: running ? "#21262D" : "#388BFD22", border: "1px solid #30363D", color: running ? "#E6EDF3" : "#58A6FF", padding: "4px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}
          >
            {running ? "⏸ Pause" : "▶ Resume"}
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Total Events Ingested", value: stats.total.toLocaleString("en-IN"), color: "#58A6FF", icon: "📥" },
          { label: "Events / Second", value: stats.rate.toLocaleString(), color: "#3FB950", icon: "⚡" },
          { label: "Parse Errors", value: stats.errors.toLocaleString(), color: "#F85149", icon: "⚠️" },
          { label: "Flagged Events", value: stats.flagged.toLocaleString(), color: "#E3B341", icon: "🚩" },
        ].map(k => (
          <div key={k.label} style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 10, padding: "14px 16px" }}>
            <div style={{ fontSize: 18, marginBottom: 4 }}>{k.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: k.color, fontVariantNumeric: "tabular-nums" }}>{k.value}</div>
            <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {/* Source Breakdown */}
        <div style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 10, padding: 16 }}>
          <div style={{ fontSize: 12, color: "#8B949E", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>Events by Source</div>
          {SOURCES.map(s => {
            const count = sourceCounts[s.id] || 0;
            const pct = Math.round((count / totalSourceCount) * 100);
            return (
              <div key={s.id} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: "#E6EDF3" }}>{s.label}</span>
                  <span style={{ fontSize: 12, color: s.color, fontWeight: 600 }}>{count.toLocaleString()} ({pct}%)</span>
                </div>
                <div style={{ height: 5, background: "#21262D", borderRadius: 3 }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: s.color, borderRadius: 3, transition: "width 0.4s ease" }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Anomaly Flags */}
        <div style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 10, padding: 16 }}>
          <div style={{ fontSize: 12, color: "#8B949E", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>Anomaly Flags Detected</div>
          {[
            { flag: "location_mismatch", label: "Location Mismatch", color: "#E3B341", count: Math.round(stats.flagged * 0.5) },
            { flag: "already_sold", label: "Already Sold (Clone)", color: "#F85149", count: Math.round(stats.flagged * 0.3) },
            { flag: "record_not_found", label: "Record Not Found (Fake)", color: "#FF7B72", count: Math.round(stats.flagged * 0.2) },
          ].map(f => (
            <div key={f.flag} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#21262D", borderRadius: 8, padding: "10px 14px", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: f.color }} />
                <span style={{ fontSize: 12 }}>{f.label}</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: f.color }}>{f.count}</span>
            </div>
          ))}
          <div style={{ marginTop: 12, padding: "10px 14px", background: "#0D1117", borderRadius: 8, border: "1px solid #30363D" }}>
            <div style={{ fontSize: 11, color: "#8B949E" }}>Dead-letter Queue</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#58A6FF", marginTop: 2 }}>{stats.errors} events pending retry</div>
          </div>
        </div>
      </div>

      {/* Live Event Feed */}
      <div style={{ marginTop: 12, background: "#161B22", border: "1px solid #30363D", borderRadius: 10, padding: 16 }}>
        <div style={{ fontSize: 12, color: "#8B949E", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Live Event Feed</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #30363D" }}>
                {["Time", "QR UID", "Brand", "Size", "District", "Scanner", "Status"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "4px 10px", color: "#8B949E", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {events.slice(0, 12).map((e, i) => (
                <tr key={e.id} style={{ borderBottom: "1px solid #21262D", background: i === 0 ? "#1C2128" : "transparent", transition: "background 0.3s" }}>
                  <td style={{ padding: "5px 10px", color: "#58A6FF" }}>{e.ts}</td>
                  <td style={{ padding: "5px 10px", fontFamily: "monospace", color: "#3FB950" }}>{e.qr_uid}</td>
                  <td style={{ padding: "5px 10px" }}>{e.brand}</td>
                  <td style={{ padding: "5px 10px", color: "#8B949E" }}>{e.size}</td>
                  <td style={{ padding: "5px 10px" }}>{e.district}</td>
                  <td style={{ padding: "5px 10px", color: "#8B949E" }}>{e.scanner}</td>
                  <td style={{ padding: "5px 10px" }}>
                    {e.flag
                      ? <span style={{ background: "#F8514922", color: "#F85149", padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 600 }}>{e.flag.replace(/_/g, " ").toUpperCase()}</span>
                      : <span style={{ background: "#3FB95022", color: "#3FB950", padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 600 }}>OK</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
