import { Link, useLocation } from "react-router-dom";
import { Menu, X, Package, ClipboardList } from "lucide-react";
import { useState } from "react";

export default function AdminNavbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyle = (path) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg transition ${
      pathname === path
        ? "bg-orange-600 text-white"
        : "text-gray-700 hover:bg-orange-100"
    }`;

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold text-orange-600">DK Safaris Admin</h1>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-gray-700 hover:text-orange-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop links */}
        <nav className="hidden md:flex gap-4">
          <Link to="/admin/packages" className={linkStyle("/admin/packages")}>
            <Package className="w-5 h-5" /> Manage Packages
          </Link>
          <Link to="/admin/bookings" className={linkStyle("/admin/bookings")}>
            <ClipboardList className="w-5 h-5" /> View Bookings
          </Link>
        </nav>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <nav className="flex flex-col p-4 space-y-2">
            <Link
              to="/admin/packages"
              className={linkStyle("/admin/packages")}
              onClick={() => setMenuOpen(false)}
            >
              <Package className="w-5 h-5" /> Manage Packages
            </Link>
            <Link
              to="/admin/bookings"
              className={linkStyle("/admin/bookings")}
              onClick={() => setMenuOpen(false)}
            >
              <ClipboardList className="w-5 h-5" /> View Bookings
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
