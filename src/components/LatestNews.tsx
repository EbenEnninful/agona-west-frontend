// src/app/page.tsx
import React from 'react';
import LatestNews from '@/components/LatestNews'; // Importing our new component

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION (The big banner at the top) */}
      <section className="relative bg-green-900 text-white py-32 overflow-hidden">
        {/* You can add a background image of Agona Swedru here later */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-lg">
            Welcome to the <br className="hidden md:block" />
            <span className="text-yellow-400">Agona West Municipal Assembly</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 mb-10 drop-shadow-md">
            Dedicated to sustainable development, excellent service delivery, and improving the livelihoods of our citizens.
          </p>
          <div className="flex justify-center gap-4">
            <a href="/services" className="bg-yellow-500 hover:bg-yellow-400 text-green-900 font-bold py-3 px-8 rounded-md transition-colors shadow-lg">
              Access Services
            </a>
            <a href="/contact" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/50 text-white font-bold py-3 px-8 rounded-md transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* 2. QUICK STATS OR INFO SECTION (Optional) */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <h3 className="text-4xl font-extrabold text-green-800 mb-2">10+</h3>
              <p className="text-gray-600 font-medium uppercase tracking-wider text-sm">Active Departments</p>
            </div>
            <div className="p-6">
              <h3 className="text-4xl font-extrabold text-green-800 mb-2">24/7</h3>
              <p className="text-gray-600 font-medium uppercase tracking-wider text-sm">Service Delivery</p>
            </div>
            <div className="p-6">
              <h3 className="text-4xl font-extrabold text-green-800 mb-2">100%</h3>
              <p className="text-gray-600 font-medium uppercase tracking-wider text-sm">Commitment to Growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LATEST NEWS SECTION (This is where your component goes!) */}
      <LatestNews />

      {/* 4. MCE WELCOME MESSAGE (You can build this next) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <div className="h-96 bg-gray-200 rounded-lg shadow-inner overflow-hidden flex items-center justify-center">
              <span className="text-gray-500 font-medium">MCE Portrait Image</span>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-extrabold text-green-900 mb-6">Message from the MCE</h2>
            <div className="h-1 w-20 bg-yellow-500 rounded mb-6"></div>
            <p className="text-gray-600 leading-relaxed mb-6">
              "It is my distinct honor to welcome you to the official digital portal of the Agona West Municipal Assembly. Our administration is entirely focused on driving massive infrastructure development, improving sanitation, and ensuring that our local economy thrives..."
            </p>
            <a href="/leadership/mce" className="text-green-700 font-bold hover:text-yellow-600 transition-colors inline-flex items-center">
              Read Full Profile
              <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}