// src/app/(routes)/news/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { fetchFromDjango } from '@/lib/api';

interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  content: string;
  main_image: string | null;
  published_date: string;
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let article: NewsArticle;

  try {
    article = await fetchFromDjango(`news/${slug}`);
  } catch (error) {
    notFound();
  }

  const formattedDate = new Date(article.published_date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <main className="bg-white min-h-screen pb-20">
      {/* Article Hero Header */}
      <div className="bg-slate-50 border-b border-slate-200 pt-16 pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/news" className="inline-flex items-center text-green-700 font-medium text-sm mb-8 hover:text-green-800 transition-colors">
            <span className="mr-2">←</span> Back to All News
          </Link>
          
          <div className="flex items-center gap-3 text-slate-500 text-sm font-medium mb-4">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs uppercase tracking-wider">
              Press Release
            </span>
            <span>•</span>
            <time>{formattedDate}</time>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-8">
            {article.title}
          </h1>
        </div>
      </div>

      {/* Article Content Wrapper */}
      <div className="container mx-auto px-4 max-w-4xl -mt-8">
        {article.main_image && (
          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 mb-12 bg-white">
            <img 
              src={article.main_image} 
              alt={article.title}
              className="w-full h-auto max-h-[600px] object-cover"
            />
          </div>
        )}

        {/* The actual text body of the article */}
        <article className="prose prose-lg prose-slate max-w-none lg:prose-xl prose-a:text-green-700 hover:prose-a:text-green-800">
          <div className="text-slate-800 leading-relaxed whitespace-pre-wrap">
            {article.content}
          </div>
        </article>
      </div>
    </main>
  );
}