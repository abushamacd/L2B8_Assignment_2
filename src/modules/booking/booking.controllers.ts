import { type Request, type Response } from "express";
import { sendRes } from "../../utils/sendRes";
import { tryCatch } from "../../utils/tryCatch";
import { createBookingService } from "./booking.services";

// create event controller
export const createBooking = tryCatch(async (req: Request, res: Response) => {
  const { event_id, tickets_booked } = req.body;

  const result = await createBookingService(
    req.user?.id,
    event_id,
    tickets_booked,
  );

  sendRes(res, {
    success: true,
    message: `Book event successfully`,
    data: result,
  });
});
