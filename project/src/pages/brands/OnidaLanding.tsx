import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle, Star, Shield, Tv } from 'lucide-react';

const OnidaLanding = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    appliance: '',
    issue: '',
    address: '',
    preferredTime: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Onida Service Request:', formData);
    alert('Thank you! Your Onida service request has been submitted. We will contact you within 30 minutes.');
  };

  const appliances = [
    'Washing Machine',
    'Refrigerator', 
    'Air Conditioner',
    'Microwave Oven',
    'Television'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Onida Header */}
      <header className="bg-white shadow-sm py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-bold text-orange-600">ONIDA</div>
              <div className="text-sm text-gray-600">Neighbour's Envy, Owner's Pride</div>
            </div>
            <div className="hidden md:flex items-center space-x-6 text-sm text-gray-700">
              <span>Products</span>
              <span>Support</span>
              <span>Service</span>
              <span>About</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Onida Style */}
      <section className="relative bg-gradient-to-br from-orange-600 via-orange-500 to-red-500 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-5xl font-bold">ONIDA</div>
                <Tv className="h-8 w-8 text-orange-200" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Neighbour's Envy,
                <span className="block text-orange-200">Owner's Pride</span>
              </h1>
              <p className="text-xl mb-8 text-orange-100">
                Official Onida authorized service center providing trusted Indian brand service. Experience the pride of ownership with professional appliance care.
              </p>
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
                  ✓ Indian Heritage
                </div>
                <div className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
                  ✓ Owner's Pride
                </div>
              </div>
              <div className="flex items-center space-x-3 text-2xl font-bold">
                <Phone className="h-8 w-8" />
                <span>1800-ONIDA</span>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 text-gray-900">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-orange-600 mb-2">Book Onida Service</h2>
                <p className="text-gray-600">Experience the pride of Onida service excellence</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      placeholder="Enter mobile number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter email address"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Onida Appliance *</label>
                    <select
                      name="appliance"
                      required
                      value={formData.appliance}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="">Select appliance</option>
                      {appliances.map((appliance, index) => (
                        <option key={index} value={appliance}>{appliance}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="">Select time</option>
                      <option value="morning">Morning (9 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                      <option value="evening">Evening (4 PM - 7 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Issue Description *</label>
                  <textarea
                    name="issue"
                    required
                    rows={3}
                    value={formData.issue}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Describe the problem with your Onida appliance"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Address *</label>
                  <textarea
                    name="address"
                    required
                    rows={2}
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter complete address for service"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-600 text-white py-4 px-6 rounded-lg hover:bg-orange-700 transition-colors duration-200 font-semibold text-lg"
                >
                  Book Onida Service Now
                </button>
              </form>

              <div className="mt-6 text-center">
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Indian Heritage</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Owner's Pride</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Trusted Service</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onida Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Onida Service Excellence</h2>
            <p className="text-xl text-gray-600">Indian heritage meets modern service excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Authorized Service</h3>
              <p className="text-gray-600">Official Onida service center</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Tv className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Indian Heritage</h3>
              <p className="text-gray-600">Trusted brand legacy</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Pride Service</h3>
              <p className="text-gray-600">Owner's pride experience</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Quality Care</h3>
              <p className="text-gray-600">Neighbour's envy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Onida Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="text-3xl font-bold text-orange-500">ONIDA</div>
                <Tv className="h-6 w-6 text-orange-500" />
              </div>
              <p className="text-gray-400 mb-4">Neighbour's Envy, Owner's Pride - Official Onida Service Center</p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>1800-ONIDA</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>service@onida.com</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Washing Machine Repair</li>
                <li>Refrigerator Service</li>
                <li>AC Repair</li>
                <li>Microwave Service</li>
                <li>TV Repair</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Service Booking</li>
                <li>Warranty</li>
                <li>Parts</li>
                <li>Contact Us</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Onida Electronics. All rights reserved. Neighbour's Envy, Owner's Pride.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default OnidaLanding;