// src/app/(routes)/services/page.tsx
import Link from 'next/link';
import { fetchFromDjango } from '@/lib/api';

// Define the shape of the data based on your Django Service model
interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  requirements: string | null;
  icon_image: string | null;
}

export default async function ServicesIndexPage() {
  // Fetch the array of services from the Django API
  const services: Service[] = await fetchFromDjango('services', ['services']).catch(() => []);

  return (
    <main className="container mx-auto px-4 py-16 max-w-7xl">
      {/* Header Section */}
      <div className="mb-12 border-b border-slate-200 pb-6">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Services & Permits
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Access essential services, apply for permits, and find out exactly what documentation you need before visiting the Assembly offices.
        </p>
      </div>

      {/* Grid Layout for Service Cards */}
      {services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link 
              href={`/services/${service.slug}`} 
              key={service.id}
              className="group flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-green-600 transition-all duration-300 p-6 h-full"
            >
              {/* Icon / Title Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-lg bg-green-50 flex items-center justify-center border border-green-100 flex-shrink-0 overflow-hidden">
                  {service.icon_image ? (
                    <img 
                      src={service.icon_image} 
                      alt={`${service.title} icon`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl">📋</span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-slate-900 group-hover:text-green-700 transition-colors">
                  {service.title}
                </h2>
              </div>

              {/* Description Snippet */}
              <p className="text-slate-600 text-sm line-clamp-3 mb-6 flex-grow">
                {service.description}
              </p>

              {/* Action Link */}
              <div className="mt-auto pt-4 border-t border-slate-100 text-green-700 font-semibold text-sm flex items-center">
                View Requirements & Details 
                <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <h3 className="text-xl font-bold text-slate-700 mb-2">No Services Listed</h3>
          <p className="text-slate-500">
            Log into the Django Admin dashboard and add your first municipal service.
          </p>
        </div>
      )}
    </main>
  );
}