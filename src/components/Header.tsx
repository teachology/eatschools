import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hexagon as Dragon } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900 text-white shadow-lg py-2'
          : 'bg-transparent text-white py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link
          to="/"
          className="flex items-center space-x-2 text-xl md:text-2xl font-bold"
          onClick={closeMenu}
        >
          <Dragon className="h-8 w-8 text-red-500" />
          <span className="hidden sm:inline">Mr. Mina Bebawy</span>
          <span className="sm:hidden">Mr. Bebawy</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <NavLink to="/" active={location.pathname === '/'}>
            Home
          </NavLink>
          <NavLink
            to="/encyclopedia"
            active={location.pathname === '/encyclopedia'}
          >
            Encyclopedia
          </NavLink>
          <NavLink
            to="/daily-tasks"
            active={location.pathname === '/daily-tasks'}
          >
            Daily Tasks
          </NavLink>
          <a
            href="https://eatschools.com/eat"
            target="_blank"
            rel="noopener noreferrer"
            className="relative px-3 py-2 font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors duration-300 group"
          >
            <span className="relative z-10">LMS Portal</span>
            <span className="absolute inset-0 h-full w-0 bg-amber-500 rounded-md -z-0 group-hover:w-full transition-all duration-300"></span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`fixed inset-0 bg-slate-900 z-40 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 text-white text-xl">
          <MobileNavLink to="/" onClick={closeMenu}>
            Home
          </MobileNavLink>
          <MobileNavLink to="/encyclopedia" onClick={closeMenu}>
            Encyclopedia
          </MobileNavLink>
          <MobileNavLink to="/daily-tasks" onClick={closeMenu}>
            Daily Tasks
          </MobileNavLink>
          <a
            href="https://eatschools.com/eat"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
            onClick={closeMenu}
          >
            LMS Portal
          </a>
        </div>
      </div>
    </header>
  );
};

const NavLink = ({
  to,
  active,
  children,
}: {
  to: string;
  active: boolean;
  children: React.ReactNode;
}) => {
  return (
    <Link
      to={to}
      className={`relative px-3 py-2 font-medium hover:text-amber-300 transition-colors ${
        active ? 'text-amber-300' : 'text-white'
      }`}
    >
      {children}
      <span
        className={`absolute bottom-0 left-0 w-full h-0.5 bg-amber-300 transform origin-left transition-transform duration-300 ${
          active ? 'scale-x-100' : 'scale-x-0'
        } hover:scale-x-100`}
      ></span>
    </Link>
  );
};

const MobileNavLink = ({
  to,
  onClick,
  children,
}: {
  to: string;
  onClick: () => void;
  children: React.ReactNode;
}) => {
  return (
    <Link
      to={to}
      className="px-4 py-2 hover:text-amber-300 transition-colors w-full text-center"
      onClick={onClick}
    >
      {children}
    </Link>
  );
};

export default Header;