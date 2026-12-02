import { pool } from "../../config/db";

// Find event by id
export const findEventById = async (eventId: number) => {
  const result = await pool.query(
    `SELECT id, organizer_id, date, available_seats, price FROM events WHERE id = $1`,
    [eventId],
  );
  return result?.rows[0] || null;
};

// Update seat for booking
export const decreaseAvailableSeats = async (
  eventId: number,
  tickets: number,
) => {
  await pool.query(
    `UPDATE events SET available_seats = available_seats - $1 WHERE id = $2`,
    [tickets, eventId],
  );
};

// Create booking an event
export const createBooking = async (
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
  return result?.rows[0];
};

// Get requested user booking
export const findBookingsByAttendeeId = async (attendeeId: number) => {
  const result = await pool.query(
    `SELECT
       bookings.id,
       bookings.tickets_booked,
       bookings.total_price,
       bookings.status,
       bookings.created_at,
       events.id       AS event_id,
       events.title    AS event_title,
       events.date     AS event_date,
       events.location AS event_location
     FROM bookings
     JOIN events ON events.id = bookings.event_id
     WHERE bookings.attendee_id = $1
     ORDER BY bookings.created_at DESC, bookings.id DESC`,
    [attendeeId],
  );
  return result?.rows;
};

// Find booking by id for cancel
export const findBookingById = async (bookingId: number) => {
  const result = await pool.query(
    `SELECT
       bookings.id,
       bookings.event_id,
       bookings.attendee_id,
       bookings.tickets_booked,
       bookings.status,
       events.date AS event_date
     FROM bookings
     INNER JOIN events ON events.id = bookings.event_id
     WHERE bookings.id = $1`,
    [bookingId],
  );
  return result?.rows[0] || null;
};

// Cancel requested user's booking
export const cancelBookingById = async (bookingId: number) => {
  const result = await pool.query(
    `UPDATE bookings SET status = 'cancelled' WHERE id = $1 RETURNING *`,
    [bookingId],
  );
  return result?.rows[0];
};

// After cancel booking increase the event seat
export const increaseAvailableSeats = async (
  eventId: number,
  tickets: number,
) => {
  await pool.query(
    `UPDATE events SET available_seats = available_seats + $1 WHERE id = $2`,
    [tickets, eventId],
  );
};
