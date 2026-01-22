import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand bg-gifmis px-3">
      {/* Brand */}
      <Link to="/" className="d-flex align-items-center me-4 text-decoration-none">
        <img src={logo} alt="GIFMIS Logo" height="32" className="me-2" />
        <span className="fw-bold text-warning mb-0">
          GIFMIS <span className="text-white">SERVICEDESK</span>
        </span>
      </Link>

      {/* Menus close to logo */}
      <ul className="navbar-nav d-flex flex-row gap-3">
        <li className="nav-item">
          <NavLink className="nav-link nav-link-gifmis" to="/">Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link nav-link-gifmis" to="/dashboard">Dashboard</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link nav-link-gifmis" to="/requests">Requests</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link nav-link-gifmis" to="/solutions">Solutions</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link nav-link-gifmis" to="/reports">Reports</NavLink>
        </li>
      </ul>

      {/* Right icons */}
      <div className="ms-auto d-flex align-items-center gap-3 text-white nav-icons">
        <i className="bi bi-search" title="Search"></i>
        <i className="bi bi-bell" title="Notifications"></i>
        <i className="bi bi-lightning-charge" title="Quick actions"></i>
        <i className="bi bi-clock-history" title="History"></i>
        <i className="bi bi-person-circle" title="Profile"></i>
      </div>
    </nav>
  );
};

export default Navbar;
