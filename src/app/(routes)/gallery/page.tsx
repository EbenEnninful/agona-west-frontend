// src/app/(routes)/gallery/page.tsx
import { fetchFromDjango } from '@/lib/api';

// Define the shape of the data based on your new Django GalleryImage model
interface GalleryImage {
  id: number;
  title: string;
  image: string;
  description: string | null;
  uploaded_at: string;
}

export default async function GalleryPage() {
  // Fetch the array of images from the Django API
  const images: GalleryImage[] = await fetchFromDjango('gallery', ['gallery']).catch(() => []);

  return (
    <main className="container mx-auto px-4 py-16 max-w-7xl min-h-screen">
      {/* Header Section */}
      <div className="mb-12 border-b border-slate-200 pb-6 text-center md:text-left">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Photo Gallery
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Visual highlights of Assembly projects, community engagements, clean-up exercises, and official ceremonies across the Agona West municipality.
        </p>
      </div>

      {/* Grid Layout for Gallery Images */}
      {images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((photo) => (
            <div 
              key={photo.id} 
              className="group relative rounded-2xl overflow-hidden bg-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 aspect-square border border-slate-200 cursor-pointer"
            >
              {/* The Image */}
              <img 
                src={photo.image} 
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              
              {/* Hover Overlay with Title */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h2 className="text-white font-bold text-lg leading-tight mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {photo.title}
                </h2>
                {photo.description && (
                  <p className="text-slate-200 text-sm line-clamp-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {photo.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-12 text-center max-w-2xl mx-auto mt-12">
          <div className="text-5xl mb-4">📸</div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">No Photos Uploaded Yet</h3>
          <p className="text-slate-500">
            Log into the Django Admin dashboard and upload some photos to the Gallery to see them appear here.
          </p>
        </div>
      )}
    </main>
  );
}