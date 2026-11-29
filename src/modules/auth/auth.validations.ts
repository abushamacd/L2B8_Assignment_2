import { z } from "zod";

export const signUpZod = z.object({
  body: z.object({
    name: z.string({
      error: "Name is required",
    }),
    email: z.string({
      error: "Email is required",
    }),
    phone: z.string({
      error: "Phone number is required",
    }),
    password: z.string({
      error: "Password is required",
    }),
  }),
});
