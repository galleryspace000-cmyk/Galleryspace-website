const API_BASE = 'http://localhost:5000/api';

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

// Helper for resolving image URLs
export const getImageUrl = (url: string | null | undefined) => {
  if (!url) return 'https://via.placeholder.com/400';
  if (url.startsWith('http')) return url;
  return `http://localhost:5000${url}`;
};
