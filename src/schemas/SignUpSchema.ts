import { email, z } from "zod";

export const usernameValidation = z
  .string()
  .min(2, "username must be atleast 2 characters")
  .max(20, "usrname must not exceed 20 characters")
  .regex(/^[a-zA-Z0-9_]+$/, "username must not contain special character");

export const signUpScehema = z.object({
  username: usernameValidation,
  email: z.string().email({ message: "invalid email address" }),
  password: z
    .string()
    .min(6, { message: "Password must be atleast 6 characters" }),
});
