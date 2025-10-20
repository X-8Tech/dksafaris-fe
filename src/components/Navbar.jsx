import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Highlight active link
  const isActive = (path) =>
    location.pathname === path
      ? "text-orange-500 font-semibold"
      : "text-gray-700 hover:text-blue-600 transition-colors";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-orange-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-orange-500 to-blue-600 bg-clip-text text-transparent drop-shadow-sm"
        >
          DK SAFARIS
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-lg">
          <Link to="/" className={isActive("/")}>
            Home
          </Link>
          <Link to="/rider" className={isActive("/rider")}>
            Booking
          </Link>
          <Link to="/driver" className={isActive("/driver")}>
            Driver
          </Link>
          <Link to="/safaris" className={isActive("/safaris")}>
            Safaris
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg border border-gray-300 hover:border-orange-400 hover:bg-orange-50 transition-all duration-300"
        >
          {isOpen ? (
            <X size={24} className="text-orange-500" />
          ) : (
            <Menu size={24} className="text-blue-600" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        ref={menuRef}
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-4 px-6 py-5 bg-gradient-to-br from-white via-orange-50 to-blue-50 border-t border-orange-100 shadow-md rounded-b-2xl">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className={isActive("/")}
          >
            Home
          </Link>
          <Link
            to="/rider"
            onClick={() => setIsOpen(false)}
            className={isActive("/rider")}
          >
            Booking
          </Link>
          <Link
            to="/driver"
            onClick={() => setIsOpen(false)}
            className={isActive("/driver")}
          >
            Driver
          </Link>
          <Link
            to="/safaris"
            onClick={() => setIsOpen(false)}
            className={isActive("/safaris")}
          >
            Safaris
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
