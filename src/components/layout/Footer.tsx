'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Hardcoded External Government Links
  const otherLinks = [
    { name: "Ministry of Local Government", url: "https://www.mlgrd.gov.gh/" },
    { name: "Local Government Service", url: "https://lgs.gov.gh/" },
    { name: "Head of Civil Service", url: "https://ohcs.gov.gh/" },
    { name: "Registrar-General's Department", url: "https://rgd.gov.gh/" },
    { name: "Ghana.gov", url: "https://www.ghana.gov.gh/" },
    { name: "Ghana Revenue Authority", url: "https://gra.gov.gh/" },
  ];

  return (
    <footer className="bg-green-900 text-white">
      {/* =========================================
          OTHER LINKS SECTION
      ========================================= */}
      <div className="bg-[#006837] py-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-6 opacity-80">
            Other Links
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-12">
            {otherLinks.map((link, index) => (
              <a 
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-500 hover:text-white transition-colors text-[15px] font-medium inline-block"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================
          MAIN FOOTER CONTENT
      ========================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-white/10 pb-12">
          
          {/* 1. Branding & Socials */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col">
              <span className="text-xl font-extrabold text-white leading-tight uppercase tracking-wide">
                Agona West
              </span>
              <span className="text-sm font-semibold text-yellow-500 leading-tight uppercase tracking-wider">
                Municipal Assembly
              </span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Working together for a cleaner, safer, and more prosperous Agona West.
            </p>
            
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-md hover:bg-yellow-500 hover:text-green-900 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-1 3h-2v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-md hover:bg-yellow-500 hover:text-green-900 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* 2. Useful Links */}
          <div>
            <h3 className="text-yellow-500 font-bold uppercase text-xs tracking-widest mb-6 border-b border-white/10 pb-2 inline-block">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/about" className="hover:text-yellow-500 transition-colors">About Us</Link></li>
              <li><Link href="/departments" className="hover:text-yellow-500 transition-colors">Departments</Link></li>
              <li><Link href="/services" className="hover:text-yellow-500 transition-colors">Public Services</Link></li>
              <li><Link href="/news" className="hover:text-yellow-500 transition-colors">News & Media</Link></li>
            </ul>
          </div>

          {/* 3. Contact Info */}
          <div>
            <h3 className="text-yellow-500 font-bold uppercase text-xs tracking-widest mb-6 border-b border-white/10 pb-2 inline-block">
              Get In Touch
            </h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-yellow-500 font-bold uppercase text-[10px]">Location:</span>
                Agona Swedru, Central Region
              </li>
              <li className="flex items-center gap-3">
                <span className="text-yellow-500 font-bold uppercase text-[10px]">Email:</span>
                info@agonawest.gov.gh
              </li>
            </ul>
          </div>

          {/* 4. Google Map Embed (FIXED) */}
          <div className="w-full h-[180px] rounded-lg overflow-hidden border border-white/10 grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-500">
            <iframe 
              src="https://maps.google.com/maps?q=Agona+West+Municipal+Assembly,+Agona+Swedru,+Ghana&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 gap-4 uppercase tracking-widest">
          <p>© {currentYear} Agona West Municipal Assembly. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}