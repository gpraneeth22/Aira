import z from "zod";

export const SignInSchema = z.object({
  email: z.email(),
  password: z.string().max(256),
});

export const SignUpSchema = z.object({
  name: z.string().trim().min(1, "Required"),
  email: z.email(),
  password: z
    .string()
    .min(8, "Minimum 8 characters required")
    .max(256, "Password is too long"),
});
