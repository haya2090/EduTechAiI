import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">⚙️</span>
            </div>
            <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-green-700 transition-colors">
              EduTech <span className="text-green-700">AI</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Home</Link>
            <Link href="/about" className="text-gray-700 hover:text-green-700 font-medium transition-colors">About</Link>
            <Link href="/videos" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Videos</Link>
            <Link href="#contact" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Shainaz</Link>
          </div>

          {/* Call to Action Button */}
          <div className="hidden md:block">
            <Link href="/signup" className="bg-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-800 transition-colors shadow">
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button (optional, for future expansion) */}
          {/* <div className="md:hidden">
            <button className="text-gray-700 hover:text-green-700 focus:outline-none">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div> */}
        </div>
      </div>
    </nav>
  );
} 