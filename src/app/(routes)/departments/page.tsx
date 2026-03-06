// src/app/(routes)/departments/page.tsx
import Link from 'next/link';
import { fetchFromDjango } from '@/lib/api';

// Define the shape of the data based on your Django model
interface Department {
  id: number;
  name: string;
  slug: string;
  description: string;
  head_of_department: string | null;
  featured_image: string | null;
}

export default async function DepartmentsIndexPage() {
  // Fetch the array of departments from the Django API
  // Using an empty array as a fallback in case the API is completely empty
  const departments: Department[] = await fetchFromDjango('departments', ['departments']).catch(() => []);

  return (
    <main className="container mx-auto px-4 py-16 max-w-7xl">
      {/* Header Section */}
      <div className="mb-12 border-b border-slate-200 pb-6">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Municipal Departments
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          The Agona West Municipal Assembly operates through various specialized departments, 
          each dedicated to providing essential services and driving development within the municipality.
        </p>
      </div>

      {/* Grid Layout for Department Cards */}
      {departments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept) => (
            <Link 
              href={`/departments/${dept.slug}`} 
              key={dept.id}
              className="group flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-green-600 transition-all duration-300 overflow-hidden h-full"
            >
              {/* Card Image Thumbnail */}
              <div className="h-48 bg-slate-100 relative overflow-hidden border-b border-slate-100">
                {dept.featured_image ? (
                  <img 
                    src={dept.featured_image} 
                    alt={dept.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300 bg-slate-50">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-green-700 transition-colors">
                  {dept.name}
                </h2>
                
                {dept.head_of_department && (
                  <p className="text-sm font-medium text-green-700 mb-4 flex items-center">
                    <span className="mr-2">👤</span> {dept.head_of_department}
                  </p>
                )}

                {/* Line clamp truncates the description to 3 lines so all cards stay uniform */}
                <p className="text-slate-600 text-sm line-clamp-3 mb-6 flex-grow">
                  {dept.description}
                </p>

                <div className="mt-auto text-green-700 font-semibold text-sm flex items-center">
                  View Department Details 
                  <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <h3 className="text-xl font-bold text-slate-700 mb-2">No Departments Found</h3>
          <p className="text-slate-500">
            Log into the Django Admin dashboard and add your first department to see it appear here.
          </p>
        </div>
      )}
    </main>
  );
}