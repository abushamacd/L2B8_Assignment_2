import { z } from "zod";

// User sign up zod
export const signUpZod = z.object({
  body: z.object({
    name: z.string({
      error: "Name is required",
    }),
    email: z.string({
      error: "Email is required",
    }),
    password: z.string({
      error: "Password is required",
    }),
    role: z
      .enum(["attendee", "organizer"], {
        error: "Role must be either 'attendee' or 'organizer'",
      })
      .default("attendee"),
  }),
});

// User login zod
export const logInZod = z.object({
  body: z.object({
    email: z.string({
      error: "Email is required",
    }),
    password: z.string({
      error: "Password is required",
    }),
  }),
});
