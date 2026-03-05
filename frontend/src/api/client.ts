import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000"
});

export type UserDto = {
  id: number;
  email: string;
  name: string;
  createdAt: string;
};

export type RegisterPayload = {
  email: string;
  name: string;
  password: string;
};

export async function registerUser(payload: RegisterPayload): Promise<UserDto> {
  const { data } = await api.post<UserDto>("/api/register", payload);
  return data;
}

export async function fetchUsers(): Promise<UserDto[]> {
  const { data } = await api.get<UserDto[]>("/api/users");
  return data;
}

export async function deleteUser(id: number): Promise<void> {
  await api.delete(`/api/users/${id}`);
}

export default api;

