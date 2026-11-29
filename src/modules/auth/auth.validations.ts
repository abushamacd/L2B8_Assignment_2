import { z } from "zod";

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
  }),
});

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
