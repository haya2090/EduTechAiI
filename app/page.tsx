import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">⚙️</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">EduTech AI</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Home</a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">About</a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Services</a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Contact</a>
            </nav>
            
            <button className="bg-green-700 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-800 transition-colors">
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              The Future of Engineering Education with AI Technology
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Expert AI-powered learning to elevate your engineering skills. Let's take your career to the next level.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button className="bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-800 transition-colors">
                Get Started
              </button>
              <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-900 hover:text-white transition-colors">
                Try Demo
              </button>
            </div>
            
            <div className="flex items-center justify-center space-x-2 mb-12">
              <div className="flex text-yellow-400">
                <span>⭐</span>
                <span>⭐</span>
                <span>⭐</span>
                <span>⭐</span>
                <span>⭐</span>
              </div>
              <span className="text-gray-600 font-medium">5.0 from 500+ reviews</span>
            </div>
            
            {/* Decorative Icons */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-sm">↑</span>
              </div>
              <div className="absolute -top-8 right-8 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-xs">⚙️</span>
              </div>
              <div className="absolute top-4 -right-4 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-xs">📄</span>
              </div>
              <div className="absolute -bottom-4 left-12 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-xs">📊</span>
              </div>
              <div className="absolute -bottom-2 right-12 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-xs">〰️</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Information Cards Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Image Card */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl p-6 h-full">
                <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-yellow-400 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-6xl">🔧</span>
                    <p className="text-white font-semibold mt-2">Engineering Excellence</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clients & Partners Card */}
            <div className="md:col-span-1">
              <div className="bg-green-700 text-white rounded-xl p-6 h-full flex flex-col justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">100+</div>
                  <div className="text-sm">Our Esteemed Clients and Partners</div>
                </div>
              </div>
            </div>

            {/* Total Projects Card */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl p-6 h-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Total Courses</h3>
                  <div className="w-4 h-4 bg-green-600 rounded"></div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">1951+</div>
                <div className="text-sm text-green-600 font-medium">Increase of 126 this month</div>
                <div className="text-2xl font-bold text-gray-900 mt-2">8%</div>
              </div>
            </div>

            {/* Years of Service Card */}
            <div className="md:col-span-1">
              <div className="bg-green-100 rounded-xl p-6 h-full flex flex-col justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-700 mb-2">6+</div>
                  <div className="text-sm text-green-700 font-medium">Years of Dedicated Service</div>
                </div>
              </div>
            </div>

            {/* Efficiency Card */}
            <div className="md:col-span-1">
              <div className="bg-green-700 text-white rounded-xl p-6 h-full flex flex-col justify-center">
                <div className="text-center">
                  <div className="text-3xl mb-3">⚙️</div>
                  <div className="text-sm">Achieve Optimal Learning Efficiency and Boost Your Skills</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose EduTech AI?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the future of engineering education with our innovative AI-powered platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-white">🎯</span>
              </div>
              <h3 className="text-xl font-bold mb-4">AI-Powered Learning</h3>
              <p className="text-gray-600">
                Personalized learning paths adapted to your pace and style with advanced AI algorithms
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-white">👨‍🏫</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Expert Mentorship</h3>
              <p className="text-gray-600">
                Learn from industry professionals with years of experience in engineering
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-white">🚀</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Career Ready</h3>
              <p className="text-gray-600">
                Get job-ready with our comprehensive curriculum and career support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular AI Engineering Courses</h2>
            <p className="text-xl text-gray-600">Start your engineering journey with AI today</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-full h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">🤖</span>
              </div>
              <h3 className="text-xl font-bold mb-2">AI in Mechanical Engineering</h3>
              <p className="text-gray-600 mb-4">Master AI applications in mechanical design and automation</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-green-600">$199</span>
                <button className="bg-green-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-800 transition-colors">
                  Enroll Now
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-full h-32 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">💻</span>
              </div>
              <h3 className="text-xl font-bold mb-2">AI Software Engineering</h3>
              <p className="text-gray-600 mb-4">Learn modern AI-driven software development practices</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-green-600">$249</span>
                <button className="bg-green-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-800 transition-colors">
                  Enroll Now
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-full h-32 bg-gradient-to-r from-yellow-500 to-red-600 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold mb-2">AI Electrical Systems</h3>
              <p className="text-gray-600 mb-4">Design intelligent electrical circuits with AI integration</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-green-600">$179</span>
                <button className="bg-green-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-800 transition-colors">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-700 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-xl p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Transform Your Engineering Career?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of engineers who have already taken the next step with AI-powered learning
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-800 transition-colors">
                Get Started Today
              </button>
              <button className="border-2 border-green-700 text-green-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 hover:text-white transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">⚙️</span>
                </div>
                <h3 className="text-xl font-bold">EduTech AI</h3>
              </div>
              <p className="text-gray-400">
                Empowering engineers with cutting-edge AI education and practical skills.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Courses</h4>
              <ul className="space-y-2 text-gray-400">
                <li>AI Mechanical Engineering</li>
                <li>AI Software Engineering</li>
                <li>AI Electrical Engineering</li>
                <li>AI Civil Engineering</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li>AI Blog</li>
                <li>Interactive Tutorials</li>
                <li>AI Community</li>
                <li>24/7 Support</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>hello@edutech-ai.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 AI Engineering St</li>
                <li>Tech City, TC 12345</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">© 2024 EduTech AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
