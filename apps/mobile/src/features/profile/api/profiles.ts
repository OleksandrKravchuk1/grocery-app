
import { api } from "@/src/api/client";

export type UpsertProfilePayload = {
  firstName: string;
  lastName: string;
  phone: string | null;
  gender: string;
  birthday: string | null;
};

export async function getProfiles() {
  const { data } = await api.get('/users/me');
  return data;
}

export async function upsertProfile(payload: UpsertProfilePayload) {
  const { data } = await api.patch('/users/me', payload);
  return data;
}
