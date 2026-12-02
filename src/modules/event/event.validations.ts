import { z } from "zod";

export const createEventZod = z.object({
  body: z.object({
    title: z.string({ error: "Title is required" }),
    description: z.string({ error: "Description is required" }),
    category: z.string({ error: "Category is required" }),
    date: z.iso.datetime({ error: "Valid date is required" }),
    location: z.string({ error: "Location is required" }),
    total_seats: z
      .number({ error: "Total seats is required as number" })
      .int("Total seats must be a intiger number")
      .positive("Total seats must be greater than 0"),
    price: z
      .number({ error: "Price is required as number" })
      .min(0, "Price must be 0 or greater")
      .refine(
        (v) => Math.round(v * 100) === v * 100,
        "Price can have at most 2 decimal places",
      ),
  }),
});
