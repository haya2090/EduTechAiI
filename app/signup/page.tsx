'use client';
import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Signup() {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          <div className="flex justify-center mb-8 gap-4">
            <button
              className={`px-6 py-2 rounded-lg font-semibold text-lg transition-colors shadow ${mode === 'signup' ? 'bg-green-700 text-white' : 'bg-gray-200 text-gray-700 hover:bg-green-700 hover:text-white'}`}
              onClick={() => setMode('signup')}
            >
              Sign Up
            </button>
            <button
              className={`px-6 py-2 rounded-lg font-semibold text-lg transition-colors shadow ${mode === 'login' ? 'bg-green-700 text-white' : 'bg-gray-200 text-gray-700 hover:bg-green-700 hover:text-white'}`}
              onClick={() => setMode('login')}
            >
              Log In
            </button>
          </div>

          {mode === 'signup' ? (
            <form className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Email</label>
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Password</label>
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold text-lg hover:bg-green-800 transition-colors shadow"
              >
                Create Account
              </button>
            </form>
          ) : (
            <form className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Email</label>
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Password</label>
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold text-lg hover:bg-green-800 transition-colors shadow"
              >
                Log In
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
