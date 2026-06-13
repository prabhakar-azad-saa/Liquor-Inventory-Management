import { useState } from "react";

const INVENTORY = [
  { node: "Manufacturers", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 10v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10" /><path d="M2 10l10-8 10 8" /><path d="M9 22V12h6v10" /></svg>, stock: 1284500, in: 42000, out: 38500, transit: 12000, color: "#0f172a", change: +3.2 },
  { node: "Warehouses / Bonds", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="9" y1="3" x2="9" y2="21" /><line x1="15" y1="3" x2="15" y2="21" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" /></svg>, stock: 874200, in: 38500, out: 29800, transit: 8400, color: "#2563eb", change: -1.1 },
  { node: "Retail Shops", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>, stock: 312800, in: 29800, out: 27400, transit: 0, color: "#ea580c", change: +0.8 },
  { node: "In Transit State", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>, stock: 20400, in: 0, out: 0, transit: 20400, color: "#d97706", change: +5.3 },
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
  const [searchUID, setSearchUID] = useState("");
  const [lookupResult, setLookupResult] = useState(null);

  function handleLookup() {
    if (!searchUID.trim()) return;
    setLookupResult({
      qr_uid: searchUID.toUpperCase(),
      brand: "Royal Stag",
      size: "750ml",
      status: "At Retail Shop",
      currentLocation: "Shop-123, Hazratganj, Lucknow",
      permit: "FL36-12345",
      lastScan: "12 Jun 2026, 10:30 AM",
      journey: [
        { stage: "Manufactured", location: "Pernod Ricard, Kanpur", date: "01 Mar 2026", done: true },
        { stage: "Dispatched to Bond", location: "Bond-07, Lucknow", date: "10 Mar 2026", done: true },
        { stage: "Received at Bond", location: "Bond-07, Lucknow", date: "11 Mar 2026", done: true },
        { stage: "Dispatched to Retail", location: "Shop-123, Lucknow", date: "02 Jun 2026", done: true },
        { stage: "Received at Retail", location: "Shop-123, Lucknow", date: "03 Jun 2026", done: true },
        { stage: "Sold / Disposed", location: "—", date: "Pending", done: false },
      ],
    });
  }

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", background: "#f8fafc", minHeight: "100vh", padding: "32px", color: "#1e293b" }}>
      
      {/* Platform Header */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ fontSize: "11px", color: "#ea580c", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>UP Excise Platform</div>
        <h1 style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.5px" }}>Inventory Tracking & Lifecycle</h1>
      </div>

      {/* KPI Metric Cards — Streamlined Indicators */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", marginBottom: "32px" }}>
        {INVENTORY.map((n) => (
          <div key={n.node} style={{
            background: "#ffffff",
            borderRadius: "14px",
            padding: "24px",
            boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)",
            border: "1px solid #e2e8f0",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <div style={{ color: n.color }}>{n.icon}</div>
              <span style={{ fontSize: "11px", fontWeight: "700", color: n.change >= 0 ? "#059669" : "#df1c1c", fontVariantNumeric: "tabular-nums" }}>
                {n.change >= 0 ? "▲" : "▼"} {Math.abs(n.change)}%
              </span>
            </div>
            
            <div style={{ fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" }}>{n.node}</div>
            <div style={{ fontSize: "28px", fontWeight: "800", color: "#0f172a", margin: "4px 0 16px", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.5px" }}>
              {n.stock.toLocaleString("en-IN")}
            </div>
            
            {/* Clean directional data labels (No color containers) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", borderTop: "1px solid #f1f5f9", paddingTop: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ color: "#059669", fontWeight: "900" }}>▲</span> Input Today
                </span>
                <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>{n.in.toLocaleString("en-IN")}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ color: "#df1c1c", fontWeight: "900" }}>▼</span> Output Today
                </span>
                <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>{n.out.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Control Split Rows */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>
        
        {/* Secure Barcode Lookup Module */}
        <div style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "24px", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)" }}>
          <div style={{ fontSize: "12px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            Barcode / QR Registry Lookup
          </div>
          
          <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
            <input
              value={searchUID}
              onChange={e => setSearchUID(e.target.value)}
              placeholder="Enter QR UID (e.g. QRX123456789)"
              style={{ flex: 1, border: "1px solid #e2e8f0", borderRadius: "8px", padding: "10px 14px", fontSize: "13px", outline: "none", background: "#f8fafc" }}
              onKeyDown={e => e.key === "Enter" && handleLookup()}
            />
            <button onClick={handleLookup} style={{ background: "#0f172a", color: "#ffffff", border: "none", borderRadius: "8px", padding: "0 20px", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>
              Look Up
            </button>
          </div>

          {lookupResult ? (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" }}>
                {[
                  ["QR REGISTERED UID", lookupResult.qr_uid],
                  ["BRAND SKU / SIZE", `${lookupResult.brand} ${lookupResult.size}`],
                  ["REGISTRY STATUS", lookupResult.status],
                  ["CURRENT NODE LOCATION", lookupResult.currentLocation],
                  ["PERMIT TRANSPORT ID", lookupResult.permit],
                  ["LAST SCAN TIMESTAMP", lookupResult.lastScan],
                ].map(([k, v]) => (
                  <div key={k} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "10px 14px" }}>
                    <div style={{ fontSize: "9px", color: "#64748b", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" }}>{k}</div>
                    <div style={{ fontSize: "12.5px", fontWeight: "600", color: "#0f172a", marginTop: "4px" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: "11px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "14px" }}>Timeline Journey History</div>
              
              <div style={{ paddingLeft: "4px" }}>
                {lookupResult.journey.map((j, i) => (
                  <div key={i} style={{ display: "flex", gap: "16px", marginBottom: "4px" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <div style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: j.done ? "#ea580c" : "#e2e8f0",
                        flexShrink: 0,
                        marginTop: "4px"
                      }} />
                      {i < lookupResult.journey.length - 1 && (
                        <div style={{ width: "1.5px", flex: 1, background: j.done ? "#ea580c" : "#e2e8f0", minHeight: "16px", margin: "4px 0" }} />
                      )}
                    </div>
                    <div style={{ paddingBottom: "12px" }}>
                      <div style={{ fontSize: "12.5px", fontWeight: "600", color: j.done ? "#0f172a" : "#94a3b8" }}>{j.stage}</div>
                      <div style={{ fontSize: "11.5px", color: "#64748b", marginTop: "2px" }}>{j.location} · {j.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ textAlign: "center", color: "#64748b", fontSize: "13px", padding: "48px 0", border: "1px dashed #cbd5e1", borderRadius: "10px" }}>
              Enter barcode payload registry to execute supply audits.
            </div>
          )}
        </div>

        {/* Stale Stocks Monitor Panel */}
        <div style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "24px", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
            <div style={{ fontSize: "12px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", display: "flex", alignItems: "center", gap: "8px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              Stale Stock Warning (30+ Days)
            </div>
            <span style={{ background: "rgba(223, 28, 28, 0.08)", color: "#df1c1c", fontSize: "10px", fontWeight: "700", padding: "3px 8px", borderRadius: "6px" }}>{STALE.length} Flags Active</span>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #e2e8f0", background: "#f8fafc" }}>
                  {["Location Node", "SKU Item", "Volume", "Age"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: "#64748b", fontWeight: "700", textTransform: "uppercase", fontSize: "10px", letterSpacing: "0.3px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {STALE.map((s, idx) => (
                  <tr key={idx} style={{ borderBottom: idx < STALE.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                    <td style={{ padding: "12px", fontWeight: "600", color: "#0f172a" }}>{s.location}</td>
                    <td style={{ padding: "12px", color: "#334155" }}>{s.sku}</td>
                    <td style={{ padding: "12px", fontWeight: "600", color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>{s.qty.toLocaleString()}</td>
                    <td style={{ padding: "12px" }}>
                      <span style={{
                        color: s.days > 40 ? "#df1c1c" : "#ea580c",
                        fontWeight: "700",
                        fontSize: "11px"
                      }}>
                        {s.days} days stale
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* District Regional Registry Map Matrix */}
      <div style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "24px", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.01)" }}>
        <div style={{ fontSize: "12px", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
          District Stock Registry Overview
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "16px" }}>
          {DISTRICTS.map(d => {
            const maxStock = Math.max(...DISTRICTS.map(x => x.stock));
            const pct = Math.round((d.stock / maxStock) * 100);
            return (
              <div key={d.name} style={{ textAlign: "center", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "14px" }}>
                <div style={{ height: "80px", display: "flex", alignItems: "flex-end", justifyContent: "center", marginBottom: "10px", background: "#f1f5f9", borderRadius: "6px", padding: "4px" }}>
                  <div style={{
                    width: "60%",
                    background: "#2563eb",
                    borderRadius: "4px 4px 0 0",
                    height: `${pct}%`,
                    transition: "height 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }} />
                </div>
                <div style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>{d.stock.toLocaleString("en-IN")}</div>
                <div style={{ fontSize: "11px", color: "#64748b", fontWeight: "600", marginTop: "2px" }}>{d.name}</div>
                <div style={{ fontSize: "11px", color: d.change >= 0 ? "#059669" : "#df1c1c", fontWeight: "700", marginTop: "6px" }}>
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