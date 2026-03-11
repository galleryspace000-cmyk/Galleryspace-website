export const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const fetchArtists = () => fetch(`${API_BASE}/artists`).then(res => res.json());
export const fetchArtworks = (isGalleryCollection?: boolean, isForSale?: boolean) => {
  let query = '';
  if (isGalleryCollection !== undefined) query += `isGalleryCollection=${isGalleryCollection}&`;
  if (isForSale !== undefined) query += `isForSale=${isForSale}&`;
  return fetch(`${API_BASE}/artworks?${query}`).then(res => res.json());
};
export const fetchExhibitions = () => fetch(`${API_BASE}/exhibitions`).then(res => res.json());
export const fetchQuotes = () => fetch(`${API_BASE}/quotes`).then(res => res.json());
export const fetchSettings = () => fetch(`${API_BASE}/settings`).then(res => res.json());

// Update functionality
export const updateArtist = (id: string, data: FormData) => fetch(`${API_BASE}/artists/${id}`, { method: 'PUT', body: data }).then(res => res.json());
export const updateArtwork = (id: string, data: FormData) => fetch(`${API_BASE}/artworks/${id}`, { method: 'PUT', body: data }).then(res => res.json());
export const updateExhibition = (id: string, data: FormData) => fetch(`${API_BASE}/exhibitions/${id}`, { method: 'PUT', body: data }).then(res => res.json());
export const updateQuote = (id: string, data: any) => fetch(`${API_BASE}/quotes/${id}`, { 
  method: 'PUT', 
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
}).then(res => res.json());

// Helper for resolving image URLs
export const getImageUrl = (url: string | null | undefined) => {
  if (!url) return 'https://via.placeholder.com/400';
  if (url.startsWith('http')) return url;
  return `${API_BASE.replace('/api', '')}${url}`;
};
