import api from "./api";
import type { LoginRequest, AuthResponse } from "../types/Auth";
import type { RegisterRequest } from "../types/Request";

export const loginUser = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await api.post("/api/auth/login", data);
  return response.data;
};

export const registerArtist = async (data: RegisterRequest): Promise<string> => {
  const response = await api.post("/api/auth/register", data);
  return response.data;
};