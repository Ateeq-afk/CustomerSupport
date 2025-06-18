import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Wrench, 
  Clock, 
  Shield, 
  Award, 
  CheckCircle,
  Phone
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Washing Machine Repair',
      description: 'Complete washer repair services including drum replacement, motor repair, and control panel fixes',
      features: ['All major brands', 'Same-day service', 'Genuine parts', '90-day warranty'],
      image: 'https://images.pexels.com/photos/3617457/pexels-photo-3617457.jpeg',
      link: '/washer-repair',
      price: 'Starting at $89'
    },
    {
      title: 'Dryer Repair Service',
      description: 'Professional dryer repair including heating element, ventilation, and motor services',
      features: ['Gas & electric', 'Vent cleaning', 'Safety inspection', 'Energy efficiency'],
      image: 'https://images.pexels.com/photos/5591659/pexels-photo-5591659.jpeg',
      link: '/dryer-repair',
      price: 'Starting at $89'
    },
    {
      title: 'Refrigerator Repair',
      description: 'Expert refrigerator and freezer repair for temperature control, compressor, and more',
      features: ['Temperature issues', 'Ice maker repair', 'Compressor service', 'Seal replacement'],
      image: 'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg',
      link: '/refrigerator-repair',
      price: 'Starting at $99'
    },
    {
      title: 'Dishwasher Repair',
      description: 'Complete dishwasher repair and maintenance services for optimal performance',
      features: ['Water drainage', 'Spray arm repair', 'Control panel', 'Door seal service'],
      image: 'https://images.pexels.com/photos/6195123/pexels-photo-6195123.jpeg',
      link: '/dishwasher-repair',
      price: 'Starting at $89'
    },
    {
      title: 'Oven & Range Repair',
      description: 'Professional oven, stove, and range repair services for all fuel types',
      features: ['Gas & electric', 'Temperature calibration', 'Burner repair', 'Safety checks'],
      image: 'https://images.pexels.com/photos/4670663/pexels-photo-4670663.jpeg',
      link: '/oven-repair',
      price: 'Starting at $99'
    },
    {
      title: 'Microwave Repair',
      description: 'Expert microwave repair including magnetron, turntable, and control systems',
      features: ['Heating issues', 'Door repairs', 'Control panel', 'Safety testing'],
      image: 'https://images.pexels.com/photos/6419154/pexels-photo-6419154.jpeg',
      link: '/contact',
      price: 'Starting at $79'
    }
  ];

  const brands = [
    'Whirlpool', 'GE', 'Samsung', 'LG', 'Frigidaire', 'Maytag', 
    'KitchenAid', 'Bosch', 'Electrolux', 'Kenmore', 'Amana', 'Hotpoint'
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional Appliance Repair Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
              Expert repair services for all major appliance brands with certified technicians and genuine parts
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/contact"
                className="bg-yellow-500 text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
              >
                Schedule Service Now
              </Link>
              <div className="flex items-center space-x-3 text-xl">
                <Phone className="h-6 w-6 text-yellow-400" />
                <span className="font-bold">(555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Repair Services
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive repair solutions for all your home appliances
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${service.image})` }}
                ></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                    <span className="text-blue-700 font-semibold text-sm">{service.price}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to={service.link}
                    className="block w-full bg-blue-700 text-white text-center py-3 rounded-lg hover:bg-blue-800 transition-colors duration-200 font-semibold"
                  >
                    Get Service Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-xl text-gray-600">
              Professional service you can trust with comprehensive warranty coverage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Technicians</h3>
              <p className="text-gray-600">Certified professionals with years of experience</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Same Day Service</h3>
              <p className="text-gray-600">Fast response times and flexible scheduling</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Licensed & Insured</h3>
              <p className="text-gray-600">Fully licensed and insured for your protection</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Warranty Backed</h3>
              <p className="text-gray-600">All repairs backed by comprehensive warranty</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Authorized Service Center
            </h2>
            <p className="text-xl text-gray-600">
              We service all major appliance brands with genuine parts
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {brands.map((brand, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-md text-center">
                <p className="font-semibold text-gray-800">{brand}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Schedule Your Repair?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Get professional appliance repair service from certified technicians
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/contact"
              className="bg-yellow-500 text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
            >
              Schedule Service
            </Link>
            <div className="flex items-center space-x-3 text-xl">
              <Phone className="h-6 w-6 text-yellow-400" />
              <span className="font-bold">(555) 123-4567</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;