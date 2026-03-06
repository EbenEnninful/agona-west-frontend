"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

// The leading slash '/' tells Next.js to look automatically inside your 'public' folder
const heroImages = [
  '/g.jpg',
  '/295.jpg',
  '/7.jpg',
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Timer to change the image every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative text-white py-32 lg:py-48 overflow-hidden flex items-center justify-center min-h-[80vh]">
      
      {/* Background Images Loop */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10'
          }`}
        >
          {/* Using the standard HTML img tag prevents the Next.js memory optimizer from crashing */}
          <img 
            src={image} 
            alt={`Agona West Assembly Highlight ${index + 1}`}
            className="w-full h-full object-cover object-center"
          />
        </div>
      ))}

      {/* Dark Overlay to guarantee the white text is always perfectly readable */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      
      {/* Hero Content */}
      <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight uppercase tracking-tight drop-shadow-lg">
          Welcome to the Agona West Municipal Assembly
        </h1>
        <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8 shadow-sm"></div>
        <p className="text-xl md:text-2xl text-slate-100 mb-10 font-medium drop-shadow-md">
          Dedicated to sustainable development, transparent governance, and exceptional service delivery for all citizens.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/services" className="bg-[#009e4d] text-white font-bold px-8 py-3 rounded-full hover:bg-[#007f3e] transition-colors shadow-lg uppercase tracking-wide text-sm border border-transparent">
            Access Services
          </Link>
          <Link href="/projects" className="bg-transparent border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white/10 transition-colors uppercase tracking-wide text-sm">
            View Projects
          </Link>
        </div>
      </div>

      {/* Manual Slide Indicators (Dots) */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-yellow-400 w-8' : 'bg-white/50 hover:bg-white'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}