// src/app/(routes)/services/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { fetchFromDjango } from '@/lib/api';

interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  requirements: string | null;
  icon_image: string | null;
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let service: Service;

  try {
    service = await fetchFromDjango(`services/${slug}`);
  } catch (error) {
    notFound();
  }

  return (
    <main className="bg-slate-50 min-h-screen pb-20">
      {/* Hero Banner for the Service */}
      <div className="bg-white border-b border-slate-200 pt-12 pb-12 shadow-sm">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/services" className="inline-flex items-center text-green-700 font-medium text-sm mb-8 hover:text-green-800 transition-colors">
            <span className="mr-2">←</span> Back to All Services
          </Link>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Service Icon */}
            <div className="w-20 h-20 rounded-2xl bg-green-50 flex items-center justify-center border border-green-100 flex-shrink-0 overflow-hidden shadow-sm">
              {service.icon_image ? (
                <img 
                  src={service.icon_image} 
                  alt={`${service.title} icon`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-4xl">📋</span>
              )}
            </div>
            
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              {service.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 max-w-4xl mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: General Description */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 border-b pb-2">Service Overview</h2>
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
              {service.description}
            </div>
          </div>
        </div>

        {/* Right Column: Requirements Box */}
        <div className="md:col-span-1">
          <div className="bg-green-800 rounded-2xl shadow-md border border-green-900 p-6 text-white sticky top-24">
            <h3 className="text-xl font-bold mb-4 flex items-center border-b border-green-700 pb-3">
              <span className="mr-2">✅</span> Requirements
            </h3>
            
            {service.requirements ? (
              <div className="prose prose-invert prose-sm max-w-none text-green-50 leading-relaxed whitespace-pre-wrap">
                {service.requirements}
              </div>
            ) : (
              <p className="text-green-200 text-sm italic">
                No specific requirements have been listed for this service. Please contact the assembly for more information.
              </p>
            )}
            
            <div className="mt-8 pt-6 border-t border-green-700">
              <p className="text-xs text-green-200 font-medium uppercase tracking-wider mb-2">Need Help?</p>
              <p className="text-sm font-semibold">Visit the Client Service Unit at the Assembly Office.</p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}