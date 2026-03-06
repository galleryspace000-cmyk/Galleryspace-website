import { Artist, Artwork, Exhibition, Quote } from '../types';

// Helper to generate consistent pseudo-random data
const generateId = (prefix: string, index: number) => `${prefix}-${index}`;

// 1. Generate 30 Artists
export const artists: Artist[] = Array.from({ length: 30 }, (_, i) => ({
  id: generateId('artist', i + 1),
  name: `Artist Name ${i + 1}`,
  bio: `A distinguished contemporary artist based in Hyderabad, known for exploring themes of minimalism, urban decay, and cultural heritage. Their work has been exhibited across major galleries in India and Europe. Bringing over ${10 + (i % 20)} years of experience to the canvas.`,
  contactEmail: `contact.artist${i + 1}@galleryspace.com`,
  phone: `+91 98${i}00 12345`,
  imageUrl: `https://picsum.photos/seed/artist${i + 1}/400/400`,
}));

// 2. Generate Artworks (20 per artist = 600 total)
const allArtworks: Artwork[] = [];

artists.forEach((artist) => {
  for (let j = 0; j < 20; j++) {
    allArtworks.push({
      id: generateId(`art-${artist.id}`, j + 1),
      title: `Composition No. ${j + 1}`,
      artistId: artist.id,
      artistName: artist.name,
      medium: j % 2 === 0 ? 'Oil on Canvas' : 'Acrylic on Linen',
      dimensions: j % 3 === 0 ? '36 x 48 in' : '24 x 24 in',
      year: `${2015 + (j % 10)}`,
      price: `₹ ${(j + 5) * 10000}`,
      imageUrl: `https://picsum.photos/seed/art-${artist.id}-${j}/800/1000`,
      description: "An evocative piece that challenges spatial perception through rigorous geometric constraints and subtle tonal shifts.",
      isGalleryCollection: false,
    });
  }
});

// 3. Generate 50 Gallery Collection Artworks
const galleryCollection: Artwork[] = Array.from({ length: 50 }, (_, i) => ({
  id: generateId('gallery-art', i + 1),
  title: `Permanent Collection Piece ${i + 1}`,
  artistId: 'various',
  artistName: i % 2 === 0 ? 'Classic Master' : 'Unknown Artisan',
  medium: 'Mixed Media',
  dimensions: '40 x 60 in',
  year: '1990',
  price: 'Not for Sale',
  imageUrl: `https://picsum.photos/seed/gallery-${i}/800/1000`,
  description: "A seminal work acquired by Gallery Space in its founding years, representing the rich heritage of Deccan art.",
  isGalleryCollection: true,
}));

export const getArtworks = () => [...allArtworks];
export const getGalleryCollection = () => [...galleryCollection];

// 4. Generate Exhibitions (3 per year for 5 years: 2021-2025)
const years = [2025, 2024, 2023, 2022, 2021];
export const exhibitions: Exhibition[] = [];

years.forEach((year) => {
  for (let i = 1; i <= 3; i++) {
    exhibitions.push({
      id: `exhib-${year}-${i}`,
      year: year,
      title: `Exhibition ${year} - Vol. ${i}: The Silent Form`,
      dateRange: `${i * 3} Feb - ${i * 3 + 10} Mar ${year}`,
      description: `A curation of avant-garde works focusing on the silence between forms. This exhibition brought together emerging talents from Hyderabad and beyond.`,
      userPerspective: "Walking through this collection felt like a meditation. In a chaotic world, 'The Silent Form' offered a necessary pause, forcing us to look not just at the art, but at the empty spaces that define it. It matters because it reminds us of the power of restraint.",
      participantCount: 12 + i,
      // Pick 5 random highlights from the massive artwork pool
      highlightArtworks: allArtworks.slice((i * 5), (i * 5) + 5), 
      coverImage: `https://picsum.photos/seed/exhib-${year}-${i}/1200/600`
    });
  }
});

// 5. Famous Quotes for Home
export const famousQuotes: Quote[] = [
  { artist: "Leonardo da Vinci", line: "Simplicity is the ultimate sophistication." },
  { artist: "Pablo Picasso", line: "Art washes away from the soul the dust of everyday life." },
  { artist: "Georgia O'Keeffe", line: "To create one's own world takes courage." }
];