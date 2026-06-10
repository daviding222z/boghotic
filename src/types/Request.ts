export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  bio: string;
  instagram: string;
  spotify: string;
  imageUrl: string;
  genre: string;
  city: string;
}

export interface AddArtistToEventRequest {
  artistId: number;
}

export interface UpdateArtistProfileRequest {
  name: string;
  bio: string;
  genre: string;
  city: string;
  instagram: string;
  spotify: string;
  imageUrl: string;
}