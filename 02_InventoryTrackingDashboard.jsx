import { useState } from "react";

const INVENTORY = [
  { node: "Manufacturers", icon: "🏭", stock: 1284500, in: 42000, out: 38500, transit: 12000, color: "#1a6b4a", change: +3.2 },
  { node: "Warehouses / Bonds", icon: "🏢", stock: 874200, in: 38500, out: 29800, transit: 8400, color: "#2E75B6", change: -1.1 },
  { node: "Retail Shops", icon: "🏪", stock: 312800, in: 29800, out: 27400, transit: 0, color: "#7B2D8B", change: +0.8 },
  { node: "In Transit", icon: "🚛", stock: 20400, in: 0, out: 0, transit: 20400, color: "#E07B00", change: +5.3 },
];

const STALE = [
  { location: "Bond-12, Agra", sku: "Royal Stag 750ml", qty: 2400, days: 47 },
  { location: "Retail-089, Kanpur", sku: "Kingfisher 650ml", qty: 180, days: 38 },
  { location: "Bond-07, Meerut", sku: "McDowell's 375ml", qty: 1100, days: 35 },
  { location: "Retail-234, Varanasi", sku: "Magic Moments 180ml", qty: 310, days: 33 },
  { location: "Bond-03, Lucknow", sku: "Officer's Choice 1L", qty: 750, days: 31 },
];

const DISTRICTS = [
  { name: "Lucknow", stock: 48200, change: +2.1 },
  { name: "Kanpur", stock: 41800, change: -0.8 },
  { name: "Agra", stock: 37600, change: +4.2 },
  { name: "Varanasi", stock: 29400, change: +1.5 },
  { name: "Meerut", stock: 26100, change: -2.3 },
  { name: "Prayagraj", stock: 22800, change: +0.9 },
];

