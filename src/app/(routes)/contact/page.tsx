// src/app/(routes)/contact/page.tsx
import { fetchFromDjango } from '@/lib/api';

export default async function ContactPage() {
  // Fetch global site settings (Address, Phone, Email) from Django
  const settingsData = await fetchFromDjango('settings', ['settings']).catch(() => []);
  const siteInfo = settingsData[0] || null;

  return (
    <main className="bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Page Header */}
        <div className="mb-12 text-center md:text-left border-b border-slate-200 pb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight">Contact Us</h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Have a question, complaint, or need assistance? Reach out to the Client Service Unit of the {siteInfo?.assembly_name || "Agona West Municipal Assembly"}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column: Official Contact Details */}
          <div className="bg-[#009e4d] rounded-3xl p-10 text-white shadow-lg h-full">
            <h2 className="text-2xl font-bold mb-8 uppercase tracking-wide">Assembly Contact Information</h2>
            
            <div className="space-y-8">
              {/* Address Block */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl flex-shrink-0">📍</div>
                <div>
                  <h3 className="font-bold text-green-100 mb-1 uppercase text-sm tracking-wider">Physical Location</h3>
                  <p className="leading-relaxed whitespace-pre-wrap">{siteInfo?.physical_address || "Agona Swedru, Central Region\nGhana"}</p>
                  {siteInfo?.digital_address && (
                    <p className="mt-3 text-sm font-medium bg-white/20 inline-block px-3 py-1.5 rounded-lg border border-white/30">
                      GhanaPost GPS: {siteInfo.digital_address}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone Lines Block */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl flex-shrink-0">📞</div>
                <div>
                  <h3 className="font-bold text-green-100 mb-1 uppercase text-sm tracking-wider">Phone Lines</h3>
                  <p className="text-lg font-medium">{siteInfo?.phone_primary || "+233 302 000 000"}</p>
                  {siteInfo?.phone_secondary && <p className="text-green-50">{siteInfo.phone_secondary}</p>}
                </div>
              </div>

              {/* Email Block */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl flex-shrink-0">✉️</div>
                <div>
                  <h3 className="font-bold text-green-100 mb-1 uppercase text-sm tracking-wider">Email Address</h3>
                  <p className="text-lg break-all">{siteInfo?.email || "info@agona.gov.gh"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Business Hours & Form */}
          <div className="space-y-8">
            
            {/* Client Service Hours Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6 uppercase border-b border-slate-100 pb-4">Client Service Hours</h2>
              <ul className="space-y-4 text-slate-700">
                <li className="flex justify-between items-center">
                  <span className="font-medium">Monday - Friday</span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">8:00 AM - 5:00 PM</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="font-medium">Saturday & Sunday</span>
                  <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-sm font-bold">Closed</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="font-medium">Public Holidays</span>
                  <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-sm font-bold">Closed</span>
                </li>
              </ul>
            </div>

            {/* Direct Message Form (UI) */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6 uppercase border-b border-slate-100 pb-4">Send a Message</h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#009e4d] focus:ring-1 focus:ring-[#009e4d] transition-colors" placeholder="Your full name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#009e4d] focus:ring-1 focus:ring-[#009e4d] transition-colors" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Your Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#009e4d] focus:ring-1 focus:ring-[#009e4d] transition-colors" placeholder="How can the Assembly help you today?"></textarea>
                </div>
                <button type="button" className="w-full bg-[#009e4d] text-white font-bold py-3 rounded-xl hover:bg-[#007f3e] transition-colors uppercase tracking-wider text-sm">
                  Submit Message
                </button>
              </form>
            </div>

          </div>
        </div>
        
      </div>
    </main>
  );
}