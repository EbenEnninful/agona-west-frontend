// src/app/(routes)/about/page.tsx
import { fetchFromDjango } from '@/lib/api';

export default async function AboutPage() {
  // We fetch the site settings to get the official Assembly name
  const settingsData = await fetchFromDjango('settings', ['settings']).catch(() => []);
  const siteInfo = settingsData[0] || null;

  return (
    <main className="bg-white min-h-screen pb-20">
      {/* Hero Header - Matching your Green/Gold branding */}
      <div className="bg-[#009e4d] py-20 text-white text-center border-b-8 border-yellow-400">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 uppercase tracking-tighter">
            The Assembly
          </h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto font-medium">
            Governance, transparency, and service for the people of Agona West.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        
        {/* Section: Legal Framework */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-10 w-2 bg-[#009e4d]"></div>
            <h2 className="text-3xl font-black text-slate-900 uppercase">Legal Framework</h2>
          </div>
          <div className="prose prose-lg text-slate-700 leading-relaxed space-y-6">
            <p>
              The {siteInfo?.assembly_name || "Agona West Municipal Assembly"} was established to serve as the highest political and administrative authority in the municipality. 
            </p>
            <p>
              By the Legislative Instrument (LI) governing local government in Ghana, the Assembly is mandated to exercise political and administrative authority, provide guidance, and supervise all other administrative authorities within our jurisdiction.
            </p>
          </div>
        </section>

        {/* Section: Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-2 h-full bg-[#009e4d]"></div>
             <h3 className="text-2xl font-bold text-[#009e4d] mb-6 uppercase">Our Vision</h3>
             <p className="text-slate-700 text-lg leading-relaxed italic">
                "To become a world-class client-oriented Assembly providing first-class services to improve the living standards of our people."
             </p>
          </div>

          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-2 h-full bg-yellow-500"></div>
             <h3 className="text-2xl font-bold text-slate-900 mb-6 uppercase">Our Mission</h3>
             <p className="text-slate-700 text-lg leading-relaxed">
                To facilitate the improvement of the quality of life of the people through the mobilization and effective utilization of human and financial resources.
             </p>
          </div>
        </div>

        {/* Section: Core Functions */}
        <section className="mt-20 pt-16 border-t border-slate-100">
           <h2 className="text-2xl font-bold text-slate-900 mb-8 uppercase text-center md:text-left">Core Responsibilities</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Strategic Development Planning",
                "Revenue Mobilization",
                "Infrastructure Development",
                "Environmental Health & Sanitation",
                "Social Welfare & Community Development",
                "Security & Governance"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
                  <span className="text-green-600">✔</span>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
           </div>
        </section>
      </div>
    </main>
  );
}