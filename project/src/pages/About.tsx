import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Award, 
  Users, 
  Clock, 
  CheckCircle,
  Phone,
  Star,
  Wrench
} from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'John Anderson',
      role: 'Lead Technician',
      experience: '15+ years',
      specialties: ['Refrigeration', 'HVAC Systems'],
      image: 'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg'
    },
    {
      name: 'Sarah Mitchell',
      role: 'Senior Repair Specialist',
      experience: '12+ years',
      specialties: ['Washers & Dryers', 'Kitchen Appliances'],
      image: 'https://images.pexels.com/photos/3823235/pexels-photo-3823235.jpeg'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Electronics Specialist',
      experience: '10+ years',
      specialties: ['Control Systems', 'Smart Appliances'],
      image: 'https://images.pexels.com/photos/1181471/pexels-photo-1181471.jpeg'
    }
  ];

  const achievements = [
    {
      icon: <Users className="h-8 w-8 text-yellow-400" />,
      stat: '50,000+',
      label: 'Satisfied Customers'
    },
    {
      icon: <Wrench className="h-8 w-8 text-yellow-400" />,
      stat: '20+',
      label: 'Years in Business'
    },
    {
      icon: <Award className="h-8 w-8 text-yellow-400" />,
      stat: '99.5%',
      label: 'Success Rate'
    },
    {
      icon: <Clock className="h-8 w-8 text-yellow-400" />,
      stat: '24/7',
      label: 'Emergency Service'
    }
  ];

  const values = [
    {
      title: 'Quality Service',
      description: 'We use only genuine parts and follow manufacturer specifications for every repair.',
      icon: <Award className="h-8 w-8 text-blue-700" />
    },
    {
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We ensure every job is completed to your standards.',
      icon: <Users className="h-8 w-8 text-blue-700" />
    },
    {
      title: 'Honest Pricing',
      description: 'Transparent, upfront pricing with no hidden fees or surprise charges.',
      icon: <Shield className="h-8 w-8 text-blue-700" />
    },
    {
      title: 'Expert Knowledge',
      description: 'Continuous training keeps our technicians current with the latest appliance technologies.',
      icon: <Wrench className="h-8 w-8 text-blue-700" />
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Premium Appliance Service
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
              Over 20 years of trusted appliance repair service with a commitment to excellence and customer satisfaction
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2004, Premium Appliance Service began as a small family business with a simple mission: 
                provide honest, reliable appliance repair service to our community. Over the years, we've grown to 
                become the most trusted appliance service center in the region.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                What started with one technician and a single van has evolved into a full-service repair center with 
                a team of certified professionals, serving thousands of customers annually while maintaining our 
                commitment to quality and customer satisfaction.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Family-owned and operated since 2004</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Licensed, bonded, and fully insured</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Authorized service center for major brands</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">A+ rating with Better Business Bureau</span>
                </div>
              </div>
            </div>
            <div className="lg:order-first">
              <img 
                src="https://images.pexels.com/photos/4792485/pexels-photo-4792485.jpeg" 
                alt="Appliance Repair Service"
                className="rounded-xl shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Track Record
            </h2>
            <p className="text-xl text-gray-200">
              Two decades of excellence in appliance repair service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="mb-4">
                  {achievement.icon}
                </div>
                <div className="text-4xl font-bold mb-2">{achievement.stat}</div>
                <div className="text-lg text-gray-200">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide every aspect of our service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-xl text-gray-600">
              Certified professionals dedicated to solving your appliance problems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-700 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 mb-3">{member.experience} experience</p>
                <div className="space-y-1">
                  {member.specialties.map((specialty, idx) => (
                    <span key={idx} className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mr-2 mb-2">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Certifications & Affiliations
            </h2>
            <p className="text-xl text-gray-600">
              Recognized expertise and professional memberships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Shield className="h-12 w-12 text-blue-700 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">EPA Certified</h3>
              <p className="text-gray-600">Environmental Protection Agency certification for refrigerant handling</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Award className="h-12 w-12 text-blue-700 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Factory Authorized</h3>
              <p className="text-gray-600">Authorized service center for all major appliance manufacturers</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Star className="h-12 w-12 text-blue-700 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">BBB A+ Rating</h3>
              <p className="text-gray-600">Better Business Bureau accredited with highest rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experience the Premium Difference
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Join thousands of satisfied customers who trust us with their appliance repairs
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

export default About;