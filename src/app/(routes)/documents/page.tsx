// src/app/(routes)/documents/page.tsx
import { fetchFromDjango } from '@/lib/api';

// Define the shape of the data based on your Django Document model
interface Document {
  id: number;
  title: string;
  category: 'BUDGET' | 'BYELAW' | 'PLAN' | 'REPORT' | 'OTHER';
  file: string; // The URL to the PDF file
  uploaded_at: string;
}

export default async function DocumentsIndexPage() {
  // Fetch the array of documents from the Django API
  const documents: Document[] = await fetchFromDjango('documents', ['documents']).catch(() => []);

  // Helper dictionary to map the database category codes to professional readable titles
  const categoryNames = {
    BUDGET: 'Budgets & Fee Fixing',
    BYELAW: 'Assembly Bye-Laws',
    PLAN: 'Development Plans (MTDP)',
    REPORT: 'Annual Reports',
    OTHER: 'General Documents'
  };

  // Group the documents by their category so we can render them in clean sections
  const groupedDocuments = documents.reduce((acc, doc) => {
    if (!acc[doc.category]) {
      acc[doc.category] = [];
    }
    acc[doc.category].push(doc);
    return acc;
  }, {} as Record<string, Document[]>);

  // Helper to format the upload date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <main className="container mx-auto px-4 py-16 max-w-5xl">
      {/* Header Section */}
      <div className="mb-12 border-b border-slate-200 pb-6 text-center md:text-left">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Document Centre
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Access and download official publications, annual budgets, development plans, and bye-laws of the Agona West Municipal Assembly.
        </p>
      </div>

      {documents.length > 0 ? (
        <div className="space-y-12">
          {/* Loop through each category that has documents */}
          {Object.entries(groupedDocuments).map(([category, docs]) => (
            <section key={category} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Section Header */}
              <div className="bg-slate-50 border-b border-slate-200 px-6 py-4">
                <h2 className="text-xl font-bold text-slate-800">
                  {categoryNames[category as keyof typeof categoryNames]}
                </h2>
              </div>

              {/* Document List */}
              <div className="divide-y divide-slate-100">
                {docs.map((doc) => (
                  <div key={doc.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 hover:bg-slate-50 transition-colors">
                    
                    <div className="flex items-start gap-4 mb-4 sm:mb-0">
                      <div className="text-red-500 bg-red-50 p-3 rounded-lg flex-shrink-0">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">
                          {doc.title}
                        </h3>
                        <p className="text-sm text-slate-500">
                          Published: {formatDate(doc.uploaded_at)}
                        </p>
                      </div>
                    </div>

                    {/* Download Button */}
                    {/* Using an anchor tag with target="_blank" to open/download the PDF */}
                    <a 
                      href={doc.file} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-green-50 text-green-700 font-semibold px-6 py-2.5 rounded-xl hover:bg-green-600 hover:text-white transition-all duration-300 border border-green-200 hover:border-transparent w-full sm:w-auto"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download PDF
                    </a>
                    
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <h3 className="text-xl font-bold text-slate-700 mb-2">No Documents Available</h3>
          <p className="text-slate-500">
            Log into the Django Admin dashboard and upload your first official PDF document.
          </p>
        </div>
      )}
    </main>
  );
}