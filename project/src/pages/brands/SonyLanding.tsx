import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle, Star, Shield, Monitor, Play, Zap, Award, Clock, Users, Wrench, Tv, Volume2, Wifi, Settings } from 'lucide-react';

const SonyLanding = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tvModel: '',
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
    console.log('Sony TV Service Request:', formData);
    alert('Thank you! Your Sony TV service request has been submitted. We will contact you within 30 minutes.');
  };

  const sonyTVSeries = [
    {
      name: 'Sony BRAVIA XR OLED',
      description: 'Premium OLED TVs with Cognitive Processor XR',
      features: ['XR OLED Contrast Pro', 'XR Triluminos Pro', 'Acoustic Surface Audio+', 'Google TV'],
      models: 'A95K, A90K, A80K Series',
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg'
    },
    {
      name: 'Sony BRAVIA XR LED',
      description: 'Full Array LED TVs with XR processing',
      features: ['XR Contrast Booster', 'XR Motion Clarity', 'Dolby Vision', 'HDMI 2.1'],
      models: 'X95K, X90K, X85K Series',
      image: 'https://images.pexels.com/photos/1366957/pexels-photo-1366957.jpeg'
    },
    {
      name: 'Sony BRAVIA Smart TV',
      description: 'Smart TVs with Google TV platform',
      features: ['Google TV', 'Voice Remote', 'Chromecast Built-in', '4K HDR'],
      models: 'X80K, X75K, W830K Series',
      image: 'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg'
    }
  ];

  const commonTVIssues = [
    {
      category: 'Display Issues',
      issues: [
        'Black screen or no picture',
        'Flickering or flashing screen',
        'Color distortion or fading',
        'Horizontal or vertical lines',
        'Dead pixels or bright spots',
        'Screen cracking or damage'
      ]
    },
    {
      category: 'Audio Problems',
      issues: [
        'No sound or audio cutting out',
        'Distorted or crackling audio',
        'Audio sync issues',
        'Low volume problems',
        'Surround sound not working',
        'Bluetooth audio connectivity'
      ]
    },
    {
      category: 'Smart TV Issues',
      issues: [
        'Apps not loading or crashing',
        'WiFi connectivity problems',
        'Google TV not responding',
        'Remote control not working',
        'Software update failures',
        'Streaming service errors'
      ]
    },
    {
      category: 'Hardware Problems',
      issues: [
        'TV not turning on',
        'Power button not responding',
        'HDMI ports not working',
        'USB ports malfunctioning',
        'Overheating issues',
        'Stand or mounting problems'
      ]
    }
  ];

  const sonyTechnologies = [
    {
      name: 'Cognitive Processor XR',
      description: 'AI-powered processor that thinks like a human brain',
      icon: <Zap className="h-6 w-6 md:h-8 md:w-8" />,
      image: 'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg'
    },
    {
      name: 'XR OLED Contrast Pro',
      description: 'Pure blacks and natural colors with OLED technology',
      icon: <Monitor className="h-6 w-6 md:h-8 md:w-8" />,
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg'
    },
    {
      name: 'Acoustic Surface Audio',
      description: 'Sound comes directly from the screen',
      icon: <Volume2 className="h-6 w-6 md:h-8 md:w-8" />,
      image: 'https://images.pexels.com/photos/1366957/pexels-photo-1366957.jpeg'
    },
    {
      name: 'Google TV Platform',
      description: 'Smart TV experience with personalized content',
      icon: <Tv className="h-6 w-6 md:h-8 md:w-8" />,
      image: 'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg'
    }
  ];

  const testimonials = [
    {
      name: 'Arjun Mehta',
      location: 'Mumbai',
      text: 'Exceptional Sony BRAVIA repair service! My OLED TV screen issue was fixed perfectly. The technician was very knowledgeable about Sony technologies.',
      rating: 5,
      model: 'Sony A80K OLED',
      issue: 'Display flickering'
    },
    {
      name: 'Kavya Sharma',
      location: 'Delhi',
      text: 'Outstanding Sony TV repair! My XR LED TV audio problem was resolved quickly. Professional service with genuine Sony parts.',
      rating: 5,
      model: 'Sony X90K LED',
      issue: 'Audio cutting out'
    },
    {
      name: 'Rohit Patel',
      location: 'Bangalore',
      text: 'Best Sony TV service center! Fixed my Smart TV connectivity issues and updated the software. Excellent customer service.',
      rating: 5,
      model: 'Sony X80K Smart TV',
      issue: 'WiFi connectivity'
    },
    {
      name: 'Priya Reddy',
      location: 'Hyderabad',
      text: 'Amazing Sony BRAVIA service! My TV remote and HDMI port issues were fixed same day. Highly recommend their expertise.',
      rating: 5,
      model: 'Sony X85K BRAVIA',
      issue: 'HDMI port failure'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Floating Toll-Free Number */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
        <a 
          href="tel:1800-SONY-TV"
          className="bg-white hover:bg-gray-100 text-black px-3 py-3 md:px-6 md:py-4 rounded-full shadow-2xl flex items-center space-x-2 md:space-x-3 transition-all duration-300 transform hover:scale-105 animate-pulse"
        >
          <Phone className="h-5 w-5 md:h-6 md:w-6" />
          <div className="hidden sm:block">
            <div className="text-xs md:text-sm font-semibold">Call Now</div>
            <div className="text-sm md:text-lg font-bold">1800-SONY-TV</div>
          </div>
        </a>
      </div>

      {/* Sony Header */}
      <header className="bg-black border-b border-gray-800 py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="text-3xl md:text-4xl font-bold tracking-wider" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
              <div className="text-xs md:text-sm text-gray-400" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>make.believe</div>
            </div>
            <div className="hidden md:flex items-center space-x-8 text-sm text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              <span className="hover:text-white cursor-pointer transition-colors duration-200">Products</span>
              <span className="hover:text-white cursor-pointer transition-colors duration-200">Entertainment</span>
              <span className="hover:text-white cursor-pointer transition-colors duration-200">Support</span>
              <span className="hover:text-white cursor-pointer transition-colors duration-200">Sony</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Sony Premium Style with Nature */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-black py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-70"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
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
              <div className="flex items-center space-x-3 mb-6 md:mb-8">
                <div className="text-4xl md:text-5xl font-bold tracking-wider" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
                <Monitor className="h-8 w-8 md:h-12 md:w-12 text-gray-300" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                BRAVIA TV
                <span className="block text-gray-300 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Service Center</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 md:mb-10 text-gray-200 leading-relaxed" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                Official Sony authorized service center delivering entertainment excellence. Experience the power of Sony innovation with professional BRAVIA TV repair services.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6 mb-8">
                <div className="bg-white text-black px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-semibold hover:bg-gray-100 transition-colors duration-200" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                  ✓ Entertainment Excellence
                </div>
                <div className="bg-white text-black px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-semibold hover:bg-gray-100 transition-colors duration-200" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                  ✓ make.believe
                </div>
              </div>
              <div className="flex items-center space-x-3 md:space-x-4 text-xl md:text-3xl font-bold" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                <Phone className="h-8 w-8 md:h-10 md:w-10 text-white" />
                <span>1800-SONY-TV</span>
              </div>
            </div>

            {/* Premium Contact Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 text-black backdrop-blur-sm">
              <div className="text-center mb-6 md:mb-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="text-2xl md:text-3xl font-bold tracking-wider" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-black mb-3" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Book Sony TV Service</h2>
                <p className="text-base md:text-lg text-gray-600" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Experience entertainment excellence with Sony BRAVIA service</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black text-base md:text-lg transition-all duration-200"
                      style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black text-base md:text-lg transition-all duration-200"
                      style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}
                      placeholder="Enter mobile number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black text-base md:text-lg transition-all duration-200"
                    style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}
                    placeholder="Enter email address"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Sony TV Model *</label>
                    <input
                      type="text"
                      name="tvModel"
                      required
                      value={formData.tvModel}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black text-base md:text-lg transition-all duration-200"
                      style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}
                      placeholder="e.g., KD-55A80K"
                    />
                  </div>
                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Preferred Time</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black text-base md:text-lg transition-all duration-200"
                      style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}
                    >
                      <option value="">Select time</option>
                      <option value="morning">Morning (9 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                      <option value="evening">Evening (4 PM - 7 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Issue Description *</label>
                  <textarea
                    name="issue"
                    required
                    rows={4}
                    value={formData.issue}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black text-base md:text-lg transition-all duration-200"
                    style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}
                    placeholder="Describe the problem with your Sony BRAVIA TV"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Service Address *</label>
                  <textarea
                    name="address"
                    required
                    rows={3}
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 md:px-6 md:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black text-base md:text-lg transition-all duration-200"
                    style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}
                    placeholder="Enter complete address for service"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white py-4 md:py-5 px-6 md:px-8 rounded-xl hover:bg-gray-800 transition-all duration-300 font-semibold text-lg md:text-xl transform hover:scale-105"
                  style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}
                >
                  Book Sony TV Service Now
                </button>
              </form>

              <div className="mt-6 md:mt-8 text-center">
                <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-sm md:text-base text-gray-600" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500" />
                    <span>Entertainment</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500" />
                    <span>Innovation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500" />
                    <span>make.believe</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sony BRAVIA TV Series with Nature Images */}
      <section className="py-16 md:py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-2xl md:text-3xl font-bold tracking-wider mr-4" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
              <span className="text-2xl md:text-3xl font-bold" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>BRAVIA</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              Sony BRAVIA TV Series We Service
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              Expert repair services for the complete Sony BRAVIA television range with cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {sonyTVSeries.map((series, index) => (
              <div key={index} className="bg-black border border-gray-700 rounded-2xl overflow-hidden hover:border-gray-500 transition-all duration-300 group">
                <div 
                  className="h-48 md:h-64 bg-cover bg-center relative overflow-hidden"
                  style={{ backgroundImage: `url(${series.image})` }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-60 group-hover:bg-opacity-40 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-end p-6">
                    <h3 className="text-xl md:text-2xl font-bold text-white" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>{series.name}</h3>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-gray-300 mb-6 text-base md:text-lg" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>{series.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-sm md:text-base font-semibold text-white mb-3" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Key Features:</h4>
                    <ul className="space-y-2">
                      {series.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm md:text-base text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                          <CheckCircle className="h-4 w-4 text-white mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="text-sm md:text-base text-gray-400" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                    <span className="font-semibold text-white">Models:</span> {series.models}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sony Technologies with Nature Images */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-xl md:text-2xl font-bold tracking-wider mr-4" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
              <span className="text-xl md:text-2xl text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Innovation</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              Sony Innovation Technologies
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              Advanced technologies that make Sony BRAVIA TVs extraordinary entertainment experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {sonyTechnologies.map((tech, index) => (
              <div key={index} className="text-center group">
                <div 
                  className="relative h-32 md:h-40 bg-cover bg-center rounded-2xl mb-6 overflow-hidden"
                  style={{ backgroundImage: `url(${tech.image})` }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-70 group-hover:bg-opacity-50 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white bg-opacity-20 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      {tech.icon}
                    </div>
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>{tech.name}</h3>
                <p className="text-sm md:text-base text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common TV Issues */}
      <section className="py-16 md:py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-xl md:text-2xl font-bold tracking-wider mr-4" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
              <Wrench className="h-6 w-6 md:h-8 md:w-8 text-gray-300" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              Sony BRAVIA TV Issues We Fix
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              Our expert technicians can diagnose and repair all Sony BRAVIA TV problems with precision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {commonTVIssues.map((category, index) => (
              <div key={index} className="bg-black border border-gray-700 rounded-2xl p-6 md:p-8 hover:border-gray-500 transition-all duration-300">
                <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6 flex items-center" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                  <Tv className="h-5 w-5 md:h-6 md:w-6 text-white mr-3" />
                  {category.category}
                </h3>
                <ul className="space-y-3">
                  {category.issues.map((issue, idx) => (
                    <li key={idx} className="flex items-start text-sm md:text-base text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                      <CheckCircle className="h-4 w-4 text-white mr-3 mt-0.5 flex-shrink-0" />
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
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-xl md:text-2xl font-bold tracking-wider mr-4" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
              <Award className="h-6 w-6 md:h-8 md:w-8 text-gray-300" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Sony Service Excellence</h2>
            <p className="text-lg md:text-xl text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Entertainment innovation meets professional service</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center group">
              <div className="bg-gray-900 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-gray-700 transition-colors duration-300">
                <Shield className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Authorized Service</h3>
              <p className="text-sm md:text-base text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Official Sony service center</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gray-900 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-gray-700 transition-colors duration-300">
                <Monitor className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Entertainment Excellence</h3>
              <p className="text-sm md:text-base text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Premium TV technology</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gray-900 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-gray-700 transition-colors duration-300">
                <Phone className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Expert Support</h3>
              <p className="text-sm md:text-base text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Professional assistance</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gray-900 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-gray-700 transition-colors duration-300">
                <Star className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Innovation</h3>
              <p className="text-sm md:text-base text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>make.believe technology</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 md:py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="text-xl md:text-2xl font-bold tracking-wider mr-4" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
              <Users className="h-6 w-6 md:h-8 md:w-8 text-gray-300" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              What Sony BRAVIA Customers Say
            </h2>
            <p className="text-lg md:text-xl text-gray-300" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              Real reviews from satisfied Sony TV owners across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-black border border-gray-700 p-6 md:p-8 rounded-2xl hover:border-gray-500 transition-all duration-300">
                <div className="flex items-center mb-4 md:mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 md:h-5 md:w-5 text-white fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 md:mb-6 italic text-sm md:text-base" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-white text-sm md:text-base" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>- {testimonial.name}</p>
                  <p className="text-xs md:text-sm text-gray-400" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>{testimonial.location}</p>
                  <p className="text-xs md:text-sm text-gray-300 mt-1" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>{testimonial.model}</p>
                  <p className="text-xs text-gray-500" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Issue: {testimonial.issue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Service Banner */}
      <section className="py-12 md:py-16 bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="text-2xl md:text-3xl font-bold tracking-wider mr-4" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
              <Clock className="h-6 w-6 md:h-8 md:w-8 text-black" />
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              Sony BRAVIA Emergency Service Available 24/7
            </h2>
            <p className="text-base md:text-lg mb-6 md:mb-8 text-gray-700" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
              Urgent Sony TV repair? We're here to help anytime, anywhere.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              <a
                href="tel:1800-SONY-TV"
                className="bg-black text-white px-8 py-4 md:px-10 md:py-5 rounded-full text-lg md:text-xl font-semibold hover:bg-gray-800 transition-all duration-300 flex items-center space-x-3 transform hover:scale-105"
                style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}
              >
                <Phone className="h-5 w-5 md:h-6 md:w-6" />
                <span>Call 1800-SONY-TV</span>
              </a>
              <div className="text-base md:text-lg text-gray-700" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                <span className="font-semibold">Response Time:</span> Within 2 hours
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sony Footer */}
      <footer className="bg-black border-t border-gray-800 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-4 md:mb-6">
                <div className="text-2xl md:text-3xl font-bold tracking-wider" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
                <Monitor className="h-6 w-6 md:h-8 md:w-8 text-gray-400" />
              </div>
              <p className="text-gray-400 mb-4 md:mb-6 text-sm md:text-base" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>make.believe - Official Sony Service Center</p>
              <div className="space-y-2 md:space-y-3">
                <div className="flex items-center space-x-2 md:space-x-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm md:text-base" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>1800-SONY-TV</span>
                </div>
                <div className="flex items-center space-x-2 md:space-x-3">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm md:text-base" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>service@sony.com</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg md:text-xl font-semibold mb-4 md:mb-6" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>TV Services</h4>
              <ul className="space-y-2 md:space-y-3 text-gray-400 text-sm md:text-base" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                <li>BRAVIA OLED Repair</li>
                <li>BRAVIA LED Service</li>
                <li>Smart TV Support</li>
                <li>Display Issues</li>
                <li>Audio Problems</li>
                <li>Remote Control</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg md:text-xl font-semibold mb-4 md:mb-6" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Technologies</h4>
              <ul className="space-y-2 md:space-y-3 text-gray-400 text-sm md:text-base" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                <li>Cognitive Processor XR</li>
                <li>XR OLED Contrast Pro</li>
                <li>Acoustic Surface Audio</li>
                <li>Google TV</li>
                <li>BRAVIA CORE</li>
                <li>PlayStation Ready</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg md:text-xl font-semibold mb-4 md:mb-6" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>Support</h4>
              <ul className="space-y-2 md:space-y-3 text-gray-400 text-sm md:text-base" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>
                <li>Service Booking</li>
                <li>Warranty</li>
                <li>Parts</li>
                <li>Software Updates</li>
                <li>User Manuals</li>
                <li>Contact Us</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 md:mt-12 pt-6 md:pt-8 text-center text-gray-400 text-sm md:text-base">
            <div className="flex items-center justify-center mb-4">
              <div className="text-xl md:text-2xl font-bold tracking-wider mr-3" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>SONY</div>
              <span className="text-gray-500" style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>make.believe</span>
            </div>
            <p style={{ fontFamily: 'SST, Helvetica, Arial, sans-serif' }}>&copy; 2024 Sony Corporation. All rights reserved. make.believe</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SonyLanding;