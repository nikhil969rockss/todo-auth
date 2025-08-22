import z from "zod";

export const registerUserSchema = z.object({
  fullname: z
    .string()
    .trim()
    .min(3, "Full Name must be at least 3 charcter")
    .max(100, "Full Name must be maximum 100 charcter"),
  email: z.email("Invalid email address"),
  password: z
    .string()
    .trim()
    .min(6, "Password must be at least 6 character")
    .max(100, "Max password length is 100"),
});
