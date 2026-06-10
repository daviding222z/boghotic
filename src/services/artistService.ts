import api from "./api";
import type { Artist } from "../types/Artists";
import type { UpdateArtistProfileRequest } from "../types/Request";

export const getMyProfile = async (): Promise<Artist> => {
  const response = await api.get("/api/artist/profile");
  return response.data;
};

export const updateMyProfile = async (
  data: UpdateArtistProfileRequest
): Promise<Artist> => {
  const response = await api.put("/api/artist/profile", data);
  return response.data;
};