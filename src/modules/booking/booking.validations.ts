import { z } from "zod";

export const createBookingZod = z.object({
  body: z.object({
    event_id: z
      .number({ error: "Event id is required as number" })
      .int("Event id must be a integer number")
      .positive("Event id must be greater than 0"),
    tickets_booked: z
      .number({ error: "Tickets booked is required as number" })
      .int("Tickets must be a integer number")
      .positive("Tickets must be greater than 0"),
  }),
});
