import { NavLink } from "react-router-dom";

// NavLink = Link that knows when its page is open (adds the "active" class)
export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">💬 My Chat</span>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}
