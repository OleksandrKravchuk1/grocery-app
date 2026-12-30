/** Removes the separators people type in phone numbers: "+380 (67) 123-45-67". */
export function normalizePhone(value: string) {
  return value.replace(/[\s()-]/g, "");
}
