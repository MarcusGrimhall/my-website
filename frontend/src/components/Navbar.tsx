import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

interface NavItem {
  label: string;
  path: string;
  /** Anchor section on the home page rather than its own route. */
  hash?: string;
}

const navItems: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/#about", hash: "about" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isItemActive = (item: NavItem) => {
    if (item.hash) {
      return location.pathname === "/" && location.hash === `#${item.hash}`;
    }
    if (item.path === "/") {
      return location.pathname === "/" && location.hash === "";
    }
    return location.pathname === item.path;
  };

  // Already on the home page: scroll straight to the section, since
  // navigating to the same location would not re-trigger the router.
  const handleHashClick = (item: NavItem) => {
    setIsOpen(false);
    if (item.hash && location.pathname === "/") {
      document
        .getElementById(item.hash)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderLink = (item: NavItem, mobile: boolean) => {
    const isActive = isItemActive(item);
    const base = mobile ? "mobile-nav-link" : "nav-item-link";
    const className = isActive
      ? `${base} ${base}-active`
      : `${base} ${base}-inactive`;

    return (
      <li key={item.label}>
        <Link
          to={item.path}
          className={className}
          onClick={() => (item.hash ? handleHashClick(item) : setIsOpen(false))}
        >
          {isActive && !mobile && (
            <motion.span
              layoutId="activeTab"
              className="nav-active-indicator"
              transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
            />
          )}
          <span className="nav-item-label">{item.label}</span>
        </Link>
      </li>
    );
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo flex items-center gap-2">
          Marcus Grimhall
        </Link>

        {/* Desktop */}
        <ul className="navbar-desktop-menu">
          {navItems.map((item) => renderLink(item, false))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="navbar-mobile-toggle"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="navbar-mobile-menu"
        >
          <ul className="navbar-mobile-list">
            {navItems.map((item) => renderLink(item, true))}
          </ul>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
