// src/app/(routes)/departments/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { fetchFromDjango } from '@/lib/api';

// 1. Define the TypeScript interface matching your Django model
interface Department {
  id: number;
  name: string;
  slug: string;
  description: string;
  head_of_department: string | null;
  featured_image: string | null;
}

// 2. Next.js 15 requires params to be a Promise
export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  // Unwrap the slug from the URL (e.g., from /departments/health-department)
  const { slug } = await params;
  let department: Department;

  // 3. Fetch the data. If Django returns a 404, we catch it and show the Next.js not-found page.
  try {
    department = await fetchFromDjango(`departments/${slug}`);
  } catch (error) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header Section */}
      <div className="border-b border-slate-200 pb-8 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          {department.name}
        </h1>
        {department.head_of_department && (
          <div className="inline-flex items-center bg-green-50 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
            <span className="mr-2">👤</span> 
            Head of Department: {department.head_of_department}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content (Description) */}
        <div className="lg:col-span-2 prose prose-slate max-w-none">
          {/* We use whitespace-pre-wrap so Django's paragraph breaks render properly */}
          <div className="text-slate-700 leading-relaxed whitespace-pre-wrap">
            {department.description}
          </div>
        </div>

        {/* Sidebar (Featured Image & Quick Links) */}
        <div className="space-y-8">
          {department.featured_image ? (
            <div className="bg-slate-100 rounded-2xl overflow-hidden shadow-sm border border-slate-200 aspect-video relative">
              {/* Using a standard img tag to prevent Next.js hostname config errors right now */}
              <img 
                src={department.featured_image} 
                alt={`${department.name} featured image`}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="bg-slate-100 rounded-2xl aspect-video flex items-center justify-center border border-slate-200 text-slate-400">
              No Image Provided
            </div>
          )}

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 border-b pb-2">Department Services</h3>
            <p className="text-sm text-slate-500 italic">
              Services linked to this department will appear here.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}