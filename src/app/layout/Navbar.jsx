import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import BusinessOverlay from './Overlay';

const Navbar = () => {

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayManuallyClosed, setOverlayManuallyClosed] = useState(false);
  const location = useLocation();
  const wrapperRef = useRef(null);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Who we are', path: '/who-we-are' },
    { label: 'What we do', path: '/what-we-do' },
    { label: 'Our Ecosystem' },
    { label: 'Insights', path: '/insights' },
    { label: 'Careers', path: '/careers' },
  ];

  useEffect(() => {
    setIsMobileMenuOpen(false);
    if (location.pathname === '/') {
      setShowOverlay(false);
      setOverlayManuallyClosed(false);
    }
  }, [location.pathname]);



  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowOverlay(false);
        setOverlayManuallyClosed(true);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseLeave = () => {
    if (!overlayManuallyClosed) {
      setShowOverlay(false);
    }
  };

  return (
    <div ref={wrapperRef} onMouseLeave={handleMouseLeave}>
      <nav
        className={`fixed top-0 left-0 w-full h-20 z-50 transition-all duration-300 bg-white shadow-md text-black `}
      >
        <div className="flex items-center justify-between h-full px-6 xl:px-20">
          {/* Logo */}
          <Link to="/">
            <img
              src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Newgen%20Copy1%20(3).png?updatedAt=1753858388249"
              alt="Logo"
              className="h-10"
            />
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden xl:flex space-x-8 text-sm font-medium relative">
            {navLinks.map(({ label, path }) => (
              <li
                key={label}
                onMouseEnter={() => {
                  if (label === 'Our Ecosystem') {
                    setOverlayManuallyClosed(true);
                    setShowOverlay(true);
                  }
                }}
                onMouseLeave={() => {
                  if (label === 'Our Ecosystem' && !overlayManuallyClosed) {
                    setShowOverlay(true);
                  }
                }}
              >
                {label === 'Our Ecosystem' ? (
                  <button
                    type="button"
                    onClick={() => {
                      setOverlayManuallyClosed(false);
                      setShowOverlay((prev) => !prev);
                    }}
                    className="flex items-center space-x-1 cursor-pointer hover:underline hover:text-yellow-300 transition bg-transparent"
                  >
                    <span>{label}</span>
                    <ChevronDown size={14} className="mt-0.5" />
                  </button>
                ) : (
                  <Link
                    to={path}
                    className="hover:underline hover:text-yellow-300 transition"
                    onClick={() => {
                      setShowOverlay(false);
                      setOverlayManuallyClosed(true);
                    }}
                  >
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <div className="xl:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Contact Button */}
          <Link
            to="/contact-us"
            className="hidden xl:inline-block bg-yellow-500 hover:bg-yellow-600 text-white text-sm px-4 py-2 rounded shadow-md hover:shadow-lg transform hover:scale-105 transition duration-300 ease-in-out font-semibold animate-pulse-slow"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="xl:hidden bg-white shadow-lg px-6 pt-4 pb-6 space-y-3 text-black text-sm font-medium">
            {navLinks.map(({ label, path }) => (
              <div key={label} className="flex justify-between items-center">
                {label === 'Our Ecosystem' ? (
                  <button
                    onClick={() => {
                      setOverlayManuallyClosed(false);
                      setShowOverlay((prev) => !prev);
                    }}
                    className="w-full flex justify-between items-center cursor-pointer hover:underline hover:text-yellow-400 transition"
                  >
                    <span>{label}</span>
                    <ChevronDown size={18} />
                  </button>
                ) : (
                  <Link
                    to={path}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setShowOverlay(false);
                      setOverlayManuallyClosed(true);
                    }}
                    className="block hover:underline hover:text-yellow-400 transition"
                  >
                    {label}
                  </Link>
                )}
              </div>
            ))}

            <Link
              to="/contact-us"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block mt-4 bg-yellow-400 text-center hover:bg-yellow-500 text-white px-4 py-2 rounded shadow-md font-semibold transition duration-300"
            >
              Contact Us
            </Link>
          </div>
        )}
      </nav>

      {/* Overlay */}
      {showOverlay && (
        <BusinessOverlay
          onClose={() => {
            setOverlayManuallyClosed(true);
            setShowOverlay(false);
          }}
        />
      )}

      {/* Animations */}
      <style>{`
        @keyframes pulseSlow {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 rgba(0, 0, 0, 0); }
          50% { transform: scale(1.05); box-shadow: 0 0 12px rgba(234, 179, 8, 0.5); }
        }
        .animate-pulse-slow {
          animation: pulseSlow 2.5s infinite;
        }
      `}</style>
    </div>
  );
};

export default Navbar;
