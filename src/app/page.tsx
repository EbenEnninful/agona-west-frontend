import Link from 'next/link';
import { fetchFromDjango } from '@/lib/api';
import HeroSlider from '@/components/home/HeroSlider';

// 1. Define the data shapes
interface Leadership {
  id: number;
  name: string;
  role: string;
  bio: string | null;
  profile_image: string;
}

interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  main_image: string | null;
  published_date: string;
}

interface Project {
  id: number;
  title: string;
  slug: string;
  status: string;
  main_image: string | null;
}

// 2. This MUST be 'export default async function' for Next.js to recognize the page
export default async function Home() {
  // Fetch data from Django
  const [leadershipData, newsData, projectsData] = await Promise.all([
    fetchFromDjango('leadership', ['leadership']).catch(() => []),
    fetchFromDjango('news', ['news']).catch(() => []),
    fetchFromDjango('projects', ['projects']).catch(() => [])
  ]);

  const mce = leadershipData?.find((person: Leadership) => person.role === 'MCE');
  const latestNews = newsData?.slice(0, 3) || [];
  const latestProjects = projectsData?.slice(0, 3) || [];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <main className="flex flex-col min-h-screen">
      
      {/* 1. THE HERO SLIDER */}
      <HeroSlider />

      {/* 2. QUICK LINKS GRID */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-7xl -mt-10 relative z-30 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/departments" className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">🏢</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 uppercase">Assembly Departments</h3>
              <p className="text-slate-600 text-sm">Explore our administrative and operational directorates.</p>
            </Link>
            <Link href="/documents" className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform group">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors">📄</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 uppercase">Document Centre</h3>
              <p className="text-slate-600 text-sm">Download official budgets, bye-laws, and annual reports.</p>
            </Link>
            <Link href="/services" className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform group">
              <div className="w-12 h-12 bg-[#009e4d]/10 text-[#009e4d] rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:bg-[#009e4d] group-hover:text-white transition-colors">✅</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 uppercase">Permits & Licenses</h3>
              <p className="text-slate-600 text-sm">Find requirements for building permits and business operations.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. MCE WELCOME SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {mce ? (
              <>
                <div className="relative">
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-50 relative z-10">
                    <img src={mce.profile_image} alt={`Portrait of ${mce.name}`} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-full h-full bg-[#009e4d] rounded-3xl z-0"></div>
                </div>
                <div>
                  <h2 className="text-[#009e4d] font-bold uppercase tracking-widest text-sm mb-2">Message from the Leadership</h2>
                  <h3 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight uppercase">Welcome from the Municipal Chief Executive</h3>
                  <div className="prose prose-lg text-slate-600 mb-8 line-clamp-6">
                    {mce.bio ? mce.bio : "Welcome to the official web portal of the Agona West Municipal Assembly."}
                  </div>
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-xl font-bold text-slate-900 uppercase">{mce.name}</p>
                      <p className="text-slate-500 font-medium uppercase text-sm tracking-wide">Municipal Chief Executive, AWMA</p>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="col-span-2 text-center p-12 bg-slate-50 rounded-2xl border border-slate-200">
                <p className="text-slate-500">Log into Django Admin to add the MCE profile under "Leadership" to display the welcome message.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. LATEST NEWS & PROJECTS */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* News */}
            <div>
              <div className="flex justify-between items-end mb-8 border-b border-slate-200 pb-4">
                <h2 className="text-3xl font-bold text-slate-900 uppercase">Latest Updates</h2>
                <Link href="/news" className="text-[#009e4d] font-bold hover:text-[#007f3e] transition-colors uppercase text-sm tracking-wider">View All →</Link>
              </div>
              <div className="space-y-6">
                {latestNews.length > 0 ? latestNews.map((article: NewsArticle) => (
                  <Link href={`/news/${article.slug}`} key={article.id} className="flex gap-6 group bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                    {article.main_image && (
                      <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                        <img src={article.main_image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    )}
                    <div className="flex flex-col justify-center">
                      <p className="text-xs font-bold text-[#009e4d] uppercase tracking-wider mb-2">{formatDate(article.published_date)}</p>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#009e4d] transition-colors line-clamp-2 mb-2">{article.title}</h3>
                      <p className="text-slate-600 text-sm line-clamp-2">{article.excerpt}</p>
                    </div>
                  </Link>
                )) : (
                  <p className="text-slate-500 italic">No news published yet.</p>
                )}
              </div>
            </div>

            {/* Projects */}
            <div>
              <div className="flex justify-between items-end mb-8 border-b border-slate-200 pb-4">
                <h2 className="text-3xl font-bold text-slate-900 uppercase">Active Projects</h2>
                <Link href="/projects" className="text-blue-700 font-bold hover:text-blue-800 transition-colors uppercase text-sm tracking-wider">View All →</Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {latestProjects.length > 0 ? latestProjects.map((project: Project) => (
                  <Link href={`/projects/${project.slug}`} key={project.id} className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-slate-200 bg-white">
                    <div className="aspect-video relative overflow-hidden bg-slate-100">
                      {project.main_image && (
                        <img src={project.main_image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      )}
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-xs font-bold px-2.5 py-1 rounded-full text-slate-800 shadow-sm uppercase tracking-wide">
                        {project.status === 'COMPLETED' ? '✅ Completed' : project.status === 'ONGOING' ? '🚧 Ongoing' : '📅 Planned'}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">{project.title}</h3>
                    </div>
                  </Link>
                )) : (
                  <p className="text-slate-500 italic col-span-2">No projects listed yet.</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
      
    </main>
  );
}