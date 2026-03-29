import * as z from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .min(5, "Name must be at least 5 characters.")
    .max(26, "Name must be at most 26 characters."),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email format")
    .regex(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.com$/, "Must be a valid .com email")
    .refine((val) => val === val.toLowerCase(), {
      message: "Email must be in all lowercase characters",
    }),
  image: z
    .string()
    .min(1, "Image URL is required.")
    .url("Please enter a valid image URL."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(26, "Password must be at most 26 characters.")
// Lowercase check
    .regex(/[a-z]/, { message: "Must contain at least one lowercase letter." })
    // Uppercase check
    .regex(/[A-Z]/, { message: "Must contain at least one uppercase letter." })
    // Number check
    .regex(/[0-9]/, { message: "Must contain at least one number." })
    // Special character check
    .regex(/[^a-zA-Z0-9]/, { message: "Must contain at least one special character (e.g. @, $, !, %, etc.)." }),
});
export type RegisterInput = z.infer<typeof registerSchema>;

const genericErrorMessageEmail = "Email doesn’t match our records.";
const genericErrorMessagePassword = "Password doesn’t match our records.";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, genericErrorMessageEmail) // Khali thakle generic message dekhabe
    .regex(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.com$/, genericErrorMessageEmail), 
  
  password: z
    .string()
    .min(8, genericErrorMessagePassword) // Requirement match na korle generic message
    .regex(/[a-z]/, genericErrorMessagePassword)
    .regex(/[A-Z]/, genericErrorMessagePassword)
    .regex(/[0-9]/, genericErrorMessagePassword)
    .regex(/[^a-zA-Z0-9]/, genericErrorMessagePassword),
});

export type LoginInput = z.infer<typeof loginSchema>;