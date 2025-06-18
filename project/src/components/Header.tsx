import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Shield, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBrandsOpen, setIsBrandsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  const brands = [
    { name: 'Samsung', path: '/samsung-service' },
    { name: 'LG', path: '/lg-service' },
    { name: 'Bosch', path: '/bosch-service' },
    { name: 'Whirlpool', path: '/whirlpool-service' },
    { name: 'Panasonic', path: '/panasonic-service' },
    { name: 'Godrej', path: '/godrej-service' },
    { name: 'Sony', path: '/sony-service' },
    { name: 'Haier', path: '/haier-service' },
    { name: 'Onida', path: '/onida-service' },
    { name: 'IFB', path: '/ifb-service' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 md:space-x-3">
            <Shield className="h-6 w-6 md:h-8 md:w-8 text-blue-700" />
            <div>
              <h1 className="text-lg md:text-xl font-bold text-gray-900">Premium Appliance</h1>
              <p className="text-xs text-blue-700 -mt-1 hidden sm:block">Authorized Service Center</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-blue-700 border-b-2 border-blue-700 pb-1'
                    : 'text-gray-700 hover:text-blue-700'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Brands Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsBrandsOpen(!isBrandsOpen)}
                className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors duration-200"
              >
                <span>Brands</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              
              {isBrandsOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                  {brands.map((brand) => (
                    <Link
                      key={brand.path}
                      to={brand.path}
                      onClick={() => setIsBrandsOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200"
                    >
                      {brand.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
            <div className="text-right">
              <p className="text-xs text-gray-600">Emergency Service</p>
              <p className="text-sm xl:text-lg font-bold text-blue-700">(555) 123-4567</p>
            </div>
            <Link
              to="/contact"
              className="bg-blue-700 text-white px-4 py-2 xl:px-6 xl:py-2 rounded-full hover:bg-blue-800 transition-colors duration-200 font-medium text-sm"
            >
              Schedule Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-blue-700"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-base font-medium px-4 py-2 rounded-md transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'text-blue-700 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Brands */}
              <div className="px-4">
                <p className="text-sm font-semibold text-gray-900 mb-2">Brands</p>
                <div className="grid grid-cols-2 gap-2">
                  {brands.map((brand) => (
                    <Link
                      key={brand.path}
                      to={brand.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-sm text-gray-700 hover:text-blue-700 py-1"
                    >
                      {brand.name}
                    </Link>
                  ))}
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4 px-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Phone className="h-5 w-5 text-blue-700" />
                  <div>
                    <p className="text-sm text-gray-600">Emergency Service</p>
                    <p className="text-lg font-bold text-blue-700">(555) 123-4567</p>
                  </div>
                </div>
                <Link
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full bg-blue-700 text-white text-center px-6 py-3 rounded-full hover:bg-blue-800 transition-colors duration-200 font-medium"
                >
                  Schedule Now
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;