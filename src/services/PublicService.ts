import api from "./api";
import type { Artist } from "../types/Artists";
import type { Event } from "../types/Event";

export const getApprovedArtists = async (): Promise<Artist[]> => {
  const response = await api.get("/api/public/artists");
  return response.data;
};

export const getPublicEvents = async (): Promise<Event[]> => {
  const response = await api.get("/api/public/events");
  return response.data;
};