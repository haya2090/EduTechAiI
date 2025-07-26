import Navbar from "../components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-10">
          <h1 className="text-4xl font-bold text-green-700 mb-6 text-center">About EduTech AI</h1>
          <p className="text-lg text-gray-700 mb-8 text-center max-w-2xl mx-auto">
            EduTech AI is dedicated to revolutionizing engineering education through the power of artificial intelligence. Our mission is to empower learners and professionals with cutting-edge, personalized, and practical learning experiences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-green-50 rounded-lg p-6 shadow text-center">
              <h2 className="text-2xl font-bold text-green-700 mb-2">Our Mission</h2>
              <p className="text-gray-700">
                To make world-class engineering education accessible, engaging, and effective for everyone, everywhere.
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-6 shadow text-center">
              <h2 className="text-2xl font-bold text-green-700 mb-2">Our Vision</h2>
              <p className="text-gray-700">
                To be the global leader in AI-driven engineering education, shaping the innovators and problem-solvers of tomorrow.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">Meet Our Team</h2>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="bg-white border-2 border-green-100 rounded-lg p-6 w-64 text-center shadow">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-200 flex items-center justify-center text-3xl">👩‍💻</div>
                <h3 className="font-bold text-lg mb-1">Dr. Ada Lovelace</h3>
                <p className="text-green-700 font-medium mb-1">Founder & AI Architect</p>
                <p className="text-gray-600 text-sm">Pioneer in AI-driven education and engineering innovation.</p>
              </div>
              <div className="bg-white border-2 border-green-100 rounded-lg p-6 w-64 text-center shadow">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-200 flex items-center justify-center text-3xl">👨‍🔬</div>
                <h3 className="font-bold text-lg mb-1">Elon Turing</h3>
                <p className="text-green-700 font-medium mb-1">Lead Engineer</p>
                <p className="text-gray-600 text-sm">Expert in robotics, automation, and AI systems.</p>
              </div>
              <div className="bg-white border-2 border-green-100 rounded-lg p-6 w-64 text-center shadow">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-200 flex items-center justify-center text-3xl">🧑‍🏫</div>
                <h3 className="font-bold text-lg mb-1">Grace Hopper</h3>
                <p className="text-green-700 font-medium mb-1">Education Lead</p>
                <p className="text-gray-600 text-sm">Passionate about teaching and curriculum design.</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-6 shadow text-center mb-8">
            <h2 className="text-2xl font-bold text-green-700 mb-2">How to Navigate EduTech AI</h2>
            <ul className="text-gray-700 text-left max-w-xl mx-auto list-disc pl-6 space-y-2">
              <li>
                <span className="font-semibold text-green-700">Home:</span> Discover our platform, featured courses, and latest updates.
              </li>
              <li>
                <span className="font-semibold text-green-700">About:</span> Learn about our mission, vision, and the team behind EduTech AI.
              </li>
              <li>
                <span className="font-semibold text-green-700">Services:</span> Explore our AI-powered engineering courses and mentorship programs.
              </li>
              <li>
                <span className="font-semibold text-green-700">Contact:</span> Reach out for support, partnership, or general inquiries.
              </li>
              <li>
                Use the navigation bar at the top of the page to move between sections easily.
              </li>
            </ul>
          </div>

          <div className="text-center">
            <a href="/" className="inline-block bg-green-700 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-green-800 transition-colors">Back to Home</a>
          </div>
        </div>
      </div>
    </>
  );
}
