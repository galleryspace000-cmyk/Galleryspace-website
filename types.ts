export interface Artist {
  id: string;
  name: string;
  bio: string;
  contactEmail: string;
  phone: string;
  imageUrl: string;
}

export interface Artwork {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  medium: string;
  dimensions: string;
  year: string;
  price: string;
  imageUrl: string;
  description: string;
  isGalleryCollection: boolean;
}

export interface Exhibition {
  id: string;
  year: number;
  title: string;
  dateRange: string;
  description: string;
  userPerspective: string; // "Why it matters"
  participantCount: number;
  highlightArtworks: Artwork[]; // subset of arts
  coverImage: string;
}

export interface Quote {
  artist: string;
  line: string;
}