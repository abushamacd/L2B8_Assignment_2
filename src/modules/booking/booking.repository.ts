import { pool } from "../../config/db";

// booking.repository.ts
export const findEventById = async (eventId: number) => {
  // console.log(eventId);
  const result = await pool.query(
    `SELECT id, organizer_id, date, available_seats, price FROM events WHERE id = $1`,
    [eventId],
  );
  return result.rows[0] || null;
};

export const decreaseAvailableSeats = async (
  eventId: number,
  tickets: number,
) => {
  await pool.query(
    `UPDATE events SET available_seats = available_seats - $1 WHERE id = $2`,
    [tickets, eventId],
  );
};

export const insertBooking = async (
  eventId: number,
  attendeeId: number,
  tickets: number,
  totalPrice: number,
) => {
  const result = await pool.query(
    `INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [eventId, attendeeId, tickets, totalPrice],
  );
  return result.rows[0];
};
