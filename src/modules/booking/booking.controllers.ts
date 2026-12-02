import { type Request, type Response } from "express";
import { sendRes } from "../../utils/sendRes";
import { tryCatch } from "../../utils/tryCatch";
import {
  cancelBookingService,
  createBookingService,
  getUserBookingsService,
} from "./booking.services";
import type { IBookingRes } from "./booking.interfaces";

// Create event
export const createBooking = tryCatch(async (req: Request, res: Response) => {
  const { event_id, tickets_booked } = req.body;

  const result = await createBookingService(
    req.user?.id,
    event_id,
    tickets_booked,
  );

  sendRes<IBookingRes>(res, {
    success: true,
    message: `Book event successfully`,
    data: result,
  });
});

// get user's bookings
export const getUserBookings = tryCatch(async (req: Request, res: Response) => {
  const { event_id, tickets_booked } = req.body;

  const result = await getUserBookingsService(req.user?.id);

  sendRes(res, {
    success: true,
    message: `Bookings retrieved successfully`,
    data: result,
  });
});

// cancle user's booking
export const cancleUserBooking = tryCatch(
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const result = await cancelBookingService(id, req.user?.id);

    sendRes(res, {
      success: true,
      message: `Booking cancle successfully`,
      data: result,
    });
  },
);
