import React, { useState } from "react";
import "./styles/shell.css";

// Import all components
import LoginPage from "./components/LoginPage";
import QRScanIngestionMonitor from "./components/01_QRScanIngestionMonitor";
import InventoryTrackingDashboard from "./components/02_InventoryTrackingDashboard";
import BrandAnalyticsDashboard from "./components/03_BrandAnalyticsDashboard";
import ComplianceDashboard from "./components/04_ComplianceDashboard";
import CommissionerDashboard from "./components/05_CommissionerDashboard";
import RetailIntelligenceDashboard from "./components/06_RetailIntelligenceDashboard";
import DistrictAnalyticsDashboard from "./components/07_DistrictAnalyticsDashboard";
import PredictiveDashboard from "./components/08_PredictiveDashboard";
import GISMapDashboard from "./components/09_GISMapDashboard";
import ReportingModule from "./components/10_ReportingModule";
import UserManagement from "./components/11_UserManagement";
import EALPermitManagement from "./components/12_EALPermitManagement";

// --- CUSTOM SVG ICONS FOR SIDEBAR ---
const IconQRScan = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
);
const IconInventory = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
);
const IconBrand = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
);
const IconCompliance = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
);
const IconCommissioner = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><line x1="9" y1="22" x2="9" y2="16" /><line x1="15" y1="22" x2="15" y2="16" /><line x1="9" y1="16" x2="15" y2="16" /><path d="M8 6h8" /><path d="M8 10h8" /></svg>
);
const IconRetail = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
);
const IconDistrict = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
);
const IconPredictive = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
);
const IconGISMap = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" /><line x1="9" y1="3" x2="9" y2="18" /><line x1="15" y1="6" x2="15" y2="21" /></svg>
);
const IconReport = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
);
const IconUser = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
);
const IconPermit = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="m9 15 2 2 4-4" /></svg>
);

const DASHBOARDS = [
  { id: 1, name: "QR Ingestion Monitor", component: QRScanIngestionMonitor, icon: <IconQRScan /> },
  { id: 2, name: "Inventory Tracking", component: InventoryTrackingDashboard, icon: <IconInventory /> },
  { id: 3, name: "Brand Analytics", component: BrandAnalyticsDashboard, icon: <IconBrand /> },
  { id: 4, name: "Compliance Dashboard", component: ComplianceDashboard, icon: <IconCompliance /> },
  { id: 5, name: "Commissioner Overview", component: CommissionerDashboard, icon: <IconCommissioner /> },
  { id: 6, name: "Retail Intelligence", component: RetailIntelligenceDashboard, icon: <IconRetail /> },
  { id: 7, name: "District Analytics", component: DistrictAnalyticsDashboard, icon: <IconDistrict /> },
  { id: 8, name: "Predictive Analytics", component: PredictiveDashboard, icon: <IconPredictive /> },
  { id: 9, name: "GIS Map Dashboard", component: GISMapDashboard, icon: <IconGISMap /> },
  { id: 10, name: "Reporting Module", component: ReportingModule, icon: <IconReport /> },
  { id: 11, name: "User Management", component: UserManagement, icon: <IconUser /> },
  { id: 12, name: "EAL Permit Management", component: EALPermitManagement, icon: <IconPermit /> },
];

