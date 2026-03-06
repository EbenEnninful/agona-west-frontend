// src/app/(routes)/projects/page.tsx
import Link from 'next/link';
import { fetchFromDjango } from '@/lib/api';

// Define the shape of the data based on your Django Project model
interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  status: 'PLANNED' | 'ONGOING' | 'COMPLETED';
  location: string;
  main_image: string | null;
  start_date: string | null;
  completion_date: string | null;
}

export default async function ProjectsIndexPage() {
  // Fetch the array of projects from the Django API
  const projects: Project[] = await fetchFromDjango('projects', ['projects']).catch(() => []);

  // Helper function to color-code the status badges
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">Completed</span>;
      case 'ONGOING':
        return <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">Ongoing</span>;
      case 'PLANNED':
        return <span className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">Planned</span>;
      default:
        return null;
    }
  };

  return (
    <main className="container mx-auto px-4 py-16 max-w-7xl">
      {/* Header Section */}
      <div className="mb-12 border-b border-slate-200 pb-6">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Development Projects
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Track the progress of infrastructure and development initiatives across the Agona West municipality. 
          We are committed to transparency and community growth.
        </p>
      </div>

      {/* Grid Layout for Project Cards */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link 
              href={`/projects/${project.slug}`} 
              key={project.id}
              className="group flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-600 transition-all duration-300 overflow-hidden h-full"
            >
              {/* Project Image Thumbnail */}
              <div className="h-56 bg-slate-100 relative overflow-hidden border-b border-slate-100">
                {project.main_image ? (
                  <img 
                    src={project.main_image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300 bg-slate-50">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                )}
                
                {/* Status Badge Overlay */}
                <div className="absolute top-4 right-4">
                  {getStatusBadge(project.status)}
                </div>
              </div>

              {/* Project Card Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors line-clamp-2">
                  {project.title}
                </h2>
                
                <p className="text-sm font-medium text-slate-600 mb-4 flex items-center">
                  <span className="mr-2">📍</span> {project.location}
                </p>

                <p className="text-slate-600 text-sm line-clamp-3 mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="mt-auto text-blue-700 font-semibold text-sm flex items-center">
                  View Project Details 
                  <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <h3 className="text-xl font-bold text-slate-700 mb-2">No Projects Found</h3>
          <p className="text-slate-500">
            Log into the Django Admin dashboard and add the first assembly project.
          </p>
        </div>
      )}
    </main>
  );
}