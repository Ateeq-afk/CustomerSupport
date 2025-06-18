import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Clock, 
  Award, 
  Phone, 
  CheckCircle, 
  Star,
  Users,
  Wrench,
  Calendar
} from 'lucide-react';

const Home = () => {
  const brands = [
    {
      name: 'Samsung',
      services: ['Washing Machine', 'Refrigerator', 'AC', 'Microwave', 'TV'],
      link: '/samsung-service',
      logo: 'https://images.pexels.com/photos/4792485/pexels-photo-4792485.jpeg'
    },
    {
      name: 'LG',
      services: ['Washing Machine', 'Refrigerator', 'AC', 'Microwave', 'TV'],
      link: '/lg-service',
      logo: 'https://images.pexels.com/photos/3617457/pexels-photo-3617457.jpeg'
    },
    {
      name: 'Bosch',
      services: ['Washing Machine', 'Refrigerator', 'Dishwasher', 'Microwave'],
      link: '/bosch-service',
      logo: 'https://images.pexels.com/photos/5591659/pexels-photo-5591659.jpeg'
    },
    {
      name: 'Whirlpool',
      services: ['Washing Machine', 'Refrigerator', 'Dishwasher', 'Microwave', 'AC', 'Water Purifier'],
      link: '/whirlpool-service',
      logo: 'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg'
    },
    {
      name: 'Panasonic',
      services: ['Washing Machine', 'Refrigerator', 'AC', 'Microwave', 'TV', 'Water Purifier'],
      link: '/panasonic-service',
      logo: 'https://images.pexels.com/photos/6195123/pexels-photo-6195123.jpeg'
    },
    {
      name: 'Godrej',
      services: ['Washing Machine', 'Refrigerator', 'AC', 'Microwave'],
      link: '/godrej-service',
      logo: 'https://images.pexels.com/photos/4670663/pexels-photo-4670663.jpeg'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'Exceptional Samsung refrigerator repair! They fixed my cooling issue the same day I called.',
      rating: 5,
      brand: 'Samsung Refrigerator'
    },
    {
      name: 'Mike Davis',
      text: 'Outstanding work on our LG washing machine. Professional service and fair pricing.',
      rating: 5,
      brand: 'LG Washing Machine'
    },
    {
      name: 'Lisa Chen',
      text: 'Best appliance service in town. Fixed our Bosch dishwasher perfectly.',
      rating: 5,
      brand: 'Bosch Dishwasher'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-12 md:py-20">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/4792485/pexels-photo-4792485.jpeg)'
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              Premium Appliance
              <span className="block text-yellow-400">Service Center</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-gray-200">
              Authorized repair service for all major appliance brands
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/contact"
                className="bg-yellow-500 text-black px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-semibold hover:bg-yellow-400 transition-colors duration-200 transform hover:scale-105"
              >
                Schedule Service Now
              </Link>
              <div className="flex items-center space-x-2 md:space-x-3 text-lg md:text-xl">
                <Phone className="h-5 w-5 md:h-6 md:w-6 text-yellow-400" />
                <span className="font-bold">(555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-3">
              <Shield className="h-6 w-6 md:h-8 md:w-8 text-yellow-400" />
              <div>
                <p className="font-semibold text-sm md:text-base">Authorized Service Center</p>
                <p className="text-xs md:text-sm text-gray-300">For all major brands</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-3">
              <Clock className="h-6 w-6 md:h-8 md:w-8 text-yellow-400" />
              <div>
                <p className="font-semibold text-sm md:text-base">Same Day Service</p>
                <p className="text-xs md:text-sm text-gray-300">Emergency repairs available</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-3">
              <Award className="h-6 w-6 md:h-8 md:w-8 text-yellow-400" />
              <div>
                <p className="font-semibold text-sm md:text-base">Genuine Parts Only</p>
                <p className="text-xs md:text-sm text-gray-300">Warranty backed repairs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Authorized Service Center
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto">
              Professional repair services for all major appliance brands with certified technicians and genuine parts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {brands.map((brand, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-40 md:h-48 bg-cover bg-center" style={{ backgroundImage: `url(${brand.logo})` }}>
                  <div className="h-full bg-black bg-opacity-50 flex items-center justify-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{brand.name}</h3>
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <h4 className="text-base md:text-lg font-semibold text-gray-900 mb-3">Services Available:</h4>
                  <ul className="space-y-1 mb-4">
                    {brand.services.map((service, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-500 mr-2 flex-shrink-0" />
                        {service}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={brand.link}
                    className="block w-full bg-blue-700 text-white text-center py-2 md:py-3 rounded-lg hover:bg-blue-800 transition-colors duration-200 font-semibold text-sm md:text-base"
                  >
                    Get {brand.name} Service
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6 md:mt-8">
            <p className="text-gray-600 mb-4 text-sm md:text-base">Need service for Sony, Haier, Onida, or IFB?</p>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              <Link to="/sony-service" className="bg-blue-700 text-white px-4 py-2 md:px-6 md:py-2 rounded-full hover:bg-blue-800 transition-colors duration-200 text-sm md:text-base">
                Sony Service
              </Link>
              <Link to="/haier-service" className="bg-blue-700 text-white px-4 py-2 md:px-6 md:py-2 rounded-full hover:bg-blue-800 transition-colors duration-200 text-sm md:text-base">
                Haier Service
              </Link>
              <Link to="/onida-service" className="bg-blue-700 text-white px-4 py-2 md:px-6 md:py-2 rounded-full hover:bg-blue-800 transition-colors duration-200 text-sm md:text-base">
                Onida Service
              </Link>
              <Link to="/ifb-service" className="bg-blue-700 text-white px-4 py-2 md:px-6 md:py-2 rounded-full hover:bg-blue-800 transition-colors duration-200 text-sm md:text-base">
                IFB Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Why Choose Premium Appliance Service?
            </h2>
            <p className="text-base md:text-xl text-gray-600">
              Over 20 years of trusted service with thousands of satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center p-4 md:p-6">
              <div className="bg-blue-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <CheckCircle className="h-6 w-6 md:h-8 md:w-8 text-blue-700" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">Authorized Service Center</h3>
              <p className="text-sm md:text-base text-gray-600">Official authorization from all major appliance manufacturers</p>
            </div>
            
            <div className="text-center p-4 md:p-6">
              <div className="bg-blue-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Clock className="h-6 w-6 md:h-8 md:w-8 text-blue-700" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">Same Day Service</h3>
              <p className="text-sm md:text-base text-gray-600">Emergency repairs available with flexible scheduling options</p>
            </div>
            
            <div className="text-center p-4 md:p-6">
              <div className="bg-blue-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Award className="h-6 w-6 md:h-8 md:w-8 text-blue-700" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">Genuine Parts Only</h3>
              <p className="text-sm md:text-base text-gray-600">Original manufacturer parts with comprehensive warranty coverage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            <div>
              <div className="flex items-center justify-center mb-2">
                <Users className="h-6 w-6 md:h-8 md:w-8 text-yellow-400 mr-2" />
                <span className="text-2xl md:text-4xl font-bold">50,000+</span>
              </div>
              <p className="text-sm md:text-xl">Happy Customers</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Wrench className="h-6 w-6 md:h-8 md:w-8 text-yellow-400 mr-2" />
                <span className="text-2xl md:text-4xl font-bold">20+</span>
              </div>
              <p className="text-sm md:text-xl">Years Experience</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Calendar className="h-6 w-6 md:h-8 md:w-8 text-yellow-400 mr-2" />
                <span className="text-2xl md:text-4xl font-bold">24/7</span>
              </div>
              <p className="text-sm md:text-xl">Emergency Service</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Award className="h-6 w-6 md:h-8 md:w-8 text-yellow-400 mr-2" />
                <span className="text-2xl md:text-4xl font-bold">10</span>
              </div>
              <p className="text-sm md:text-xl">Major Brands</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              What Our Customers Say
            </h2>
            <p className="text-base md:text-xl text-gray-600">
              Read reviews from our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-4 md:p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-3 md:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 md:h-5 md:w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-3 md:mb-4 italic text-sm md:text-base">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base">- {testimonial.name}</p>
                  <p className="text-xs md:text-sm text-blue-700">{testimonial.brand}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">
            Need Appliance Repair Service?
          </h2>
          <p className="text-base md:text-xl mb-6 md:mb-8 text-gray-200">
            Get professional repair service from certified technicians today
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/contact"
              className="bg-yellow-500 text-black px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
            >
              Schedule Service
            </Link>
            <div className="flex items-center space-x-2 md:space-x-3 text-lg md:text-xl">
              <Phone className="h-5 w-5 md:h-6 md:w-6 text-yellow-400" />
              <span className="font-bold">(555) 123-4567</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;