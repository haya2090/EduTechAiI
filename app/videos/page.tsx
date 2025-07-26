import Navbar from "../components/Navbar";

export default function Videos() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">EduTech AI Video Library</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensisve collection of AI-powered engineering tutorials, lectures, and hands-on demonstrations.
            </p>
          </div>

          {/* Search and Filter Section */}
          <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search videos..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button className="absolute right-3 top-3 text-gray-400 hover:text-green-600">
                    🔍
                  </button>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors">
                  All Videos
                </button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-green-700 hover:text-white transition-colors">
                  AI Engineering
                </button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-green-700 hover:text-white transition-colors">
                  Mechanical
                </button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-green-700 hover:text-white transition-colors">
                  Software
                </button>
              </div>
            </div>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Video Card 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-6xl">🤖</span>
                </div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                  15:32
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Introduction to AI in Mechanical Engineering</h3>
                <p className="text-gray-600 mb-4">Learn how artificial intelligence is revolutionizing mechanical design and automation processes.</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-600 font-semibold">Beginner</span>
                  <span className="text-gray-500 text-sm">2.5k views</span>
                </div>
              </div>
            </div>

            {/* Video Card 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center">
                  <span className="text-6xl">💻</span>
                </div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                  22:15
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">AI-Powered Software Development</h3>
                <p className="text-gray-600 mb-4">Master modern software engineering practices enhanced with artificial intelligence.</p>
                <div className="flex items-center justify-between">
                  <span className="text-yellow-600 font-semibold">Intermediate</span>
                  <span className="text-gray-500 text-sm">1.8k views</span>
                </div>
              </div>
            </div>

            {/* Video Card 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-yellow-500 to-red-600 flex items-center justify-center">
                  <span className="text-6xl">⚡</span>
                </div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                  18:47
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Electrical Systems with AI Integration</h3>
                <p className="text-gray-600 mb-4">Design intelligent electrical circuits and systems using AI-powered tools.</p>
                <div className="flex items-center justify-between">
                  <span className="text-red-600 font-semibold">Advanced</span>
                  <span className="text-gray-500 text-sm">3.2k views</span>
                </div>
              </div>
            </div>

            {/* Video Card 4 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                  <span className="text-6xl">🏗️</span>
                </div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                  25:10
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">AI in Civil Engineering Projects</h3>
                <p className="text-gray-600 mb-4">Explore how AI is transforming infrastructure design and construction.</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-600 font-semibold">Beginner</span>
                  <span className="text-gray-500 text-sm">1.5k views</span>
                </div>
              </div>
            </div>

            {/* Video Card 5 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <span className="text-6xl">🔧</span>
                </div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                  32:45
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Robotics and Automation Fundamentals</h3>
                <p className="text-gray-600 mb-4">Learn the basics of robotics and automation in modern engineering.</p>
                <div className="flex items-center justify-between">
                  <span className="text-yellow-600 font-semibold">Intermediate</span>
                  <span className="text-gray-500 text-sm">2.1k views</span>
                </div>
              </div>
            </div>

            {/* Video Card 6 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-teal-500 to-green-600 flex items-center justify-center">
                  <span className="text-6xl">📊</span>
                </div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                  28:33
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Data Science for Engineers</h3>
                <p className="text-gray-600 mb-4">Master data analysis and machine learning techniques for engineering applications.</p>
                <div className="flex items-center justify-between">
                  <span className="text-red-600 font-semibold">Advanced</span>
                  <span className="text-gray-500 text-sm">4.7k views</span>
                </div>
              </div>
            </div>
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="bg-green-700 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-green-800 transition-colors">
              Load More Videos
            </button>
          </div>

          {/* Featured Playlists */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Featured Playlists</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">AI Engineering Fundamentals</h3>
                <p className="text-gray-600 mb-4">Complete beginner's guide to AI in engineering</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-600 font-semibold">12 videos</span>
                  <span className="text-gray-500 text-sm">4.5 hours</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced AI Applications</h3>
                <p className="text-gray-600 mb-4">Deep dive into cutting-edge AI engineering</p>
                <div className="flex items-center justify-between">
                  <span className="text-blue-600 font-semibold">8 videos</span>
                  <span className="text-gray-500 text-sm">6.2 hours</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">💡</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Project-Based Learning</h3>
                <p className="text-gray-600 mb-4">Hands-on projects with real-world applications</p>
                <div className="flex items-center justify-between">
                  <span className="text-purple-600 font-semibold">15 videos</span>
                  <span className="text-gray-500 text-sm">8.1 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
