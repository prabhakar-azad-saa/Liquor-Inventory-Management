# Liquor Tender - UP Excise Platform

A comprehensive React-based dashboard platform for the UP Excise Department to manage liquor distribution, compliance, and analytics.

## Project Structure

```
src/
├── components/          # All React dashboard components
│   ├── 01_QRScanIngestionMonitor.jsx
│   ├── 02_InventoryTrackingDashboard.jsx
│   ├── 03_BrandAnalyticsDashboard.jsx
│   ├── 04_ComplianceDashboard.jsx
│   ├── 05_CommissionerDashboard.jsx
│   ├── 06_RetailIntelligenceDashboard.jsx
│   ├── 07_DistrictAnalyticsDashboard.jsx
│   ├── 08_PredictiveDashboard.jsx
│   ├── 09_GISMapDashboard.jsx
│   ├── 10_ReportingModule.jsx
│   ├── 11_UserManagement.jsx
│   └── 12_EALPermitManagement.jsx
├── App.jsx              # Main app component with navigation
├── main.jsx             # Entry point
└── styles/              # Shared styles (if needed)

index.html              # HTML template
package.json            # Dependencies and scripts
vite.config.js          # Vite configuration
```

## Features

- **12 Integrated Dashboards** for complete liquor supply chain management
- **Real-time QR Scanning** with event ingestion monitoring
- **Inventory Tracking** across manufacturers, warehouses, and retail shops
- **Brand Analytics** with sales trends and performance metrics
- **Compliance Monitoring** for violations and enforcement
- **GIS Mapping** for geospatial intelligence
- **Predictive Analytics** for demand forecasting
- **User Management** with role-based access control
- **EAL & Permit Management** for regulatory compliance
- **Reporting & Analytics** modules for insights

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

## Dashboard Overview

### Component 1: QR Scan Ingestion Monitor
- Real-time QR scan event monitoring
- Source tracking (Manufacturer, Warehouse, Retail, Enforcement, Citizen App)
- Flag detection and error monitoring

### Component 2: Inventory Tracking Dashboard
- Supply chain node inventory overview
- Bottle lifecycle lookup and tracking
- Stale inventory detection
- District-wise stock analysis

### Component 3: Brand Analytics Dashboard
- Top 10 brands ranking
- Sales trends and performance metrics
- Category-wise brand mix analysis
- District-level preferences

### Component 4: Compliance Dashboard
- Violation tracking and management
- Permit status monitoring
- Enforcement alerts
- Risk-based severity classification

### Component 5: Commissioner Dashboard
- Executive overview dashboard
- Revenue metrics (Today, MTD, YTD)
- State-wide inventory summary
- KPI visualization

### Component 6: Retail Intelligence Dashboard
- Retailer rankings and performance
- Compliance scorecards
- Brand mix by retailer
- Revenue and bottle sales metrics

### Component 7: District Analytics Dashboard
- District-level performance comparison
- Zone-wise filtering
- Revenue and compliance trends
- Retailer distribution analysis

### Component 8: Predictive Analytics Dashboard
- Demand forecasting
- Revenue projections
- Stock shortage alerts
- Festival impact analysis

### Component 9: GIS Map Dashboard
- Geospatial visualization of districts
- Revenue, stock, and violation heatmaps
- Permit routing visualization
- Interactive district details

### Component 10: Reporting Module
- Comprehensive report catalog
- Scheduled report management
- Report history and exports
- Multi-format output (PDF, Excel, CSV)

### Component 11: User Management
- Role-based access control
- User administration
- MFA and security settings
- Audit logging

### Component 12: EAL & Permit Management
- Electronic Adhesive Label (EAL) batch registry
- Permit and e-TP management
- Utilization tracking
- Status monitoring

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **JavaScript (ES6+)** - Programming language
- **Inline CSS** - Styling (can be migrated to CSS modules or Tailwind)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Development Notes

- All components use functional components with React Hooks
- State management uses `useState` for local component state
- Components are styled with inline CSS for flexibility
- Data is mocked with JavaScript objects (ready for API integration)

## Next Steps for Enhancements

1. **API Integration** - Connect to backend endpoints
2. **State Management** - Consider Redux/Context API for global state
3. **Styling** - Migrate to Tailwind CSS or CSS modules
4. **Testing** - Add Jest and React Testing Library
5. **Authentication** - Implement user authentication
6. **Routing** - Add React Router for multi-page navigation
7. **Database** - Connect to backend database
8. **Charts** - Integrate charting libraries (Recharts, Chart.js)
9. **Maps** - Add Leaflet or Google Maps for GIS features
10. **Real-time Updates** - WebSocket integration for live data

## License

This project is proprietary software for the UP Excise Department.

## Support

For support and questions, contact the development team.
