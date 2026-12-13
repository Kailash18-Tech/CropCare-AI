import { NavLink } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

import "../../../styles/officer/OfficerSidebar.css";

export default function OfficerSidebar({
collapsed,
mobileOpen,
onToggle,
onClose,
}) {
const { user, logout } = useAuth();
const navItems = [
{
label: "Dashboard",
icon: "🏠",
to: "/officer",
},
{
label: "Farmer Management",
icon: "👨‍🌾",
to: "/officer/farmers",
},
{
label: "Disease Reports",
icon: "🩺",
to: "/officer/diseasereports",
},
{
label: "Soil Information",
icon: "🌱",
to: "/officer/soilinfo",
},
{
label: "Mandi Monitoring",
icon: "📈",
to: "/officer/mandi",
},
{
label: "Government Schemes",
icon: "📋",
to: "/officer/schemes",
},
{
label: "Send Alert",
icon: "⚠️",
to: "/officer/sendalert",
},
{
label: "Reports",
icon: "📊",
to: "/officer/reports",
},
];

return (
<aside
className={`officer-sidebar ${
        collapsed ? "collapsed" : ""
      } ${mobileOpen ? "mobile-open" : ""}`}
>

  {/* =========================
      SIDEBAR TOP
  ========================= */}

  <div className="officer-sidebar-top">

    <NavLink
      to="/officer"
      className="officer-brand"
      onClick={onClose}
    >
      <div className="officer-brand-mark">
        🌱
      </div>

      <span className="officer-brand-text">
        CropCare<span>AI</span>
      </span>
    </NavLink>

    <button
      type="button"
      className="officer-collapse-btn"
      onClick={onToggle}
      aria-label="Toggle sidebar"
    >
      {collapsed ? "→" : "←"}
    </button>

  </div>


  {/* =========================
      ROLE
  ========================= */}

  <div className="officer-side-role">
    Officer Workspace
  </div>


  {/* =========================
      MAIN NAVIGATION
      NO DROPDOWNS
  ========================= */}

  <nav className="officer-side-nav">

    {navItems.map((item) => (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.to === "/officer"}
        className={({ isActive }) =>
          `officer-side-link ${
            isActive ? "active" : ""
          }`
        }
        onClick={onClose}
      >
        <span className="officer-side-icon">
          {item.icon}
        </span>

        <span className="officer-side-label">
          {item.label}
        </span>
      </NavLink>
    ))}

  </nav>


  {/* =========================
      ACCOUNT NAVIGATION
  ========================= */}

  <div className="officer-side-account">

    <NavLink
      to="/officer/profile"
      className={({ isActive }) =>
        `officer-side-link ${
          isActive ? "active" : ""
        }`
      }
      onClick={onClose}
    >
      <span className="officer-side-icon">
        👤
      </span>

      <span className="officer-side-label">
        Profile
      </span>
    </NavLink>


    <NavLink
      to="/officer/settings"
      className={({ isActive }) =>
        `officer-side-link ${
          isActive ? "active" : ""
        }`
      }
      onClick={onClose}
    >
      <span className="officer-side-icon">
        ⚙️
      </span>

      <span className="officer-side-label">
        Settings
      </span>
    </NavLink>

  </div>


  <div className="officer-side-foot">

    <div className="officer-side-user">
      <div className="officer-user-info" style={{ flex: 1, paddingLeft: '8px' }}>
        <button onClick={logout} style={{
          background: 'none', border: 'none', color: '#ff4d4f', cursor: 'pointer', textAlign: 'left', width: '100%', padding: '8px 0', fontWeight: 'bold'
        }}>
          Sign Out
        </button>
      </div>
    </div>

  </div>

</aside>

);
}
