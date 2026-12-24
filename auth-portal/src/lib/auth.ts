import { z } from "zod";

const email = z.string().trim().pipe(z.email("Enter a valid email address."));

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});

export const signUpSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email,
  password: z.string().min(8, "Use at least 8 characters."),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type SignUpValues = z.infer<typeof signUpSchema>;

/** An error whose message is safe to show to the person using the form. */
export class AuthError extends Error {}

export function authErrorMessage(error: unknown) {
  return error instanceof AuthError ? error.message : "Something went wrong. Please try again.";
}

// Connect your auth provider in the two functions below. On success, send the person on to
// the app; to show a message above the submit button, throw an AuthError.
export async function logIn(_values: LoginValues): Promise<void> {
  throw new AuthError("Login isn't connected yet, so nothing was sent.");
}

export async function signUp(_values: SignUpValues): Promise<void> {
  throw new AuthError("Sign up isn't connected yet, so no account was created.");
}
