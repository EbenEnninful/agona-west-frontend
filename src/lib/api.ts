// src/lib/api.ts

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchFromDjango(endpoint: string, tags?: string[]) {
  const res = await fetch(`${API_URL}/${endpoint}/`, {
    // Next.js caching strategy. 'force-cache' is great for static government data.
    // We can use Next.js tags to revalidate this cache when content updates.
    next: { tags }, 
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch data from ${endpoint}`);
  }

  return res.json();
}