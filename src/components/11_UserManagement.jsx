import { useState } from "react";

const ROLES = [
  { id: "commissioner", label: "Commissioner", color: "#0759d6", access: "State-wide, All Modules", users: 1 },
  { id: "district_officer", label: "District Officer", color: "#0759d6", access: "District-level, Analytics + Compliance", users: 75 },
  { id: "warehouse_manager", label: "Warehouse Manager", color: "#0759d6", access: "Warehouse data + Permits", users: 142 },
  { id: "enforcement", label: "Enforcement Officer", color: "#e51624", access: "Compliance + Violations + GIS", users: 312 },
  { id: "analyst", label: "Analytics Analyst", color: "#f5820b", access: "All analytics, Read-only", users: 48 },
  { id: "auditor", label: "Auditor", color: "#0759d6", access: "Audit logs, Reports, Read-only", users: 18 },
  { id: "sysadmin", label: "System Administrator", color: "#08265f", access: "Full system, User management", users: 4 },
];

const USERS = [
  { id: "USR-001", name: "Rajesh Kumar Sharma", role: "commissioner", district: "State-wide", status: "active", mfa: true, lastLogin: "Today 09:14 AM" },
  { id: "USR-002", name: "Priya Mishra", role: "district_officer", district: "Lucknow", status: "active", mfa: true, lastLogin: "Today 08:42 AM" },
  { id: "USR-003", name: "Anil Verma", role: "district_officer", district: "Kanpur", status: "active", mfa: false, lastLogin: "Today 07:55 AM" },
  { id: "USR-004", name: "Sunita Patel", role: "enforcement", district: "Agra", status: "active", mfa: true, lastLogin: "Today 10:02 AM" },
  { id: "USR-005", name: "Mohammed Faiz", role: "analyst", district: "State-wide", status: "active", mfa: true, lastLogin: "Yesterday 05:30 PM" },
  { id: "USR-006", name: "Kavitha Reddy", role: "warehouse_manager", district: "Varanasi", status: "suspended", mfa: false, lastLogin: "08 Jun 2026" },
  { id: "USR-007", name: "Deepak Tiwari", role: "auditor", district: "State-wide", status: "active", mfa: true, lastLogin: "11 Jun 2026" },
  { id: "USR-008", name: "Rekha Singh", role: "district_officer", district: "Meerut", status: "inactive", mfa: false, lastLogin: "01 Jun 2026" },
];

const AUDIT_LOGS = [
  { user: "Priya Mishra", action: "Exported Report", detail: "District Performance — Lucknow", ts: "Today 08:44 AM", risk: "low" },
  { user: "Rajesh Kumar Sharma", action: "Login", detail: "MFA verified", ts: "Today 09:14 AM", risk: "low" },
  { user: "Sunita Patel", action: "Viewed Violation", detail: "VIO-002 — Clone scan Agra", ts: "Today 10:05 AM", risk: "low" },
  { user: "USR-999 (Unknown)", action: "Failed Login", detail: "3 failed attempts — IP 103.24.18.44", ts: "Today 07:22 AM", risk: "high" },
  { user: "Anil Verma", action: "Config Change", detail: "Stale threshold changed: 30→45 days", ts: "Yesterday 04:10 PM", risk: "medium" },
  { user: "Deepak Tiwari", action: "Viewed Audit Log", detail: "Accessed all user logs", ts: "11 Jun, 11:00 AM", risk: "low" },
];

const ROLE_CONFIG = ROLES.reduce((acc, r) => { acc[r.id] = r; return acc; }, {});

