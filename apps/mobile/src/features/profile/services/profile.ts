import { getProfiles, upsertProfile } from "@/src/features/profile/api/profiles";
import { normalizePhone } from "@/src/features/profile/utilities/phone";
import type { ProfileFormValues } from "@/src/types/profile";
import { isAxiosError } from "axios";

/** Returns null when the user has no profile yet; saving the form creates it. */
export async function fetchProfile() {
  try {
    return await getProfiles();
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) return null;
    throw error;
  }
}

export async function saveProfile(values: ProfileFormValues) {
  await upsertProfile({
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    phone: normalizePhone(values.phone) || null,
    gender: values.gender.toLowerCase(),
    birthday: values.birthday.trim() || null,
  });
}
