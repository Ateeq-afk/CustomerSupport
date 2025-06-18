import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, MapPin, Clock, Award, Users, Wrench } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="h-8 w-8 text-yellow-400" />
              <div>
                <h3 className="text-lg font-bold">Premium Appliance</h3>
                <p className="text-sm text-gray-400">Authorized Service Center</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Professional appliance repair services with over 20 years of experience. 
              Authorized service center for all major brands.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Award className="h-4 w-4 text-yellow-400" />
                <span>Licensed & Insured</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/washer-repair" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Washer Repair
                </Link>
              </li>
              <li>
                <Link to="/dryer-repair" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Dryer Repair
                </Link>
              </li>
              <li>
                <Link to="/refrigerator-repair" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Refrigerator Repair
                </Link>
              </li>
              <li>
                <Link to="/dishwasher-repair" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Dishwasher Repair
                </Link>
              </li>
              <li>
                <Link to="/oven-repair" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Oven Repair
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-yellow-400">(555) 123-4567</p>
                  <p className="text-sm text-gray-400">24/7 Emergency Service</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <p>service@premiumappliance.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <p>123 Service Center Dr</p>
                  <p className="text-gray-400">Your City, ST 12345</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <p>Mon-Fri: 8AM-6PM</p>
                  <p className="text-gray-400">Sat: 9AM-4PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Users className="h-6 w-6 text-yellow-400" />
                <span className="text-2xl font-bold">50,000+</span>
              </div>
              <p className="text-gray-400">Happy Customers</p>
            </div>
            <div>
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Wrench className="h-6 w-6 text-yellow-400" />
                <span className="text-2xl font-bold">20+</span>
              </div>
              <p className="text-gray-400">Years Experience</p>
            </div>
            <div>
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Award className="h-6 w-6 text-yellow-400" />
                <span className="text-2xl font-bold">100%</span>
              </div>
              <p className="text-gray-400">Satisfaction Guarantee</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Premium Appliance Service Center. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;