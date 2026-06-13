import { NavLink, useNavigate } from "react-router-dom";
import { FaCog, FaFileAlt, FaGlobe, FaMoon, FaPalette, FaSearch, FaSignOutAlt, FaTachometerAlt, FaUser, FaSuitcase } from "react-icons/fa";
import { useApp } from "../context/AppContext";

function Sidebar() {
  const { currentUser, logout, theme, toggleTheme } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: FaTachometerAlt },
    { path: "/builder", label: "Resume Builder", icon: FaFileAlt },
    { path: "/templates", label: "Templates", icon: FaPalette },
    { path: "/ats", label: "ATS Analyzer", icon: FaSearch },
    { path: "/job-match", label: "Job Match", icon: FaSuitcase },
    { path: "/portfolio", label: "Portfolio Generator", icon: FaGlobe },
    { path: "/profile", label: "Profile", icon: FaUser },
    { path: "/settings", label: "Settings", icon: FaCog },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div>
          <h2>ResumeForge AI</h2>
          <p className="sidebar-user">{currentUser?.name || "Guest"}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
            }
          >
            <Icon className="sidebar-icon" /> {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button type="button" className="sidebar-theme" onClick={toggleTheme}>
          <FaMoon className="sidebar-icon" /> {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
        <button type="button" className="sidebar-logout" onClick={handleLogout}>
          <FaSignOutAlt className="sidebar-icon" /> Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
