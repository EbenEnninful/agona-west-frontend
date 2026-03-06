// src/app/(routes)/leadership/[role]/page.tsx
import { notFound } from 'next/navigation';
import { fetchFromDjango } from '@/lib/api';

interface Leadership {
  id: number;
  name: string;
  role: string;
  bio: string | null;
  profile_image: string;
}

export default async function LeadershipPage({ params }: { params: Promise<{ role: string }> }) {
  const { role } = await params;
  
  // Convert the URL parameter (e.g., 'mce') to uppercase to match the Django database ('MCE')
  const upperRole = role.toUpperCase(); 

  // Fetch the full list of leaders
  const leaders: Leadership[] = await fetchFromDjango('leadership', ['leadership']).catch(() => []);

  // Find the specific leader that matches the requested role
  const leader = leaders.find((person) => person.role === upperRole);

  if (!leader) {
    notFound(); // If the MCE hasn't been added yet, show a 404
  }

  // Helper dictionary to convert the database code to the official readable title
  const roleTitles: Record<string, string> = {
    'MCE': 'Municipal Chief Executive',
    'MCD': 'Municipal Coordinating Director',
    'MP': 'Member of Parliament',
    'PM': 'Presiding Member',
  };

  const fullTitle = roleTitles[leader.role] || leader.role;

  return (
    <main className="bg-slate-50 min-h-screen pb-20 pt-12">
      <div className="container mx-auto px-4 max-w-5xl">
        
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
            
            {/* Left Column: Portrait */}
            <div className="md:col-span-5 bg-slate-100 relative">
              <div className="aspect-[3/4] md:h-full w-full">
                <img 
                  src={leader.profile_image} 
                  alt={`Portrait of ${leader.name}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Right Column: Bio */}
            <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-[#009e4d] font-bold uppercase tracking-widest text-sm mb-2">
                Official Profile
              </h2>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
                {leader.name}
              </h1>
              <h3 className="text-xl text-slate-500 font-medium mb-8 pb-8 border-b border-slate-100">
                {fullTitle}
              </h3>

              <div className="prose prose-lg prose-slate max-w-none">
                {leader.bio ? (
                  <div className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {leader.bio}
                  </div>
                ) : (
                  <p className="text-slate-400 italic">
                    The official biography for the {fullTitle} is currently being updated and will be published shortly.
                  </p>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}