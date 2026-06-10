import type { Artist } from "./Artists";

export interface Event {
  id: number;
  title: string;
  description: string;
  location: string;
  latitude?: number | null;
  longitude?: number | null;
  category: string;
  date: string;
  free: boolean;
  featured: boolean;
  createdBy: number;
  artists: Artist[];
  createdAt?: string | null;
  updatedAt?: string | null;
  imageUrl?: string | null;
  imagePublicId?: string | null;
}