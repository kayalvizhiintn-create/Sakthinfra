import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLightHeader, setIsLightHeader] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const location = useLocation();

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Find if any light section is currently at the top of the viewport
        const lightSections = entries.filter(entry => entry.isIntersecting);
        if (lightSections.length > 0) {
          setIsLightHeader(true);
        } else {
          setIsLightHeader(false);
        }
      },
      { threshold: [0, 0.1], rootMargin: "-80px 0px -90% 0px" }
    );

    // Observe sections that are light-themed across all pages
    const lightElements = document.querySelectorAll(`
      .about, 
      section.bg-\\[\\#f8f8ff\\], 
      .advantages-bento, 
      .certifications-showcase,
      .kinetic-story-light,
      .quantum-dashboard-image,
      .journey-legacy-light,
      section.bg-white,
      .sustainability-section,
      .operational-integrity-section,
      .bg-slate-50,
      section.py-24.px-6
    `);
    lightElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      lightElements.forEach(el => observer.unobserve(el));
    };
  }, [location.pathname]); // Re-observe on route change

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Capabilities', path: '/capabilities' },
    { name: 'Products', path: '/products' },
    { name: 'Commitment', path: '/commitment' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-[20px] left-1/2 -translate-x-1/2 w-[95%] max-w-[1400px] h-[75px] flex justify-between items-center z-[9999] rounded-[24px] border transition-all duration-700 px-8 
      ${isLightHeader
          ? 'bg-white/90 border-black/5 shadow-[0_20px_50px_rgba(0,0,0,0.1)] backdrop-blur-2xl'
          : isScrolled
            ? 'bg-[#0d1b2a]/80 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-2xl'
            : 'bg-[#0d1b2a] border-white/10 shadow-lg backdrop-blur-sm'}`}
    >
      <Link to="/" className="flex items-center no-underline transition-transform duration-500 hover:scale-105 shrink-0">
        <img
          src="/logo/logo.png"
          alt="Sakthi Infra Tex"
          className={`h-9 w-auto object-contain transition-all duration-500 ${isLightHeader ? 'brightness-0' : 'brightness-0 invert'}`}
        />
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden lg:block">
        <ul className="flex list-none gap-[35px] items-center m-0 p-0">
          {navLinks.slice(0, -1).map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`text-[12px] font-semibold uppercase tracking-[2px] relative no-underline transition-all duration-300 hover:text-accent-orange group 
                ${location.pathname === link.path
                    ? 'text-accent-orange'
                    : isLightHeader ? 'text-[#0d1b2a]' : 'text-white/90'}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-[1.5px] bg-accent-orange transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-6">
        <Link
          to="/contact"
          className={`hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full text-[12px] font-bold uppercase tracking-[1.5px] transition-all duration-500 shadow-lg 
          ${isLightHeader
              ? 'bg-[#0d1b2a] text-white hover:bg-accent-orange shadow-black/5'
              : 'bg-accent-orange text-white hover:bg-white hover:text-accent-orange shadow-accent-orange/20'}`}
        >
          Work With Us
        </Link>

        <button
          onClick={toggleTheme}
          className={`p-2.5 rounded-full border transition-all duration-300 ${isLightHeader
            ? 'border-black/10 text-[#0d1b2a] hover:bg-black/5'
            : 'border-white/10 text-white hover:bg-white/5'
            }`}
          aria-label="Toggle Theme"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <button className={`transition-colors duration-300 lg:hidden ${isLightHeader ? 'text-[#0d1b2a]' : 'text-white'} hover:text-accent-orange`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={`absolute top-[85px] left-0 right-0 backdrop-blur-3xl rounded-[32px] shadow-2xl border p-10 lg:hidden animate-in fade-in slide-in-from-top-4 duration-500 
          ${isLightHeader ? 'bg-white/98 border-black/5' : 'bg-[#0d1b2a]/98 border-white/10'}`}>
          <ul className="flex flex-col gap-6 list-none text-center m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`text-[15px] font-bold uppercase tracking-[2px] block py-2 
                  ${location.pathname === link.path
                      ? 'text-accent-orange'
                      : isLightHeader ? 'text-[#0d1b2a]' : 'text-white'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="pt-4 border-t border-dashed border-black/10 dark:border-white/10 flex justify-center">
              <button
                onClick={() => {
                  toggleTheme();
                  setIsMenuOpen(false);
                }}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-[14px] font-bold uppercase tracking-[1.5px] transition-all duration-300 border ${theme === 'light'
                  ? 'border-black/10 text-[#0d1b2a] bg-black/5'
                  : 'border-white/10 text-white bg-white/5'
                  }`}
              >
                {theme === 'light' ? <><Moon size={16} /> Dark Mode</> : <><Sun size={16} /> Light Mode</>}
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
