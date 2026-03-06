// src/app/(routes)/news/page.tsx
import Link from 'next/link';
import { fetchFromDjango } from '@/lib/api';

// Define the shape of the data based on your Django NewsArticle model
interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  main_image: string | null; // Note: Ensure this matches your Django API exactly
  published_date: string;
}

export default async function NewsIndexPage() {
  // Fetch the array of news articles from the Django API
  const articles: NewsArticle[] = await fetchFromDjango('news', ['news']).catch(() => []);

  return (
    <main className="container mx-auto px-4 py-16 max-w-7xl">
      {/* Header Section */}
      <div className="mb-12 border-b border-gray-200 pb-6 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold text-green-900 mb-4 tracking-tight">
            Assembly News & Updates
          </h1>
          <div className="h-1 w-20 bg-yellow-500 rounded mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
            Stay informed with the latest press releases, community engagements, and official announcements from the Agona West Municipal Assembly.
          </p>
        </div>
      </div>

      {/* Grid Layout for News Cards */}
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => {
            // Format the date to look professional (e.g., "March 5, 2026")
            const formattedDate = new Date(article.published_date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            });

            return (
              <Link 
                href={`/news/${article.slug}`} 
                key={article.id}
                className="group flex flex-col bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full"
              >
                {/* News Image Thumbnail */}
                <div className="h-56 bg-gray-100 relative overflow-hidden border-b border-gray-100">
                  {article.main_image ? (
                    <img 
                      src={article.main_image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-green-50 text-green-200">
                      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  {/* Date Badge Overlay */}
                  <div className="absolute top-4 right-4 bg-yellow-500 text-green-900 text-xs font-bold px-3 py-1.5 rounded shadow-sm">
                    {formattedDate}
                  </div>
                </div>

                {/* Article Preview Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors line-clamp-2">
                    {article.title}
                  </h2>
                  
                  <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto text-green-700 font-bold text-sm flex items-center hover:text-yellow-600 transition-colors">
                    Read Full Story 
                    <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-dashed border-gray-300 rounded-xl p-12 text-center shadow-sm">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No News Articles Published</h3>
          <p className="text-gray-500">
            Head over to the Django Admin to publish the first official news update.
          </p>
        </div>
      )}
    </main>
  );
}