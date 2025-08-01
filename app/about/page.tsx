'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://readdy.ai/api/search-image?query=Professional%20business%20woman%20CEO%20portrait%2C%20confident%20leadership%2C%20modern%20office%20environment%2C%20professional%20headshot%20with%20warm%20smile%20and%20business%20attire&width=300&height=300&seq=team-1&orientation=squarish'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://readdy.ai/api/search-image?query=Technology%20executive%20male%20portrait%2C%20professional%20CTO%20headshot%2C%20modern%20tech%20leader%20with%20confident%20expression%2C%20business%20casual%20attire%20in%20contemporary%20office%20setting&width=300&height=300&seq=team-2&orientation=squarish'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Design',
      image: 'https://readdy.ai/api/search-image?query=Creative%20female%20designer%20portrait%2C%20artistic%20professional%20headshot%2C%20modern%20design%20studio%20environment%2C%20stylish%20creative%20director%20with%20contemporary%20fashion&width=300&height=300&seq=team-3&orientation=squarish'
    },
    {
      name: 'David Kim',
      role: 'Marketing Director',
      image: 'https://readdy.ai/api/search-image?query=Marketing%20professional%20male%20portrait%2C%20confident%20business%20executive%20headshot%2C%20modern%20corporate%20environment%2C%20professional%20marketing%20director%20with%20friendly%20expression&width=300&height=300&seq=team-4&orientation=squarish'
    }
  ];

  const values = [
    {
      icon: 'ri-heart-line',
      title: 'Customer First',
      description: 'We prioritize our customers satisfaction above all else, ensuring every interaction exceeds expectations.'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Quality Assurance',
      description: 'Every product undergoes rigorous quality testing to ensure we deliver only the best to our customers.'
    },
    {
      icon: 'ri-leaf-line',
      title: 'Sustainability',
      description: 'We are committed to environmentally responsible practices and sustainable business operations.'
    },
    {
      icon: 'ri-global-line',
      title: 'Global Reach',
      description: 'Serving customers worldwide with fast, reliable shipping and local customer support.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 py-24">
        <div className="px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">About Our Story</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Since 2020, we've been on a mission to make quality products accessible to everyone. 
              What started as a small online store has grown into a trusted marketplace serving thousands of customers worldwide.
            </p>
          </div>
        </div>
      </div>

      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                We believe everyone deserves access to high-quality products at fair prices. Our mission is to bridge the gap between exceptional products and everyday consumers, making shopping convenient, reliable, and enjoyable.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Through careful curation, competitive pricing, and outstanding customer service, we strive to be your go-to destination for all your shopping needs.
              </p>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Modern%20e-commerce%20warehouse%20and%20fulfillment%20center%2C%20organized%20product%20storage%20with%20efficient%20logistics%2C%20professional%20retail%20operations%20with%20clean%20organized%20shelves%20and%20packaging%20area&width=600&height=400&seq=mission-img&orientation=landscape"
                alt="Our warehouse and operations"
                className="w-full rounded-lg shadow-lg object-cover"
              />
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${value.icon} text-blue-600 w-8 h-8 flex items-center justify-center`}></i>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="mb-4 overflow-hidden rounded-full w-32 h-32 mx-auto">
                    <img 
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50,000+</div>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">1,200+</div>
              <p className="text-gray-600">Products Available</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
              <p className="text-gray-600">Customer Satisfaction</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
            <p className="text-lg mb-8 text-blue-100">
              Be part of our growing community and experience the difference of shopping with a company that truly cares.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold whitespace-nowrap cursor-pointer">
                Start Shopping
              </button>
              <button className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg hover:bg-white/20 transition-colors font-semibold whitespace-nowrap cursor-pointer">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}