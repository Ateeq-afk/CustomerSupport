import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle, Star, Shield, Wrench, Zap, Award, Clock, Users, Settings, Cog, Snowflake, Droplets, Wind } from 'lucide-react';

const BoschLanding = () => {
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
    console.log('Bosch Service Request:', formData);
    alert('Thank you! Your Bosch service request has been submitted. We will contact you within 30 minutes.');
  };

  const appliances = [
    'Washing Machine',
    'Refrigerator', 
    'Dishwasher',
    'Microwave Oven'
  ];

  const boschProducts = [
    {
      name: 'Bosch Washing Machines',
      description: 'Front Load washers with EcoSilence Drive and ActiveWater Plus technology',
      features: ['EcoSilence Drive', 'ActiveWater Plus', 'VarioPerfect', 'AntiVibration Design'],
      icon: <Droplets className="h-6 w-6 md:h-8 md:w-8 text-green-700" />,
      models: 'WAJ, WAK, WAT, WAW Series',
      image: 'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg'
    },
    {
      name: 'Bosch Refrigerators',
      description: 'Multi-door and Side-by-Side refrigerators with VitaFresh technology',
      features: ['VitaFresh Technology', 'NoFrost System', 'MultiAirflow', 'LED Lighting'],
      icon: <Snowflake className="h-6 w-6 md:h-8 md:w-8 text-green-700" />,
      models: 'KGN, KGF, KAN Series',
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg'
    },
    {
      name: 'Bosch Dishwashers',
      description: 'Built-in and Free-standing dishwashers with PerfectDry technology',
      features: ['PerfectDry Technology', 'AquaStop Protection', 'EcoSilence Drive', 'FlexSpace Baskets'],
      icon: <Settings className="h-6 w-6 md:h-8 md:w-8 text-green-700" />,
      models: 'SMS, SMV, SPS Series',
      image: 'https://images.pexels.com/photos/1366957/pexels-photo-1366957.jpeg'
    },
    {
      name: 'Bosch Microwave Ovens',
      description: 'Built-in and Countertop microwaves with AutoPilot programs',
      features: ['AutoPilot Programs', 'Ceramic Enamel Interior', 'Child Safety Lock', 'LED Display'],
      icon: <Zap className="h-6 w-6 md:h-8 md:w-8 text-green-700" />,
      models: 'BFL, BEL, HMT Series',
      image: 'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg'
    }
  ];

  const commonIssues = [
    {
      appliance: 'Washing Machine',
      issues: [
        'EcoSilence Drive motor problems',
        'ActiveWater Plus system malfunction',
        'Door lock mechanism failure',
        'Drum bearing replacement',
        'Control panel not responding',
        'Water drainage issues',
        'Spin cycle vibration problems',
        'Error codes display'
      ]
    },
    {
      appliance: 'Refrigerator',
      issues: [
        'VitaFresh compartment not cooling',
        'NoFrost system malfunction',
        'Temperature fluctuations',
        'Ice maker not working',
        'Door seal replacement',
        'Compressor noise issues',
        'LED lighting problems',
        'Water dispenser leakage'
      ]
    },
    {
      appliance: 'Dishwasher',
      issues: [
        'PerfectDry not functioning',
        'AquaStop system activation',
        'Spray arm blockages',
        'Door latch problems',
        'Water not draining properly',
        'Detergent dispenser issues',
        'Unusual noise during operation',
        'Control panel malfunction'
      ]
    },
    {
      appliance: 'Microwave Oven',
      issues: [
        'AutoPilot programs not working',
        'Magnetron replacement needed',
        'Turntable motor failure',
        'Door switch problems',
        'Control panel unresponsive',
        'Interior light not working',
        'Heating element issues',
        'Ventilation fan problems'
      ]
    }
  ];

  const boschTechnologies = [
    {
      name: 'EcoSilence Drive',
      description: 'Brushless motor technology for quiet and efficient operation',
      icon: <Cog className="h-8 w-8 md:h-10 md:w-10" />,
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg'
    },
    {
      name: 'VitaFresh Technology',
      description: 'Optimal storage conditions to keep food fresh longer',
      icon: <Snowflake className="h-8 w-8 md:h-10 md:w-10" />,
      image: 'https://images.pexels.com/photos/1366957/pexels-photo-1366957.jpeg'
    },
    {
      name: 'PerfectDry System',
      description: 'Advanced drying technology for spotless dishes',
      icon: <Droplets className="h-8 w-8 md:h-10 md:w-10" />,
      image: 'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg'
    },
    {
      name: 'ActiveWater Plus',
      description: 'Intelligent water management for maximum efficiency',
      icon: <Wind className="h-8 w-8 md:h-10 md:w-10" />,
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg'
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      text: 'Excellent Bosch washing machine repair! The EcoSilence Drive motor was replaced perfectly. German engineering at its finest.',
      rating: 5,
      service: 'Washing Machine Repair',
      model: 'Bosch WAJ28262IN'
    },
    {
      name: 'Priya Sharma',
      location: 'Delhi',
      text: 'Outstanding Bosch refrigerator service. VitaFresh compartment cooling issue resolved with genuine Bosch parts.',
      rating: 5,
      service: 'Refrigerator Repair',
      model: 'Bosch KGN36VL45I'
    },
    {
      name: 'Amit Patel',
      location: 'Bangalore',
      text: 'Best Bosch dishwasher repair! PerfectDry system was fixed and now dishes come out spotless. Professional service.',
      rating: 5,
      service: 'Dishwasher Repair',
      model: 'Bosch SMS66GI01I'
    },
    {
      name: 'Sunita Reddy',
      location: 'Hyderabad',
      text: 'Amazing Bosch microwave service! AutoPilot programs working perfectly after repair. Invented for life indeed!',
      rating: 5,
      service: 'Microwave Repair',
      model: 'Bosch BFL523MS0'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Floating Toll-Free Number */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
        <a 
          href="tel:1800-BOSCH"
          className="bg-green-700 hover:bg-green-800 text-white px-3 py-3 md:px-6 md:py-4 rounded-full shadow-2xl flex items-center space-x-2 md:space-x-3 transition-all duration-300 transform hover:scale-105 animate-pulse"
        >
          <Phone className="h-5 w-5 md:h-6 md:w-6" />
          <div className="hidden sm:block">
            <div className="text-xs md:text-sm font-semibold">Call Now</div>
            <div className="text-sm md:text-lg font-bold">1800-BOSCH</div>
          </div>
        </a>
      </div>

      {/* Bosch Header */}
      <header className="bg-white shadow-sm py-4 md:py-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="text-3xl md:text-4xl font-bold text-green-700" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
              <div className="text-xs md:text-sm text-gray-600" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Invented for life</div>
            </div>
            <div className="hidden md:flex items-center space-x-8 text-sm text-gray-700" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              <span className="hover:text-green-700 cursor-pointer transition-colors duration-200">Products</span>
              <span className="hover:text-green-700 cursor-pointer transition-colors duration-200">Solutions</span>
              <span className="hover:text-green-700 cursor-pointer transition-colors duration-200">Service</span>
              <span className="hover:text-green-700 cursor-pointer transition-colors duration-200">Company</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Bosch Premium Style */}
      <section className="relative bg-gradient-to-br from-green-700 via-green-600 to-teal-600 text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg)'
          }}
        ></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white opacity-3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <div className="flex items-center space-x-3 md:space-x-4 mb-6 md:mb-8">
                <div className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
                <Wrench className="h-8 w-8 md:h-12 md:w-12 text-green-200" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                Invented for life
                <span className="block text-green-200">Service Center</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 md:mb-10 text-green-100 leading-relaxed" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                Official Bosch authorized service center delivering German engineering excellence. Experience precision, reliability, and innovation with every service for your Bosch appliances.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6 mb-8">
                <div className="bg-white text-green-700 px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-semibold hover:bg-gray-100 transition-colors duration-200" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                  ✓ German Engineering
                </div>
                <div className="bg-white text-green-700 px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-semibold hover:bg-gray-100 transition-colors duration-200" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                  ✓ Precision Service
                </div>
              </div>
              <div className="flex items-center space-x-3 md:space-x-4 text-xl md:text-3xl font-bold" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                <Phone className="h-8 w-8 md:h-10 md:w-10" />
                <span>1800-BOSCH</span>
              </div>
            </div>

            {/* Premium Contact Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 text-gray-900 backdrop-blur-sm">
              <div className="text-center mb-6 md:mb-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="text-2xl md:text-3xl font-bold text-green-700" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-green-700 mb-3" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Book Bosch Service</h2>
                <p className="text-base md:text-lg text-gray-600" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Experience German engineering precision for your Bosch appliance</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base md:text-lg transition-all duration-200"
                      style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base md:text-lg transition-all duration-200"
                      style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}
                      placeholder="Enter mobile number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base md:text-lg transition-all duration-200"
                    style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}
                    placeholder="Enter email address"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Bosch Appliance *</label>
                    <select
                      name="appliance"
                      required
                      value={formData.appliance}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base md:text-lg transition-all duration-200"
                      style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}
                    >
                      <option value="">Select appliance</option>
                      {appliances.map((appliance, index) => (
                        <option key={index} value={appliance}>{appliance}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Preferred Time</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base md:text-lg transition-all duration-200"
                      style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}
                    >
                      <option value="">Select time</option>
                      <option value="morning">Morning (9 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                      <option value="evening">Evening (4 PM - 7 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Issue Description *</label>
                  <textarea
                    name="issue"
                    required
                    rows={4}
                    value={formData.issue}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base md:text-lg transition-all duration-200"
                    style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}
                    placeholder="Describe the problem with your Bosch appliance"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Service Address *</label>
                  <textarea
                    name="address"
                    required
                    rows={3}
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base md:text-lg transition-all duration-200"
                    style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}
                    placeholder="Enter complete address for service"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-700 text-white py-4 md:py-5 px-6 md:px-8 rounded-xl hover:bg-green-800 transition-all duration-300 font-semibold text-lg md:text-xl transform hover:scale-105"
                  style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}
                >
                  Book Bosch Service Now
                </button>
              </form>

              <div className="mt-6 md:mt-8 text-center">
                <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-sm md:text-base text-gray-600" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500" />
                    <span>German Quality</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500" />
                    <span>Precision Service</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500" />
                    <span>Innovation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bosch Products Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-2xl md:text-3xl font-bold text-green-700 mr-4" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
              <span className="text-2xl md:text-3xl font-bold text-gray-700" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Appliances</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              Bosch Products We Service
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              Expert repair services for the complete Bosch appliance range with German engineering precision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {boschProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div 
                  className="h-48 md:h-56 bg-cover bg-center relative overflow-hidden"
                  style={{ backgroundImage: `url(${product.image})` }}
                >
                  <div className="absolute inset-0 bg-green-700 bg-opacity-70 group-hover:bg-opacity-50 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white bg-opacity-20 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      {product.icon}
                    </div>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>{product.name}</h3>
                  <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>{product.description}</p>
                  
                  <div className="mb-4 md:mb-6">
                    <h4 className="text-xs md:text-sm font-semibold text-gray-900 mb-3" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Key Features:</h4>
                    <ul className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-xs md:text-sm text-gray-600" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                          <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="text-xs md:text-sm text-green-700 font-medium" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                    <span className="font-semibold">Models:</span> {product.models}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bosch Technologies */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-xl md:text-2xl font-bold text-green-700 mr-4" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
              <span className="text-xl md:text-2xl text-gray-700" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Innovation</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              German Engineering Technologies
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              Advanced technologies that make Bosch appliances the pinnacle of German engineering excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {boschTechnologies.map((tech, index) => (
              <div key={index} className="text-center group">
                <div 
                  className="relative h-32 md:h-40 bg-cover bg-center rounded-2xl mb-6 overflow-hidden"
                  style={{ backgroundImage: `url(${tech.image})` }}
                >
                  <div className="absolute inset-0 bg-green-700 bg-opacity-70 group-hover:bg-opacity-50 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white bg-opacity-20 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center backdrop-blur-sm text-white">
                      {tech.icon}
                    </div>
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>{tech.name}</h3>
                <p className="text-sm md:text-base text-gray-600" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Issues Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-xl md:text-2xl font-bold text-green-700 mr-4" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
              <Wrench className="h-6 w-6 md:h-8 md:w-8 text-gray-700" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              Bosch Appliance Issues We Fix
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              Our expert technicians can diagnose and repair all Bosch appliance problems with German precision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {commonIssues.map((category, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 md:mb-6 flex items-center" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                  <Wrench className="h-5 w-5 md:h-6 md:w-6 text-green-700 mr-3" />
                  Bosch {category.appliance} Issues
                </h3>
                <ul className="space-y-3">
                  {category.issues.map((issue, idx) => (
                    <li key={idx} className="flex items-start text-sm md:text-base text-gray-600" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                      <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Excellence */}
      <section className="py-16 md:py-24 bg-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-xl md:text-2xl font-bold mr-4" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
              <Award className="h-6 w-6 md:h-8 md:w-8 text-green-200" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Bosch Service Excellence</h2>
            <p className="text-lg md:text-xl text-green-200" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>German engineering meets precision service excellence</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center group">
              <div className="bg-white bg-opacity-20 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-opacity-30 transition-all duration-300">
                <Shield className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Authorized Service</h3>
              <p className="text-sm md:text-base text-green-200" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Official Bosch service center</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-white bg-opacity-20 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-opacity-30 transition-all duration-300">
                <Wrench className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>German Engineering</h3>
              <p className="text-sm md:text-base text-green-200" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Precision and reliability</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-white bg-opacity-20 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-opacity-30 transition-all duration-300">
                <Phone className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Expert Support</h3>
              <p className="text-sm md:text-base text-green-200" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Professional assistance</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-white bg-opacity-20 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-opacity-30 transition-all duration-300">
                <Star className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Innovation</h3>
              <p className="text-sm md:text-base text-green-200" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Invented for life</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-xl md:text-2xl font-bold text-green-700 mr-4" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
              <Users className="h-6 w-6 md:h-8 md:w-8 text-gray-700" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              What Bosch Customers Say
            </h2>
            <p className="text-lg md:text-xl text-gray-600" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              Real reviews from satisfied Bosch appliance owners across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 border border-gray-200 p-6 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-4 md:mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 md:h-5 md:w-5 text-green-700 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 md:mb-6 italic text-sm md:text-base" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>- {testimonial.name}</p>
                  <p className="text-xs md:text-sm text-gray-500" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>{testimonial.location}</p>
                  <p className="text-xs md:text-sm text-green-700 mt-1" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>{testimonial.service}</p>
                  <p className="text-xs text-gray-400" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Model: {testimonial.model}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Service Banner */}
      <section className="py-12 md:py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="text-2xl md:text-3xl font-bold text-green-500 mr-4" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
              <Clock className="h-6 w-6 md:h-8 md:w-8 text-green-500" />
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              Bosch Emergency Service Available 24/7
            </h2>
            <p className="text-base md:text-lg mb-6 md:mb-8 text-gray-300" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
              Urgent Bosch appliance repair? We're here to help anytime, anywhere.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              <a
                href="tel:1800-BOSCH"
                className="bg-green-700 text-white px-8 py-4 md:px-10 md:py-5 rounded-full text-lg md:text-xl font-semibold hover:bg-green-800 transition-all duration-300 flex items-center space-x-3 transform hover:scale-105"
                style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}
              >
                <Phone className="h-5 w-5 md:h-6 md:w-6" />
                <span>Call 1800-BOSCH</span>
              </a>
              <div className="text-base md:text-lg text-gray-300" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                <span className="font-semibold">Response Time:</span> Within 2 hours
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bosch Footer */}
      <footer className="bg-gray-900 text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-4 md:mb-6">
                <div className="text-2xl md:text-3xl font-bold text-green-500" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
                <Wrench className="h-6 w-6 md:h-8 md:w-8 text-green-500" />
              </div>
              <p className="text-gray-400 mb-4 md:mb-6 text-sm md:text-base" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Invented for life - Official Bosch Service Center</p>
              <div className="space-y-2 md:space-y-3">
                <div className="flex items-center space-x-2 md:space-x-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm md:text-base" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>1800-BOSCH</span>
                </div>
                <div className="flex items-center space-x-2 md:space-x-3">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm md:text-base" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>service@bosch.com</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg md:text-xl font-semibold mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Services</h4>
              <ul className="space-y-2 md:space-y-3 text-gray-400 text-sm md:text-base" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                <li>Washing Machine Repair</li>
                <li>Refrigerator Service</li>
                <li>Dishwasher Repair</li>
                <li>Microwave Service</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg md:text-xl font-semibold mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Technologies</h4>
              <ul className="space-y-2 md:space-y-3 text-gray-400 text-sm md:text-base" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                <li>EcoSilence Drive</li>
                <li>VitaFresh Technology</li>
                <li>PerfectDry System</li>
                <li>ActiveWater Plus</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg md:text-xl font-semibold mb-4 md:mb-6" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Support</h4>
              <ul className="space-y-2 md:space-y-3 text-gray-400 text-sm md:text-base" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>
                <li>Service Booking</li>
                <li>Warranty</li>
                <li>Parts</li>
                <li>Contact Us</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 md:mt-12 pt-6 md:pt-8 text-center text-gray-400 text-sm md:text-base">
            <div className="flex items-center justify-center mb-4">
              <div className="text-xl md:text-2xl font-bold text-green-500 mr-3" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>BOSCH</div>
              <span className="text-gray-500" style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>Invented for life</span>
            </div>
            <p style={{ fontFamily: 'BoschSans, Arial, sans-serif' }}>&copy; 2024 Robert Bosch GmbH. All rights reserved. Invented for life.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BoschLanding;