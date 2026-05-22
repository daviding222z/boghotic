import api from "./api";
import type { Artist } from "../types/Artists";
import type { Event } from "../types/Event";
import type { AddArtistToEventRequest } from "../types/Request";

export const getPendingArtists = async (): Promise<Artist[]> => {
  const response = await api.get("/api/admin/artists/pending");
  return response.data;
};

export const deleteArtist = async (id: number): Promise<void> => {
  await api.delete(`/api/admin/artists/${id}`);
};

export const approveArtist = async (id: number): Promise<Artist> => {
  const response = await api.put(`/api/admin/artists/approve/${id}`);
  return response.data;
};

export const createEvent = async (data: Partial<Event>): Promise<Event> => {
  const response = await api.post("/api/admin/events", data);
  return response.data;
};

export const addArtistToEvent = async (
  eventId: number,
  data: AddArtistToEventRequest
) => {
  const response = await api.post(`/api/admin/events/${eventId}/artists`, data);
  return response.data;
};

export const updateEvent = async (
  id: number,
  data: Partial<Event>
): Promise<Event> => {
  const response = await api.put(`/api/admin/events/${id}`, data);
  return response.data;
};

export const deleteEvent = async (id: number): Promise<void> => {
  await api.delete(`/api/admin/events/${id}`);
};

export const updateEventArtists = async (
  eventId: number,
  artistIds: number[]
): Promise<void> => {
  await api.put(`/api/admin/events/${eventId}/artists`, artistIds);
};