export default function InventoryTrackingDashboard() {
  const [selected, setSelected] = useState("all");
  const [searchUID, setSearchUID] = useState("");
  const [lookupResult, setLookupResult] = useState(null);

  function handleLookup() {
    if (!searchUID.trim()) return;
    setLookupResult({
      qr_uid: searchUID.toUpperCase(),
      brand: "Royal Stag",
      size: "750ml",
      status: "At Retail",
      currentLocation: "Shop-123, Hazratganj, Lucknow",
      permit: "FL36-12345",
      lastScan: "12 Jun 2026, 10:30 AM",
      journey: [
        { stage: "Manufactured", location: "Pernod Ricard, Kanpur", date: "01 Mar 2026", done: true },
        { stage: "Dispatched to Bond", location: "Bond-07, Lucknow", date: "10 Mar 2026", done: true },
        { stage: "Received at Bond", location: "Bond-07, Lucknow", date: "11 Mar 2026", done: true },
        { stage: "Dispatched to Retail", location: "Shop-123, Lucknow", date: "02 Jun 2026", done: true },
        { stage: "Received at Retail", location: "Shop-123, Lucknow", date: "03 Jun 2026", done: true },
        { stage: "Sold", location: "—", date: "Pending", done: false },
      ],
    });
  }

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#F0F4F8", minHeight: "100vh", padding: 20 }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: "#2E75B6", letterSpacing: 2, textTransform: "uppercase" }}>UP Excise Platform</div>
        <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, color: "#1F3864" }}>Inventory Tracking & Lifecycle</h1>
      </div>

      {/* Supply Chain Nodes */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {INVENTORY.map(n => (
          <div key={n.node} style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", borderTop: `3px solid ${n.color}` }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{n.icon}</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 2 }}>{n.node}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: n.color }}>{n.stock.toLocaleString("en-IN")}</div>
            <div style={{ fontSize: 10, color: n.change >= 0 ? "#059669" : "#DC2626", marginTop: 2 }}>
              {n.change >= 0 ? "▲" : "▼"} {Math.abs(n.change)}% vs last week
            </div>
            <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
              <div style={{ background: "#F0FDF4", borderRadius: 6, padding: "4px 8px" }}>
                <div style={{ fontSize: 9, color: "#059669" }}>IN</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#059669" }}>{n.in.toLocaleString("en-IN")}</div>
              </div>
              <div style={{ background: "#FEF2F2", borderRadius: 6, padding: "4px 8px" }}>
                <div style={{ fontSize: 9, color: "#DC2626" }}>OUT</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#DC2626" }}>{n.out.toLocaleString("en-IN")}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Bottle Lifecycle Lookup */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864", marginBottom: 12 }}>🔍 Bottle Lifecycle Lookup</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <input
              value={searchUID}
              onChange={e => setSearchUID(e.target.value)}
              placeholder="Enter QR UID (e.g. QRX123456789)"
              style={{ flex: 1, border: "1px solid #D1D5DB", borderRadius: 8, padding: "8px 12px", fontSize: 12, outline: "none" }}
              onKeyDown={e => e.key === "Enter" && handleLookup()}
            />
            <button onClick={handleLookup} style={{ background: "#2E75B6", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 12, cursor: "pointer" }}>
              Look Up
            </button>
          </div>
          {lookupResult && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
                {[
                  ["QR UID", lookupResult.qr_uid],
                  ["Brand / Size", `${lookupResult.brand} ${lookupResult.size}`],
                  ["Current Location", lookupResult.currentLocation],
                  ["Status", lookupResult.status],
                  ["Permit No.", lookupResult.permit],
                  ["Last Scan", lookupResult.lastScan],
                ].map(([k, v]) => (
                  <div key={k} style={{ background: "#F9FAFB", borderRadius: 6, padding: "6px 10px" }}>
                    <div style={{ fontSize: 9, color: "#9CA3AF" }}>{k}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#1F3864", marginBottom: 8 }}>Journey Timeline</div>
              {lookupResult.journey.map((j, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 6 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ width: 14, height: 14, borderRadius: "50%", background: j.done ? "#2E75B6" : "#D1D5DB", flexShrink: 0 }} />
                    {i < lookupResult.journey.length - 1 && <div style={{ width: 2, flex: 1, background: j.done ? "#2E75B6" : "#D1D5DB", minHeight: 10 }} />}
                  </div>
                  <div style={{ paddingBottom: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: j.done ? "#1F3864" : "#9CA3AF" }}>{j.stage}</div>
                    <div style={{ fontSize: 10, color: "#6B7280" }}>{j.location} · {j.date}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {!lookupResult && (
            <div style={{ textAlign: "center", color: "#9CA3AF", fontSize: 12, padding: "20px 0" }}>
              Enter a QR UID to trace a bottle's complete journey
            </div>
          )}
        </div>

        {/* Stale Inventory */}
        <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864" }}>⏰ Stale Inventory (30+ Days)</div>
            <span style={{ background: "#FEF2F2", color: "#DC2626", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>{STALE.length} locations</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #E5E7EB" }}>
                {["Location", "SKU", "Qty", "Days"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "4px 8px", color: "#9CA3AF", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {STALE.map((s, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #F3F4F6" }}>
                  <td style={{ padding: "6px 8px", color: "#374151" }}>{s.location}</td>
                  <td style={{ padding: "6px 8px", color: "#374151" }}>{s.sku}</td>
                  <td style={{ padding: "6px 8px", fontWeight: 600 }}>{s.qty.toLocaleString()}</td>
                  <td style={{ padding: "6px 8px" }}>
                    <span style={{ background: s.days > 40 ? "#FEF2F2" : "#FFFBEB", color: s.days > 40 ? "#DC2626" : "#D97706", fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>
                      {s.days}d
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* District Stock Overview */}
      <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#1F3864", marginBottom: 14 }}>📍 District Stock Overview</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10 }}>
          {DISTRICTS.map(d => {
            const maxStock = Math.max(...DISTRICTS.map(x => x.stock));
            const pct = Math.round((d.stock / maxStock) * 100);
            return (
              <div key={d.name} style={{ textAlign: "center" }}>
                <div style={{ height: 80, display: "flex", alignItems: "flex-end", justifyContent: "center", marginBottom: 4 }}>
                  <div style={{ width: "60%", background: "#2E75B6", borderRadius: "4px 4px 0 0", height: `${pct}%`, transition: "height 0.5s" }} />
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#1F3864" }}>{d.stock.toLocaleString("en-IN")}</div>
                <div style={{ fontSize: 10, color: "#6B7280" }}>{d.name}</div>
                <div style={{ fontSize: 9, color: d.change >= 0 ? "#059669" : "#DC2626" }}>
                  {d.change >= 0 ? "▲" : "▼"} {Math.abs(d.change)}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
