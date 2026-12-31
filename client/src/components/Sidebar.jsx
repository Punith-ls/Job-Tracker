import { NavLink } from "react-router-dom";
import {
  BriefcaseIcon,
  CloseIcon,
  DashboardIcon,
  ListIcon,
  PlusIcon,
} from "./Icons";

const navItems = [
  { to: "/", label: "Dashboard", icon: <DashboardIcon size={18} />, end: true },
  { to: "/applications", label: "My Applications", icon: <ListIcon size={18} /> },
  { to: "/add", label: "Add Application", icon: <PlusIcon size={18} /> },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">
            <BriefcaseIcon size={18} />
          </div>
          <div>
            <div className="brand-name">JobTrack</div>
            <div className="brand-subtitle">Application Tracker</div>
          </div>
          {isOpen && (
            <button
              type="button"
              className="btn-ghost"
              onClick={onClose}
              aria-label="Close navigation"
              style={{ marginLeft: "auto" }}
            >
              <CloseIcon size={18} />
            </button>
          )}
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={onClose}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          Stay organized and follow up on every opportunity.
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
