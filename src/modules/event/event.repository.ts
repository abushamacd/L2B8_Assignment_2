import { pool } from "../../config/db";
import { AppError } from "../../errorFormating/appError";
import type { IEventData } from "./event.interfaces";

// create event repository
export const createEventRepo = async (
  payload: IEventData,
  organizerId: number,
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const result = await pool.query(
    `INSERT INTO events
      (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
     VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
     RETURNING *`,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      organizerId,
    ],
  );

  return result.rows[0];
};

// get events repository
export const getEventsRepo = async (search: string | undefined) => {
  const result = await pool.query(
    `SELECT * FROM events
   WHERE ($1::text IS NULL OR title ILIKE $1 OR description ILIKE $1)
   ORDER BY created_at DESC`,
    [search ? `%${search}%` : null],
  );
  return result.rows;
};

// get events repository
export const getEventRepo = async (id: number) => {
  const result = await pool.query(
    `SELECT
      events.*,
      users.id    AS organizer_user_id,
      users.name  AS organizer_name,
      users.email AS organizer_email
    FROM events
    INNER JOIN users ON users.id = events.organizer_id
    WHERE events.id = $1`,
    [id],
  );
  return result;
};

// Event delete
export const findEventById = async (id: number) => {
  const result = await pool.query(
    `SELECT id, organizer_id FROM events WHERE id = $1`,
    [id],
  );
  return result.rows[0] || null;
};

export const hasConfirmedBookings = async (
  eventId: number,
): Promise<boolean> => {
  const result = await pool.query(
    `SELECT 1 FROM bookings WHERE event_id = $1 AND status = 'confirmed' LIMIT 1`,
    [eventId],
  );
  return result.rows.length > 0;
};

export const deleteEventById = async (eventId: number): Promise<void> => {
  await pool.query(`DELETE FROM events WHERE id = $1`, [eventId]);
};
