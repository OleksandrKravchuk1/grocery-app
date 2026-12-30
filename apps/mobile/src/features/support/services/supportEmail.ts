import type { SupportFormValues } from "@/src/features/support/schemas/supportSchema";
import { Linking } from "react-native";

const SUPPORT_EMAIL = process.env.EXPO_PUBLIC_SUPPORT_EMAIL;

/** Opens the mail app with a ready message; the user sends it from there. */
export async function openSupportEmail({ subject, message }: SupportFormValues) {
  if (!SUPPORT_EMAIL) {
    throw new Error("Support email is not available yet.");
  }

  const query = `subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(message.trim())}`;
  try {
    await Linking.openURL(`mailto:${SUPPORT_EMAIL}?${query}`);
  } catch {
    throw new Error(`Could not open a mail app. Write to us at ${SUPPORT_EMAIL}.`);
  }
}
