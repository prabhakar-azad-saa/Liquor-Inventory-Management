import { useState } from "react";

const ROLES = [
  { id: "commissioner", label: "Commissioner", color: "#7B2D8B", access: "State-wide, All Modules", users: 1 },
  { id: "district_officer", label: "District Officer", color: "#2E75B6", access: "District-level, Analytics + Compliance", users: 75 },
  { id: "warehouse_manager", label: "Warehouse Manager", color: "#1a6b4a", access: "Warehouse data + Permits", users: 142 },
  { id: "enforcement", label: "Enforcement Officer", color: "#C00000", access: "Compliance + Violations + GIS", users: 312 },
  { id: "analyst", label: "Analytics Analyst", color: "#E07B00", access: "All analytics, Read-only", users: 48 },
  { id: "auditor", label: "Auditor", color: "#6B4C9A", access: "Audit logs, Reports, Read-only", users: 18 },
  { id: "sysadmin", label: "System Administrator", color: "#374151", access: "Full system, User management", users: 4 },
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
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif", background: "#F5F7FA", minHeight: "100vh", padding: 20 }}>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 11, color: "#374151", letterSpacing: 2, textTransform: "uppercase" }}>Platform Administration</div>
          <h1 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, color: "#1F3864" }}>User Management & Access Control</h1>
        </div>
        <button onClick={() => setShowAddModal(true)} style={{ background: "#2E75B6", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
          + Add User
        </button>
      </div>

      {/* Role Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, marginBottom: 20 }}>
        {ROLES.map(r => (
          <div key={r.id} onClick={() => setFilterRole(filterRole === r.id ? "all" : r.id)}
            style={{ background: "#fff", borderRadius: 10, padding: "10px 12px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", cursor: "pointer", borderTop: `3px solid ${r.color}`, border: filterRole === r.id ? `2px solid ${r.color}` : `2px solid transparent`, transition: "all 0.15s" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: r.color }}>{r.users}</div>
            <div style={{ fontSize: 9, color: "#6B7280", lineHeight: 1.3, marginTop: 2 }}>{r.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
        {["users", "roles", "audit"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "7px 16px", borderRadius: 8, border: "1px solid #D1D5DB", fontSize: 12, cursor: "pointer", background: tab === t ? "#1F3864" : "#fff", color: tab === t ? "#fff" : "#374151", fontWeight: tab === t ? 600 : 400 }}>
            {t === "users" ? "👤 Users" : t === "roles" ? "🔐 Roles & Permissions" : "📋 Audit Log"}
          </button>
        ))}
      </div>

      {tab === "users" && (
        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                {["User", "Role", "Geographic Scope", "MFA", "Status", "Last Login", "Actions"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#6B7280", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(u => {
                const role = ROLE_CONFIG[u.role];
                return (
                  <tr key={u.id} style={{ borderBottom: "1px solid #F9FAFB" }}>
                    <td style={{ padding: "11px 14px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 30, height: 30, borderRadius: "50%", background: role.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: role.color }}>
                          {u.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#1F2937" }}>{u.name}</div>
                          <div style={{ fontSize: 10, color: "#9CA3AF" }}>{u.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "11px 14px" }}>
                      <span style={{ background: role.color + "22", color: role.color, fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 10 }}>{role.label}</span>
                    </td>
                    <td style={{ padding: "11px 14px", color: "#4B5563" }}>{u.district}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <span style={{ background: u.mfa ? "#F0FDF4" : "#FEF2F2", color: u.mfa ? "#059669" : "#DC2626", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>
                        {u.mfa ? "✓ ON" : "✗ OFF"}
                      </span>
                    </td>
                    <td style={{ padding: "11px 14px" }}>
                      <span style={{ background: u.status === "active" ? "#F0FDF4" : u.status === "suspended" ? "#FEF2F2" : "#F3F4F6", color: u.status === "active" ? "#059669" : u.status === "suspended" ? "#DC2626" : "#9CA3AF", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4, textTransform: "capitalize" }}>
                        {u.status}
                      </span>
                    </td>
                    <td style={{ padding: "11px 14px", color: "#6B7280", fontSize: 11 }}>{u.lastLogin}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button style={{ background: "none", border: "1px solid #D1D5DB", borderRadius: 5, padding: "3px 7px", fontSize: 10, cursor: "pointer" }}>Edit</button>
                        <button style={{ background: "none", border: "1px solid #D1D5DB", borderRadius: 5, padding: "3px 7px", fontSize: 10, cursor: "pointer", color: u.status === "active" ? "#DC2626" : "#059669" }}>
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
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {ROLES.map(r => (
            <div key={r.id} style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", borderLeft: `4px solid ${r.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: r.color }}>{r.label}</div>
                <span style={{ background: r.color + "22", color: r.color, fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 10 }}>{r.users} users</span>
              </div>
              <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 10 }}>{r.access}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {["View", "Export", r.id === "sysadmin" ? "Admin" : r.id === "commissioner" ? "Full Access" : "Analytics"].map(p => (
                  <span key={p} style={{ background: "#F3F4F6", color: "#374151", fontSize: 10, padding: "2px 8px", borderRadius: 4 }}>{p}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "audit" && (
        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                {["User", "Action", "Detail", "Timestamp", "Risk"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#6B7280", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AUDIT_LOGS.map((l, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #F9FAFB", background: l.risk === "high" ? "#FEF2F2" : "transparent" }}>
                  <td style={{ padding: "10px 14px", fontWeight: 600, color: "#1F2937" }}>{l.user}</td>
                  <td style={{ padding: "10px 14px", color: "#374151" }}>{l.action}</td>
                  <td style={{ padding: "10px 14px", color: "#6B7280", fontSize: 11 }}>{l.detail}</td>
                  <td style={{ padding: "10px 14px", color: "#9CA3AF", fontSize: 11 }}>{l.ts}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <span style={{ background: l.risk === "high" ? "#FEF2F2" : l.risk === "medium" ? "#FFFBEB" : "#F0FDF4", color: l.risk === "high" ? "#DC2626" : l.risk === "medium" ? "#D97706" : "#059669", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 10, textTransform: "uppercase" }}>
                      {l.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showAddModal && (
        <div style={{ position: "fixed", inset: 0, background: "#00000066", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: "#fff", borderRadius: 14, padding: 24, width: 420, boxShadow: "0 8px 32px rgba(0,0,0,0.18)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#1F3864" }}>Add New User</div>
              <button onClick={() => setShowAddModal(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#9CA3AF" }}>×</button>
            </div>
            {[["Full Name", "text", "Enter full name"], ["Email", "email", "user@upexcise.gov.in"], ["Employee ID", "text", "EMP-XXXXXX"]].map(([label, type, ph]) => (
              <div key={label} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 4 }}>{label}</div>
                <input type={type} placeholder={ph} style={{ width: "100%", border: "1px solid #D1D5DB", borderRadius: 7, padding: "8px 10px", fontSize: 12, boxSizing: "border-box" }} />
              </div>
            ))}
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Role</div>
              <select style={{ width: "100%", border: "1px solid #D1D5DB", borderRadius: 7, padding: "8px 10px", fontSize: 12 }}>
                {ROLES.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Geographic Scope</div>
              <select style={{ width: "100%", border: "1px solid #D1D5DB", borderRadius: 7, padding: "8px 10px", fontSize: 12 }}>
                <option>State-wide</option>
                {["Lucknow", "Kanpur", "Agra", "Varanasi", "Meerut", "Prayagraj"].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setShowAddModal(false)} style={{ flex: 1, background: "#F3F4F6", color: "#374151", border: "none", borderRadius: 8, padding: 10, fontSize: 12, cursor: "pointer" }}>Cancel</button>
              <button onClick={() => setShowAddModal(false)} style={{ flex: 1, background: "#2E75B6", color: "#fff", border: "none", borderRadius: 8, padding: 10, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Create User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
