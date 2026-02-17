import React, { useState, useEffect, useRef } from 'react';
import { useNavigation, Page } from '@/contexts/NavigationContext';
import { Menu, X, ChevronDown, Globe, Cloud, Code, BarChart3, Brain } from 'lucide-react';

const Navbar: React.FC = () => {
  const { currentPage, navigate } = useNavigation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (page: Page) => {
    navigate(page);
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  };

  const services = [
    { page: 'cloud' as Page, label: 'Cloud Services', icon: Cloud },
    { page: 'webdev' as Page, label: 'Web Development', icon: Code },
    { page: 'data' as Page, label: 'Data Analytics', icon: BarChart3 },
    { page: 'ai' as Page, label: 'AI Solutions', icon: Brain },
  ];

  const navLinks: { page: Page; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'about', label: 'About Us' },
    { page: 'industries', label: 'Industries' },
    { page: 'projects', label: 'Projects' },
    { page: 'blog', label: 'Insights' },
    { page: 'contact', label: 'Contact' },
  ];

  const isActive = (page: Page) => currentPage === page;
  const isServiceActive = ['services', 'cloud', 'webdev', 'data', 'ai'].includes(currentPage);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 group"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg transition-all duration-300 ${
              scrolled ? 'bg-[#0A2463] text-white' : 'bg-white/20 text-white backdrop-blur-sm border border-white/30'
            } group-hover:scale-105`}>
              V
            </div>
            <div className="flex flex-col">
              <span className={`text-lg font-bold leading-tight transition-colors duration-300 ${
                scrolled ? 'text-[#0A2463]' : 'text-white'
              }`}>
                VRC
              </span>
              <span className={`text-[10px] font-medium leading-tight transition-colors duration-300 ${
                scrolled ? 'text-gray-500' : 'text-white/70'
              }`}>
                Pvt. Ltd
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 2).map((link) => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.page)
                    ? scrolled
                      ? 'text-[#0A2463] bg-blue-50'
                      : 'text-white bg-white/20'
                    : scrolled
                    ? 'text-gray-600 hover:text-[#0A2463] hover:bg-gray-50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}

            {/* Services Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                onMouseEnter={() => setServicesOpen(true)}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isServiceActive
                    ? scrolled
                      ? 'text-[#0A2463] bg-blue-50'
                      : 'text-white bg-white/20'
                    : scrolled
                    ? 'text-gray-600 hover:text-[#0A2463] hover:bg-gray-50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                Services
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {servicesOpen && (
                <div
                  onMouseLeave={() => setServicesOpen(false)}
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  <button
                    onClick={() => handleNav('services')}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#0A2463] transition-colors"
                  >
                    <Globe className="w-5 h-5 text-[#3BCEAC]" />
                    <div className="text-left">
                      <div className="font-semibold">All Services</div>
                      <div className="text-xs text-gray-400">Overview of our offerings</div>
                    </div>
                  </button>
                  <div className="border-t border-gray-100 my-1" />
                  {services.map((s) => (
                    <button
                      key={s.page}
                      onClick={() => handleNav(s.page)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                        isActive(s.page)
                          ? 'bg-blue-50 text-[#0A2463]'
                          : 'text-gray-700 hover:bg-blue-50 hover:text-[#0A2463]'
                      }`}
                    >
                      <s.icon className="w-5 h-5 text-[#3BCEAC]" />
                      <span className="font-medium">{s.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(2).map((link) => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.page)
                    ? scrolled
                      ? 'text-[#0A2463] bg-blue-50'
                      : 'text-white bg-white/20'
                    : scrolled
                    ? 'text-gray-600 hover:text-[#0A2463] hover:bg-gray-50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}

            <button
              onClick={() => handleNav('contact')}
              className="ml-4 px-5 py-2.5 bg-[#3BCEAC] text-[#0A2463] text-sm font-semibold rounded-lg hover:bg-[#2fb898] transition-all duration-200 hover:shadow-lg hover:shadow-[#3BCEAC]/25"
            >
              Get in Touch
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-[#0A2463] hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.slice(0, 2).map((link) => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.page) ? 'bg-blue-50 text-[#0A2463]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </button>
            ))}

            {/* Mobile Services */}
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isServiceActive ? 'bg-blue-50 text-[#0A2463]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Services
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileServicesOpen && (
                <div className="ml-4 mt-1 space-y-1">
                  <button
                    onClick={() => handleNav('services')}
                    className="w-full text-left px-4 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 hover:text-[#0A2463]"
                  >
                    All Services
                  </button>
                  {services.map((s) => (
                    <button
                      key={s.page}
                      onClick={() => handleNav(s.page)}
                      className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                        isActive(s.page) ? 'bg-blue-50 text-[#0A2463]' : 'text-gray-500 hover:bg-gray-50 hover:text-[#0A2463]'
                      }`}
                    >
                      <s.icon className="w-4 h-4" />
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(2).map((link) => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.page) ? 'bg-blue-50 text-[#0A2463]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </button>
            ))}

            <button
              onClick={() => handleNav('contact')}
              className="w-full mt-2 px-4 py-3 bg-[#3BCEAC] text-[#0A2463] text-sm font-semibold rounded-lg hover:bg-[#2fb898] transition-colors"
            >
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
