export interface ArtistUser {
  id: number;
  email: string;
  active?: boolean;
  role?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Artist {
  id: number;
  name: string;
  bio: string;
  genre: string;
  city: string;
  instagram: string;
  spotify: string;
  imageUrl?: string | null;
  imagePublicId?: string | null;

  approved: boolean;
  createdAt?: string;
  updatedAt?: string;
  events?: unknown[];
  user?: ArtistUser;
}