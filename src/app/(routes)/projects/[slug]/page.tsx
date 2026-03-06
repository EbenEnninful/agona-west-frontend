// src/app/(routes)/projects/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { fetchFromDjango } from '@/lib/api';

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

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let project: Project;

  try {
    project = await fetchFromDjango(`projects/${slug}`);
  } catch (error) {
    notFound();
  }

  // Helper formatting for optional dates
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "TBD";
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <span className="bg-green-100 text-green-800 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">Completed</span>;
      case 'ONGOING':
        return <span className="bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">Ongoing</span>;
      case 'PLANNED':
        return <span className="bg-slate-200 text-slate-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">Planned</span>;
      default:
        return null;
    }
  };

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Navigation Breadcrumb */}
      <Link href="/projects" className="inline-flex items-center text-blue-700 font-medium text-sm mb-8 hover:text-blue-800 transition-colors">
        <span className="mr-2">←</span> Back to All Projects
      </Link>

      {/* Header Section */}
      <div className="border-b border-slate-200 pb-8 mb-12">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {getStatusBadge(project.status)}
          <span className="text-slate-500 font-medium flex items-center">
            <span className="mr-1">📍</span> {project.location}
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
          {project.title}
        </h1>

        <div className="flex flex-wrap gap-8 bg-slate-50 p-6 rounded-xl border border-slate-100">
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Start Date</p>
            <p className="text-slate-900 font-medium">{formatDate(project.start_date)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Target Completion</p>
            <p className="text-slate-900 font-medium">{formatDate(project.completion_date)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content (Description) */}
        <div className="lg:col-span-2 prose prose-slate max-w-none">
          <h3 className="text-2xl font-bold text-slate-900 mb-4 border-b pb-2">Project Overview</h3>
          <div className="text-slate-700 leading-relaxed whitespace-pre-wrap text-lg">
            {project.description}
          </div>
        </div>

        {/* Sidebar (Featured Image) */}
        <div className="space-y-8">
          {project.main_image ? (
            <div className="bg-slate-100 rounded-2xl overflow-hidden shadow-sm border border-slate-200">
              <img 
                src={project.main_image} 
                alt={`${project.title} featured image`}
                className="w-full h-auto object-cover"
              />
            </div>
          ) : (
            <div className="bg-slate-100 rounded-2xl aspect-square flex items-center justify-center border border-slate-200 text-slate-400 p-6 text-center">
              No photo available for this project yet.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}