export default function UserManagement() {
  const [tab, setTab] = useState("users");
  const [filterRole, setFilterRole] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredUsers = filterRole === "all" ? USERS : USERS.filter(u => u.role === filterRole);

  return (
    <div style={{ fontFamily: "'Segoe UI',sans-serif", background: "#f0f4f9", minHeight: "100vh", padding: "28px", color: "#08265f" }}>
      {/* Header */}
      <div style={{ marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#f5820b", letterSpacing: "2.5px", fontWeight: "700", textTransform: "uppercase" }}>Platform Administration</div>
          <h1 style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "800", color: "#071d4b" }}>User Access Control</h1>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          style={{
            background: "#073478",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            padding: "10px 18px",
            fontSize: "12.5px",
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 4px 6px -1px rgba(15, 41, 74, 0.2)",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></svg>
          Add New User
        </button>
      </div>

      {/* Role Summary Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "12px", marginBottom: "28px" }}>
        {ROLES.map((r, idx) => {
          const isSelected = filterRole === r.id;
          return (
            <div
              key={r.id}
              className={`theme-metric-card theme-metric-card-compact ${idx === 0 ? "theme-metric-card-primary" : ""}`}
              onClick={() => setFilterRole(isSelected ? "all" : r.id)}
              style={{
                background: "#fff",
                borderRadius: "7px",
                padding: "14px",
                boxShadow: "0 1px 3px rgba(28, 55, 90, .04)",
                cursor: "pointer",
                border: isSelected ? `2px solid ${r.color}` : "1px solid #dce4ef",
                borderTop: `4px solid ${r.color}`,
                transition: "all 0.15s"
              }}
            >
              <div className="theme-metric-value" style={{ fontSize: "22px", fontWeight: "800", color: r.color, fontFamily: "'Segoe UI', sans-serif" }}>{r.users}</div>
              <div className="theme-metric-label" style={{ fontSize: "11px", color: "#435477", fontWeight: "700", marginTop: "2px", lineHeight: "1.3" }}>{r.label.toUpperCase()}</div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {["users", "roles", "audit"].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "10px 20px",
              borderRadius: "5px",
              border: tab === t ? "none" : "1px solid #dce4ef",
              fontSize: "12.5px",
              cursor: "pointer",
              background: tab === t ? "#031e49" : "#fff",
              color: tab === t ? "#fff" : "#52617a",
              fontWeight: "700",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: tab === t ? "0 4px 6px -1px rgba(15, 41, 74, 0.2)" : "none",
              transition: "all 0.15s"
            }}
          >
            {t === "users" && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>}
            {t === "roles" && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>}
            {t === "audit" && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>}
            {t === "users" ? "Platform Users" : t === "roles" ? "Roles & Scopes" : "Audit Activity Logs"}
          </button>
        ))}
      </div>

      {tab === "users" && (
        <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
            <thead>
              <tr style={{ background: "#f0f4f9", borderBottom: "1px solid #dce4ef" }}>
                {["Officer Name", "Role / Scope", "Geographic Boundary", "MFA Verification", "Registry Status", "Last Login Timestamp", "Actions"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "14px 16px", color: "#435477", fontWeight: "700", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u, idx) => {
                const role = ROLE_CONFIG[u.role] || ROLES[6];
                return (
                  <tr key={u.id} style={{ borderBottom: idx < filteredUsers.length - 1 ? "1px solid #edf3f9" : "none" }}>
                    <td style={{ padding: "16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          background: role.color + "15",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "12px",
                          fontWeight: "800",
                          color: role.color,
                          border: `1px solid ${role.color}15`
                        }}>
                          {u.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                        </div>
                        <div>
                          <div style={{ fontWeight: "700", color: "#08265f" }}>{u.name}</div>
                          <div style={{ fontSize: "11px", color: "#435477", marginTop: "2px" }}>{u.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "16px" }}>
                      <span style={{ background: role.color + "15", color: role.color, fontSize: "10.5px", fontWeight: "800", padding: "3px 8px", borderRadius: "7px", border: `1px solid ${role.color}15` }}>{role.label}</span>
                    </td>
                    <td style={{ padding: "16px", color: "#435477", fontWeight: "600" }}>{u.district}</td>
                    <td style={{ padding: "16px" }}>
                      <span style={{
                        background: u.mfa ? "#E6F4EA" : "#FCE8E6",
                        color: u.mfa ? "#009d57" : "#e51624",
                        fontSize: "10.5px",
                        fontWeight: "800",
                        padding: "3px 8px",
                        borderRadius: "4px",
                        border: `1px solid ${u.mfa ? "#CEEAD6" : "#FAD2CF"}`
                      }}>
                        {u.mfa ? "✓ MFA ACTIVE" : "✗ DISABLED"}
                      </span>
                    </td>
                    <td style={{ padding: "16px" }}>
                      <span style={{
                        background: u.status === "active" ? "#E6F4EA" : u.status === "suspended" ? "#FCE8E6" : "#edf3f9",
                        color: u.status === "active" ? "#009d57" : u.status === "suspended" ? "#e51624" : "#52617a",
                        fontSize: "10.5px",
                        fontWeight: "800",
                        padding: "3px 8px",
                        borderRadius: "4px",
                        textTransform: "uppercase"
                      }}>
                        {u.status}
                      </span>
                    </td>
                    <td style={{ padding: "16px", color: "#435477", fontWeight: "600" }}>{u.lastLogin}</td>
                    <td style={{ padding: "16px" }}>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button style={{ background: "#fff", border: "1px solid #dce4ef", borderRadius: "5px", padding: "4px 8px", fontSize: "11px", fontWeight: "700", cursor: "pointer", color: "#08265f" }}>Configure</button>
                        <button style={{
                          background: "#fff",
                          border: `1px solid ${u.status === "active" ? "#FCA5A5" : "#A7F3D0"}`,
                          borderRadius: "5px",
                          padding: "4px 8px",
                          fontSize: "11px",
                          fontWeight: "700",
                          cursor: "pointer",
                          color: u.status === "active" ? "#e51624" : "#009d57"
                        }}>
                          {u.status === "active" ? "Suspend" : "Activate"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {tab === "roles" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          {ROLES.map(r => (
            <div key={r.id} style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", padding: "20px", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)", borderLeft: `4px solid ${r.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", alignItems: "center" }}>
                <div style={{ fontSize: "15px", fontWeight: "800", color: r.color }}>{r.label} Access Role</div>
                <span style={{ background: r.color + "15", color: r.color, fontSize: "11px", fontWeight: "800", padding: "3px 8px", borderRadius: "7px", border: `1px solid ${r.color}15` }}>{r.users} active users</span>
              </div>
              <div style={{ fontSize: "12.5px", color: "#435477", marginBottom: "14px", fontWeight: "600" }}>{r.access}</div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {["View Analytics", "Sign Permits", r.id === "sysadmin" ? "Config Write" : r.id === "commissioner" ? "Full Admin Override" : "Module Read"].map(p => (
                  <span key={p} style={{ background: "#edf3f9", border: "1px solid #dce4ef", color: "#435477", fontSize: "10.5px", fontWeight: "700", padding: "3px 8px", borderRadius: "4px" }}>{p}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "audit" && (
        <div style={{ background: "#fff", borderRadius: "7px", border: "1px solid #dce4ef", boxShadow: "0 1px 3px rgba(28, 55, 90, .04)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
            <thead>
              <tr style={{ background: "#f0f4f9", borderBottom: "1px solid #dce4ef" }}>
                {["Operator User", "Activity Action", "Detail Metadata", "Execution Timestamp", "Risk Profile"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "14px 16px", color: "#435477", fontWeight: "700", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AUDIT_LOGS.map((l, idx) => (
                <tr key={idx} style={{ borderBottom: idx < AUDIT_LOGS.length - 1 ? "1px solid #edf3f9" : "none", background: l.risk === "high" ? "#FEF2F2" : "transparent" }}>
                  <td style={{ padding: "14px 16px", fontWeight: "700", color: "#071d4b" }}>{l.user}</td>
                  <td style={{ padding: "14px 16px", color: "#08265f", fontWeight: "700" }}>{l.action}</td>
                  <td style={{ padding: "14px 16px", color: "#435477", fontFamily: "monospace", fontSize: "11.5px" }}>{l.detail}</td>
                  <td style={{ padding: "14px 16px", color: "#435477" }}>{l.ts}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{
                      background: l.risk === "high" ? "#FCE8E6" : l.risk === "medium" ? "#FEF3C7" : "#E6F4EA",
                      color: l.risk === "high" ? "#e51624" : l.risk === "medium" ? "#f5820b" : "#009d57",
                      fontSize: "10.5px",
                      fontWeight: "800",
                      padding: "4px 8px",
                      borderRadius: "7px",
                      textTransform: "uppercase",
                      border: `1px solid ${l.risk === "high" ? "#FAD2CF" : l.risk === "medium" ? "#FDE68A" : "#CEEAD6"}`
                    }}>
                      {l.risk} risk
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(15, 23, 42, 0.45)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", width: "440px", border: "1px solid #dce4ef", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ fontSize: "16px", fontWeight: "800", color: "#071d4b" }}>Register Platform User</div>
              <button onClick={() => setShowAddModal(false)} style={{ background: "none", border: "none", fontSize: "22px", cursor: "pointer", color: "#435477", padding: "4px" }}>×</button>
            </div>
            
            {[
              ["Full Employee Name", "text", "e.g. Rajesh Kumar Sharma"],
              ["Official Email Address", "email", "user@upexcise.gov.in"],
              ["Excise Employee ID", "text", "e.g. EMP-24180"]
            ].map(([label, type, ph]) => (
              <div key={label} style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "11.5px", fontWeight: "700", color: "#08265f", marginBottom: "6px" }}>{label}</label>
                <input type={type} placeholder={ph} style={{ width: "100%", border: "1px solid #dce4ef", borderRadius: "5px", padding: "10px 12px", fontSize: "12.5px", outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
              </div>
            ))}
            
            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontSize: "11.5px", fontWeight: "700", color: "#08265f", marginBottom: "6px" }}>Assign Platform Role</label>
              <select style={{ width: "100%", border: "1px solid #dce4ef", borderRadius: "5px", padding: "10px 12px", fontSize: "12.5px", outline: "none", background: "#fff", fontFamily: "inherit" }}>
                {ROLES.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
              </select>
            </div>
            
            <div style={{ marginBottom: "22px" }}>
              <label style={{ display: "block", fontSize: "11.5px", fontWeight: "700", color: "#08265f", marginBottom: "6px" }}>Geographic Access Boundary</label>
              <select style={{ width: "100%", border: "1px solid #dce4ef", borderRadius: "5px", padding: "10px 12px", fontSize: "12.5px", outline: "none", background: "#fff", fontFamily: "inherit" }}>
                <option>State-wide Jurisdiction</option>
                {["Lucknow", "Kanpur", "Agra", "Varanasi", "Meerut", "Prayagraj"].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setShowAddModal(false)} style={{ flex: 1, background: "#edf3f9", color: "#435477", border: "1px solid #dce4ef", borderRadius: "5px", padding: "12px", fontSize: "12.5px", fontWeight: "700", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => setShowAddModal(false)} style={{ flex: 1, background: "#073478", color: "#fff", border: "none", borderRadius: "5px", padding: "12px", fontSize: "12.5px", fontWeight: "700", cursor: "pointer" }}>Register Officer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
