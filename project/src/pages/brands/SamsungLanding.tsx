import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle, Star, Shield, Zap, Award, Clock, Users, Wrench, Monitor, Smartphone, Tv, Wind, Snowflake } from 'lucide-react';

const SamsungLanding = () => {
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
    console.log('Samsung Service Request:', formData);
    alert('Thank you! Your Samsung service request has been submitted. We will contact you within 30 minutes.');
  };

  const appliances = [
    'Washing Machine',
    'Refrigerator', 
    'Air Conditioner',
    'Microwave Oven',
    'Television',
    'Dishwasher',
    'Dryer'
  ];

  const samsungProducts = [
    {
      name: 'Samsung Washing Machines',
      description: 'Front Load & Top Load washers with EcoBubble technology',
      features: ['EcoBubble Technology', 'Digital Inverter Motor', 'Smart Control', 'AddWash Door'],
      icon: <Wrench className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />,
      models: 'WW70, WW80, WA65, WA70 Series'
    },
    {
      name: 'Samsung Refrigerators',
      description: 'Single Door, Double Door, Side by Side & French Door models',
      features: ['Digital Inverter', 'Convertible Freezer', 'Twin Cooling Plus', 'SpaceMax Technology'],
      icon: <Snowflake className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />,
      models: 'RT28, RT34, RS72, RF23 Series'
    },
    {
      name: 'Samsung Air Conditioners',
      description: 'Split AC, Window AC & Cassette AC with Fast Cooling',
      features: ['Fast Cooling Mode', 'Digital Inverter', 'Copper Condenser', 'Anti-Bacterial Filter'],
      icon: <Wind className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />,
      models: 'AR12, AR18, AW18 Series'
    },
    {
      name: 'Samsung Smart TVs',
      description: 'QLED, Crystal UHD, and Smart TV with Tizen OS',
      features: ['Crystal Processor 4K', 'HDR10+', 'Smart TV Hub', 'Voice Control'],
      icon: <Tv className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />,
      models: 'QA55, UA43, UA50, UA65 Series'
    },
    {
      name: 'Samsung Microwaves',
      description: 'Solo, Grill & Convection microwave ovens',
      features: ['Ceramic Enamel Cavity', 'Power Defrost', 'Auto Cook Menu', 'Child Safety Lock'],
      icon: <Zap className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />,
      models: 'MS23, MS28, MC28 Series'
    },
    {
      name: 'Samsung Mobile Phones',
      description: 'Galaxy S Series, Galaxy A Series & Galaxy Note',
      features: ['Super AMOLED Display', 'Multi-Camera Setup', '5G Ready', 'Knox Security'],
      icon: <Smartphone className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />,
      models: 'Galaxy S24, A55, M35 Series'
    }
  ];

  const commonIssues = [
    {
      appliance: 'Washing Machine',
      issues: [
        'Not starting or turning on',
        'Water not filling or draining',
        'Excessive noise during operation',
        'Clothes not getting clean',
        'Door not opening or closing',
        'Error codes display',
        'Vibration during spin cycle',
        'Water leakage from machine'
      ]
    },
    {
      appliance: 'Refrigerator',
      issues: [
        'Not cooling properly',
        'Ice maker not working',
        'Water dispenser problems',
        'Strange noises from compressor',
        'Door seal issues',
        'Temperature fluctuations',
        'Frost buildup in freezer',
        'LED lights not working'
      ]
    },
    {
      appliance: 'Air Conditioner',
      issues: [
        'Not cooling effectively',
        'Remote control not responding',
        'Water leakage from indoor unit',
        'Strange smells from AC',
        'AC not turning on',
        'High electricity bills',
        'Ice formation on coils',
        'Noisy operation'
      ]
    },
    {
      appliance: 'Television',
      issues: [
        'No picture or black screen',
        'Sound but no picture',
        'Remote control not working',
        'Smart TV apps not loading',
        'WiFi connectivity issues',
        'Color distortion problems',
        'Horizontal or vertical lines',
        'TV not turning on'
      ]
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      text: 'Excellent Samsung washing machine repair! The technician was highly skilled and fixed my EcoBubble washer perfectly. Same day service as promised.',
      rating: 5,
      service: 'Washing Machine Repair',
      model: 'WW70J4263KW'
    },
    {
      name: 'Priya Sharma',
      location: 'Delhi',
      text: 'Outstanding Samsung refrigerator service. My double door fridge cooling issue was resolved quickly with genuine Samsung parts.',
      rating: 5,
      service: 'Refrigerator Repair',
      model: 'RT34M5538S8'
    },
    {
      name: 'Amit Patel',
      location: 'Bangalore',
      text: 'Best Samsung AC repair service. Fixed my split AC gas leakage and now it cools like new. Professional and reliable service.',
      rating: 5,
      service: 'AC Repair',
      model: 'AR12NV3JLMC'
    },
    {
      name: 'Sunita Reddy',
      location: 'Hyderabad',
      text: 'Amazing Samsung TV repair! My QLED TV screen issue was fixed perfectly. Technician was very knowledgeable about Samsung products.',
      rating: 5,
      service: 'TV Repair',
      model: 'QA55Q60TAKXXL'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Floating Toll-Free Number */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
        <a 
          href="tel:1800-SAMSUNG"
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-3 md:px-6 md:py-4 rounded-full shadow-2xl flex items-center space-x-2 md:space-x-3 transition-all duration-300 transform hover:scale-105 animate-pulse"
        >
          <Phone className="h-5 w-5 md:h-6 md:w-6" />
          <div className="hidden sm:block">
            <div className="text-xs md:text-sm font-semibold">Call Now</div>
            <div className="text-sm md:text-lg font-bold">1800-SAMSUNG</div>
          </div>
        </a>
      </div>

      {/* Samsung Header */}
      <header className="bg-black text-white py-3 md:py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 md:space-x-4">
              <div className="text-2xl md:text-3xl font-bold tracking-wider">SAMSUNG</div>
              <div className="text-xs md:text-sm text-gray-300">Service Center</div>
            </div>
            <div className="hidden md:flex items-center space-x-6 text-sm">
              <span>Support</span>
              <span>Products</span>
              <span>Service</span>
              <span>Innovation</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Samsung Style */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 md:py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/4792485/pexels-photo-4792485.jpeg)'
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                Samsung
                <span className="block text-blue-200">Service Center</span>
              </h1>
              <p className="text-base md:text-xl mb-6 md:mb-8 text-blue-100">
                Official Samsung authorized service center providing expert repair services for all Samsung appliances. Experience innovation and technology excellence with genuine Samsung parts and certified technicians.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-4 md:mb-6">
                <div className="bg-white text-blue-800 px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-semibold">
                  ✓ Innovation & Technology
                </div>
                <div className="bg-white text-blue-800 px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-semibold">
                  ✓ Global Leader
                </div>
              </div>
              <div className="flex items-center space-x-2 md:space-x-3 text-lg md:text-2xl font-bold">
                <Phone className="h-6 w-6 md:h-8 md:w-8" />
                <span>1800-SAMSUNG</span>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 text-gray-900">
              <div className="text-center mb-4 md:mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-blue-800 mb-2">Book Samsung Service</h2>
                <p className="text-sm md:text-base text-gray-600">Get expert repair service for your Samsung appliance</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                      placeholder="Enter mobile number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                    placeholder="Enter email address"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Samsung Appliance *</label>
                    <select
                      name="appliance"
                      required
                      value={formData.appliance}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                    >
                      <option value="">Select appliance</option>
                      {appliances.map((appliance, index) => (
                        <option key={index} value={appliance}>{appliance}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                    >
                      <option value="">Select time</option>
                      <option value="morning">Morning (9 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                      <option value="evening">Evening (4 PM - 7 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Issue Description *</label>
                  <textarea
                    name="issue"
                    required
                    rows={3}
                    value={formData.issue}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                    placeholder="Describe the problem with your Samsung appliance"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Service Address *</label>
                  <textarea
                    name="address"
                    required
                    rows={2}
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                    placeholder="Enter complete address for service"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 md:py-4 px-4 md:px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold text-sm md:text-lg"
                >
                  Book Samsung Service Now
                </button>
              </form>

              <div className="mt-4 md:mt-6 text-center">
                <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-xs md:text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-500" />
                    <span>Same Day Service</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-500" />
                    <span>Genuine Parts</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-500" />
                    <span>Warranty</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Samsung Products Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Samsung Products We Service
            </h2>
            <p className="text-base md:text-xl text-gray-600">
              Expert repair services for the complete Samsung product range
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {samsungProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-4 md:p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-3 md:mb-4">
                  <div className="bg-blue-100 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mr-3 md:mr-4">
                    {product.icon}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900">{product.name}</h3>
                </div>
                <p className="text-sm md:text-base text-gray-600 mb-3 md:mb-4">{product.description}</p>
                
                <div className="mb-3 md:mb-4">
                  <h4 className="text-xs md:text-sm font-semibold text-gray-900 mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-xs md:text-sm text-gray-600">
                        <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="text-xs md:text-sm text-blue-600 font-medium">
                  Popular Models: {product.models}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Issues Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Common Samsung Appliance Issues We Fix
            </h2>
            <p className="text-base md:text-xl text-gray-600">
              Our expert technicians can diagnose and repair all Samsung appliance problems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {commonIssues.map((category, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4 flex items-center">
                  <Wrench className="h-4 w-4 md:h-5 md:w-5 text-blue-600 mr-2" />
                  Samsung {category.appliance} Issues
                </h3>
                <ul className="space-y-2">
                  {category.issues.map((issue, idx) => (
                    <li key={idx} className="flex items-start text-sm md:text-base text-gray-600">
                      <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Samsung Features */}
      <section className="py-12 md:py-16 bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">Samsung Service Excellence</h2>
            <p className="text-base md:text-xl text-gray-200">Authorized service center with certified technicians</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center p-4 md:p-6">
              <div className="bg-white bg-opacity-20 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Shield className="h-6 w-6 md:h-8 md:w-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-semibold mb-2">Authorized Service</h3>
              <p className="text-sm md:text-base text-gray-200">Official Samsung service center with certified technicians</p>
            </div>
            
            <div className="text-center p-4 md:p-6">
              <div className="bg-white bg-opacity-20 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <CheckCircle className="h-6 w-6 md:h-8 md:w-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-semibold mb-2">Genuine Parts</h3>
              <p className="text-sm md:text-base text-gray-200">Only original Samsung components and parts</p>
            </div>
            
            <div className="text-center p-4 md:p-6">
              <div className="bg-white bg-opacity-20 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Clock className="h-6 w-6 md:h-8 md:w-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-semibold mb-2">Same Day Service</h3>
              <p className="text-sm md:text-base text-gray-200">Quick response and same-day repairs available</p>
            </div>
            
            <div className="text-center p-4 md:p-6">
              <div className="bg-white bg-opacity-20 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Award className="h-6 w-6 md:h-8 md:w-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-semibold mb-2">Warranty Backed</h3>
              <p className="text-sm md:text-base text-gray-200">All repairs backed by comprehensive warranty</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              What Samsung Customers Say
            </h2>
            <p className="text-base md:text-xl text-gray-600">
              Real reviews from satisfied Samsung appliance owners across India
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-4 md:p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-3 md:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 md:h-4 md:w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-3 md:mb-4 italic text-xs md:text-sm">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base">- {testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.location}</p>
                  <p className="text-xs md:text-sm text-blue-700">{testimonial.service}</p>
                  <p className="text-xs text-gray-400">Model: {testimonial.model}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Service Banner */}
      <section className="py-8 md:py-12 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 md:mb-4">
              Samsung Emergency Service Available 24/7
            </h2>
            <p className="text-sm md:text-lg mb-4 md:mb-6">
              Urgent Samsung appliance repair? We're here to help anytime, anywhere.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-6">
              <a
                href="tel:1800-SAMSUNG"
                className="bg-white text-red-600 px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2"
              >
                <Phone className="h-4 w-4 md:h-5 md:w-5" />
                <span>Call 1800-SAMSUNG</span>
              </a>
              <div className="text-sm md:text-lg">
                <span className="font-semibold">Response Time:</span> Within 2 hours
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Samsung Footer */}
      <footer className="bg-black text-white py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div>
              <div className="text-xl md:text-2xl font-bold mb-3 md:mb-4">SAMSUNG</div>
              <p className="text-gray-400 mb-3 md:mb-4 text-sm md:text-base">Official Samsung Service Center</p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="h-3 w-3 md:h-4 md:w-4" />
                  <span className="text-sm md:text-base">1800-SAMSUNG</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-3 w-3 md:h-4 md:w-4" />
                  <span className="text-sm md:text-base">service@samsung.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-3 w-3 md:h-4 md:w-4" />
                  <span className="text-sm md:text-base">Pan India Service</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Appliance Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li>Washing Machine Repair</li>
                <li>Refrigerator Service</li>
                <li>AC Repair & Installation</li>
                <li>Microwave Service</li>
                <li>TV Repair</li>
                <li>Dishwasher Service</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li>Service Booking</li>
                <li>Warranty Registration</li>
                <li>Spare Parts</li>
                <li>Service Status</li>
                <li>User Manuals</li>
                <li>Contact Support</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Samsung Innovation</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li>EcoBubble Technology</li>
                <li>Digital Inverter</li>
                <li>SmartThings Integration</li>
                <li>QLED Display</li>
                <li>SpaceMax Technology</li>
                <li>Twin Cooling Plus</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-gray-400 text-sm md:text-base">
            <p>&copy; 2024 Samsung Electronics. All rights reserved. Innovation never stops.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SamsungLanding;