const UpGovernmentSeal = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" stroke="#075ee6" strokeWidth="2.5" fill="#FFFBF7" />
    <circle cx="50" cy="50" r="44" stroke="#52617a" strokeWidth="1" strokeDasharray="3 3" />
    <path d="M26 38 C 42 22, 58 22, 74 38" stroke="#075ee6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <line x1="50" y1="28" x2="50" y2="40" stroke="#075ee6" strokeWidth="2" strokeLinecap="round" />
    <path d="M47 38 L50 42 L53 38" fill="#075ee6" />
    <line x1="26" y1="38" x2="74" y2="38" stroke="#52617a" strokeWidth="1" strokeDasharray="2 2" />
    <path d="M20 50 Q 35 46 50 50 T 80 50" stroke="#075ee6" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M20 54 Q 35 50 50 54 T 80 54" stroke="#075ee6" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    <g transform="translate(30, 64) rotate(-35)">
      <path d="M-12 0 C-4 -6, 8 -4, 12 0 C8 4, -4 6, -12 0" fill="#075ee6" />
      <path d="M12 0 L16 -4 L14 0 L16 4 Z" fill="#075ee6" />
      <circle cx="6" cy="-1" r="1.2" fill="#fff" />
    </g>
    <g transform="translate(70, 64) rotate(215)">
      <path d="M-12 0 C-4 -6, 8 -4, 12 0 C8 4, -4 6, -12 0" fill="#075ee6" />
      <path d="M12 0 L16 -4 L14 0 L16 4 Z" fill="#075ee6" />
      <circle cx="6" cy="-1" r="1.2" fill="#fff" />
    </g>
    <circle cx="50" cy="74" r="9" stroke="#52617a" strokeWidth="1.5" fill="#fff" />
    <circle cx="50" cy="74" r="2.5" fill="#52617a" />
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const x2 = 50 + 9 * Math.cos(angle);
      const y2 = 74 + 9 * Math.sin(angle);
      return <line key={i} x1="50" y1="74" x2={x2} y2={y2} stroke="#52617a" strokeWidth="0.8" />;
    })}
    <path d="M14 62 A 38 38 0 0 0 86 62" stroke="#00a14b" strokeWidth="2" strokeLinecap="round" fill="none" />
  </svg>
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeDashboard, setActiveDashboard] = useState(1);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const ActiveComponent = DASHBOARDS.find(d => d.id === activeDashboard)?.component;

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className={`app-shell ${isSidebarCollapsed ? "is-collapsed" : ""}`}>
      <aside className="app-sidebar">
       
          {/* <button className="menu-toggle" type="button" aria-label="Toggle menu" onClick={() => setIsSidebarCollapsed((value) => !value)}>
            ☰
          </button>
          <img src="/assets/india-2logo.png" alt="Uttar Pradesh Excise logo" />
          <div className="brand-copy">
            <strong>UTTAR PRADESH<br />EXCISE DEPARTMENT</strong>
            <small>Liquor Inventory Management System</small>
          </div> */}
        

        <nav className="app-nav" aria-label="Dashboard modules">
          {DASHBOARDS.map((db) => (
            <button
              key={db.id}
              type="button"
              className={`nav-item ${activeDashboard === db.id ? "active" : ""}`}
              onClick={() => setActiveDashboard(db.id)}
              title={isSidebarCollapsed ? db.name : undefined}
            >
              {db.icon}
              <span>{db.name}</span>
            </button>
          ))}
        </nav>

        <section className="quick-actions">
          <h3>Quick Actions</h3>
          <button type="button"><b>▦</b><span>Scan QR / Batch</span></button>
          <button type="button"><b>✓</b><span>Stock Verification</span></button>
          <button type="button"><b>＋</b><span>Add Stock Entry</span></button>
          <button type="button"><b>⇆</b><span>Transfer Stock</span></button>
          <button
            type="button"
            className="logout-action"
            onClick={() => {
              if (window.confirm("Confirm secure logout from UP Excise network?")) {
                setIsLoggedIn(false);
              }
            }}
          >
            <b>↪</b><span>Secure Sign Out</span>
          </button>
        </section>
      </aside>

      <header className="app-topbar previous-header">
        <div className="tricolor-strip" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="previous-header-left">
          <button
            className="header-collapse-button"
            type="button"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isSidebarCollapsed ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="12" x2="6" y2="12" /><line x1="18" y1="6" x2="6" y2="6" /><line x1="18" y1="18" x2="6" y2="18" /></svg>
            )}
          </button>

          <div className="eims-brand">
            <UpGovernmentSeal size={36} />
            <div>
              <h1>EXCISE INTEGRATED MANAGEMENT SYSTEM (EIMS)</h1>
              <p>EXCISE DEPARTMENT · GOVERNMENT OF UTTAR PRADESH</p>
            </div>
          </div>
        </div>

        <div className="previous-header-right">
          <div className="secure-node">
            <span />
            SSL SECURED NODE
          </div>
          <div className="officer-profile">
            <div className="officer-avatar">RS</div>
            <div>
              <strong>Insp. R.K. Sharma</strong>
              <small>State Commissioner Node</small>
            </div>
          </div>
        </div>
      </header>

      <main className="app-content">
        <div className="dashboard-content">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </main>
    </div>
  );
}
