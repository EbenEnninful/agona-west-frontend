'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Static links for The Assembly
const ASSEMBLY_LINKS = [
  { id: 1, name: 'About the Assembly', slug: '/about' },
  { id: 2, name: 'The MCE', slug: '/leadership/mce' },
  { id: 3, name: 'The MCD', slug: '/leadership/mcd' },
  { id: 4, name: 'Presiding Member', slug: '/leadership/pm' },
  { id: 5, name: 'Member of Parliament', slug: '/leadership/mp' },
];

// 1. Updated Interfaces to match Django perfectly
interface DepartmentItem {
  id: number;
  name: string; // Departments use "name"
  slug: string;
}

interface ServiceItem {
  id: number;
  title: string; // Services use "title" (from your screenshot)
  slug: string;
}

export default function Navbar() {
  // 2. Updated State with the correct types
  const [departments, setDepartments] = useState<DepartmentItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileAccordion, setOpenMobileAccordion] = useState<string | null>(null);

  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        setIsLoading(true);
        const [deptResponse, servResponse] = await Promise.all([
          fetch('http://127.0.0.1:8000/api/departments/'),
          fetch('http://127.0.0.1:8000/api/services/')
        ]);

        if (deptResponse.ok) {
          const deptData = await deptResponse.json();
          setDepartments(Array.isArray(deptData) ? deptData : deptData.results || []);
        }
        
        if (servResponse.ok) {
          const servData = await servResponse.json();
          setServices(Array.isArray(servData) ? servData : servData.results || []);
        }
      } catch (error) {
        console.error('Error fetching backend data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBackendData();
  }, []);

  return (
    <nav className="bg-white border-b border-gray-200 relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO SECTION */}
          <Link href="/" className="flex flex-col z-50 flex-shrink-0">
            <span className="text-xl font-extrabold text-green-800 leading-tight uppercase tracking-wide">
              Agona West
            </span>
            <span className="text-xs font-semibold text-gray-600 leading-tight uppercase tracking-wider">
              Municipal Assembly
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center space-x-8 h-full">
            
            {/* 1. THE ASSEMBLY */}
            <div className="group h-full flex items-center relative">
              <button className="text-gray-800 group-hover:text-yellow-700 font-bold text-sm uppercase tracking-wider h-full flex items-center transition-colors relative">
                The Assembly
                <div className="absolute bottom-0 left-0 w-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-[2px] bg-yellow-500 w-full mb-[1px]"></div>
                  <div className="h-[1px] bg-blue-300 w-full"></div>
                </div>
              </button>

              <div className="absolute left-1/2 -translate-x-1/2 top-full w-[350px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-[60]">
                <div className="bg-[#8fcca8]/80 backdrop-blur-md shadow-2xl py-6 px-4 mt-[1px] border-t border-white/40 rounded-b-lg">
                  <ul className="space-y-4 text-center">
                    {ASSEMBLY_LINKS.map((link) => (
                      <li key={link.id}>
                        <Link href={link.slug} className="block w-full text-white hover:text-green-900 transition-colors duration-200 text-[15px] font-medium tracking-wide drop-shadow-sm">
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. DEPARTMENTS */}
            <div className="group h-full flex items-center relative">
              <button className="text-gray-800 group-hover:text-yellow-700 font-bold text-sm uppercase tracking-wider h-full flex items-center transition-colors relative">
                Departments
                <div className="absolute bottom-0 left-0 w-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-[2px] bg-yellow-500 w-full mb-[1px]"></div>
                  <div className="h-[1px] bg-blue-300 w-full"></div>
                </div>
              </button>

              <div className="absolute left-1/2 -translate-x-1/2 top-full w-[400px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-[60]">
                <div className="bg-[#8fcca8]/80 backdrop-blur-md shadow-2xl py-6 px-4 mt-[1px] border-t border-white/40 rounded-b-lg">
                  {isLoading ? (
                    <div className="text-white text-sm font-medium animate-pulse text-center drop-shadow-sm">Loading departments...</div>
                  ) : departments.length > 0 ? (
                    <ul className="space-y-4 text-center">
                      {departments.map((dept) => (
                        <li key={dept.id}>
                          <Link href={`/departments/${dept.slug}`} className="block w-full text-white hover:text-green-900 transition-colors duration-200 text-[15px] font-medium tracking-wide drop-shadow-sm">
                            {dept.name}
                          </Link>
                        </li>
                      ))}
                      <li className="pt-4 mt-2 border-t border-white/30">
                        <Link href="/departments" className="block w-full text-white hover:text-green-900 transition-colors duration-200 text-[15px] font-bold tracking-wide drop-shadow-sm">
                          VIEW ALL DEPARTMENTS
                        </Link>
                      </li>
                    </ul>
                  ) : (
                    <div className="text-white text-sm font-medium text-center drop-shadow-sm">No departments found.</div>
                  )}
                </div>
              </div>
            </div>

            {/* 3. SERVICES */}
            <div className="group h-full flex items-center relative">
              <button className="text-gray-800 group-hover:text-yellow-700 font-bold text-sm uppercase tracking-wider h-full flex items-center transition-colors relative">
                Services
                <div className="absolute bottom-0 left-0 w-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-[2px] bg-yellow-500 w-full mb-[1px]"></div>
                  <div className="h-[1px] bg-blue-300 w-full"></div>
                </div>
              </button>

              <div className="absolute left-1/2 -translate-x-1/2 top-full w-[400px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-[60]">
                <div className="bg-[#8fcca8]/80 backdrop-blur-md shadow-2xl py-6 px-4 mt-[1px] border-t border-white/40 rounded-b-lg">
                  {isLoading ? (
                    <div className="text-white text-sm font-medium animate-pulse text-center drop-shadow-sm">Loading services...</div>
                  ) : services.length > 0 ? (
                    <ul className="space-y-4 text-center">
                      {services.map((service) => (
                        <li key={service.id}>
                          {/* 3. Changed from service.name to service.title */}
                          <Link href={`/services/${service.slug}`} className="block w-full text-white hover:text-green-900 transition-colors duration-200 text-[15px] font-medium tracking-wide drop-shadow-sm">
                            {service.title}
                          </Link>
                        </li>
                      ))}
                      <li className="pt-4 mt-2 border-t border-white/30">
                        <Link href="/services" className="block w-full text-white hover:text-green-900 transition-colors duration-200 text-[15px] font-bold tracking-wide drop-shadow-sm">
                          VIEW ALL SERVICES
                        </Link>
                      </li>
                    </ul>
                  ) : (
                    <div className="text-white text-sm font-medium text-center drop-shadow-sm">No services found.</div>
                  )}
                </div>
              </div>
            </div>

            {/* STANDARD DESKTOP LINKS */}
            <Link href="/projects" className="text-gray-800 font-bold text-sm uppercase tracking-wider hover:text-yellow-700 transition-colors">Projects</Link>
            <Link href="/documents" className="text-gray-800 font-bold text-sm uppercase tracking-wider hover:text-yellow-700 transition-colors">Documents Centre</Link>
            <Link href="/news" className="text-gray-800 font-bold text-sm uppercase tracking-wider hover:text-yellow-700 transition-colors">News</Link>
            <Link href="/gallery" className="text-gray-800 font-bold text-sm uppercase tracking-wider hover:text-yellow-700 transition-colors">Gallery</Link>
            <Link href="/contact" className="text-gray-800 font-bold text-sm uppercase tracking-wider hover:text-yellow-700 transition-colors">Contact Us</Link>

          </div>

          {/* MOBILE HAMBURGER BUTTON */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-800 focus:outline-none">
              <div className="w-6 h-5 flex flex-col justify-between items-end relative">
                <span className={`h-[3px] bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'w-6 rotate-45 translate-y-[9px]' : 'w-6'}`} />
                <span className={`h-[3px] bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 w-6' : 'w-4'}`} />
                <span className={`h-[3px] bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[9px]' : 'w-5'}`} />
              </div>
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE SLIDING DRAWER MENU */}
      <div className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 lg:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsMobileMenuOpen(false)} />

      <div className={`fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white z-50 transform transition-transform duration-300 ease-in-out shadow-2xl overflow-y-auto lg:hidden pt-20 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="w-full min-h-screen pb-20 relative flex flex-col items-center">
          
          <div className="w-full flex flex-col items-center border-b border-gray-100">
            <button onClick={() => setOpenMobileAccordion(openMobileAccordion === 'assembly' ? null : 'assembly')} className={`w-full py-4 font-bold text-sm uppercase tracking-wider transition-colors ${openMobileAccordion === 'assembly' ? 'text-yellow-700' : 'text-gray-900'}`}>The Assembly</button>
            <div className={`w-full overflow-hidden transition-all duration-300 ease-in-out ${openMobileAccordion === 'assembly' ? 'max-h-[500px]' : 'max-h-0'}`}>
              <div className="bg-[#8fcca8]/80 backdrop-blur-md py-6 px-4 flex flex-col items-center space-y-4 w-full">
                {ASSEMBLY_LINKS.map((link) => (
                  <Link key={link.id} href={link.slug} onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center block text-white hover:text-green-900 transition-colors font-medium text-[15px] drop-shadow-sm">{link.name}</Link>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col items-center border-b border-gray-100">
            <button onClick={() => setOpenMobileAccordion(openMobileAccordion === 'departments' ? null : 'departments')} className={`w-full py-4 font-bold text-sm uppercase tracking-wider transition-colors ${openMobileAccordion === 'departments' ? 'text-yellow-700' : 'text-gray-900'}`}>Departments</button>
            <div className={`w-full overflow-hidden transition-all duration-300 ease-in-out ${openMobileAccordion === 'departments' ? 'max-h-[600px]' : 'max-h-0'}`}>
              <div className="bg-[#8fcca8]/80 backdrop-blur-md py-6 px-4 flex flex-col items-center space-y-4 w-full">
                {departments.map((dept) => (
                  <Link key={dept.id} href={`/departments/${dept.slug}`} onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center block text-white hover:text-green-900 transition-colors font-medium text-[15px] drop-shadow-sm">{dept.name}</Link>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col items-center border-b border-gray-100">
            <button onClick={() => setOpenMobileAccordion(openMobileAccordion === 'services' ? null : 'services')} className={`w-full py-4 font-bold text-sm uppercase tracking-wider transition-colors ${openMobileAccordion === 'services' ? 'text-yellow-700' : 'text-gray-900'}`}>Services</button>
            <div className={`w-full overflow-hidden transition-all duration-300 ease-in-out ${openMobileAccordion === 'services' ? 'max-h-[600px]' : 'max-h-0'}`}>
              <div className="bg-[#8fcca8]/80 backdrop-blur-md py-6 px-4 flex flex-col items-center space-y-4 w-full">
                {services.map((service) => (
                  <Link key={service.id} href={`/services/${service.slug}`} onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center block text-white hover:text-green-900 transition-colors font-medium text-[15px] drop-shadow-sm">
                    {/* 4. Changed from service.name to service.title here as well */}
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/projects" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center py-4 font-bold text-sm uppercase text-gray-900 border-b border-gray-100">Projects</Link>
          <Link href="/documents" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center py-4 font-bold text-sm uppercase text-gray-900 border-b border-gray-100">Documents Centre</Link>
          <Link href="/news" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center py-4 font-bold text-sm uppercase text-gray-900 border-b border-gray-100">News</Link>
          <Link href="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center py-4 font-bold text-sm uppercase text-gray-900 border-b border-gray-100">Gallery</Link>
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center py-4 font-bold text-sm uppercase text-gray-900">Contact Us</Link>

        </div>
      </div>
    </nav>
  );
}