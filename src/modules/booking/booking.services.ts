import { AppError } from "../../errorFormating/appError";
import {
  decreaseAvailableSeats,
  findEventById,
  insertBooking,
} from "./booking.repository";

// create event service
export const createBookingService = async (
  userId: number,
  eventId: number,
  tickets: number,
) => {
  console.log(userId, eventId, tickets);
  // 1. Find the event
  const event = await findEventById(eventId);
  if (!event) throw new AppError("Event not found");

  // 2. Organizer can't book own event
  if (event.organizer_id === userId) {
    throw new AppError("Organizers cannot book their own events");
  }

  // 3. Event already passed
  if (new Date(event.date) <= new Date()) {
    throw new AppError("This event has already passed");
  }

  // 4. Enough seats
  if (event.available_seats < tickets) {
    throw new AppError("Not enough seats available");
  }

  // 5. Total price
  const totalPrice = Number(event.price) * tickets;

  // 6. Decrease seats, then create the booking
  await decreaseAvailableSeats(eventId, tickets);
  const result = await insertBooking(eventId, userId, tickets, totalPrice);

  return result;
};
