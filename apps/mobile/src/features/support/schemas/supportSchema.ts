import * as z from "zod";

export const supportFormSchema = z.object({
  subject: z.string().trim().min(1, "Enter a subject"),
  message: z.string().trim().min(1, "Describe your issue or question"),
});

export type SupportFormValues = z.infer<typeof supportFormSchema>;
