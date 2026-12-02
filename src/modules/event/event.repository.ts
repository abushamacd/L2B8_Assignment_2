import { pool } from "../../config/db";
import { AppError } from "../../errorFormating/appError";
import { updateable_fields } from "./event.constants";
import type { IEventData } from "./event.interfaces";

// Create event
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

  return result?.rows[0];
};

// Get all events
export const getEventsRepo = async (search: string | undefined) => {
  const result = await pool.query(
    `SELECT * FROM events
   WHERE ($1::text IS NULL OR title ILIKE $1 OR description ILIKE $1)
   ORDER BY created_at DESC`,
    [search ? `%${search}%` : null],
  );
  return result.rows;
};

// Get event by Id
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
  return result?.rows[0];
};

// Event find by Id
export const findEventById = async (id: number) => {
  const result = await pool.query(
    `SELECT id, organizer_id FROM events WHERE id = $1`,
    [id],
  );
  return result.rows[0] || null;
};

// Find booked event
export const hasConfirmedBookings = async (
  eventId: number,
): Promise<boolean> => {
  const result = await pool.query(
    `SELECT 1 FROM bookings WHERE event_id = $1 AND status = 'confirmed' LIMIT 1`,
    [eventId],
  );
  return result.rows.length > 0;
};

// Delete event
export const deleteEventById = async (eventId: number): Promise<void> => {
  await pool.query(`DELETE FROM events WHERE id = $1`, [eventId]);
};

// Get sold tickets
export const getSoldTickets = async (eventId: number): Promise<number> => {
  const result = await pool.query(
    `SELECT COALESCE(SUM(tickets_booked), 0)::int AS sold
     FROM bookings
     WHERE event_id = $1 AND status = 'confirmed'`,
    [eventId],
  );
  return result.rows[0].sold;
};

// Update event
export const updateEventById = async (
  id: number,
  fields: Record<string, unknown>,
) => {
  const setParts: string[] = [];
  const values: unknown[] = [];

  for (const column of updateable_fields) {
    if (fields[column] !== undefined) {
      values.push(fields[column]);
      setParts.push(`${column} = $${values.length}`);
    }
  }

  values.push(id);

  const result = await pool.query(
    `UPDATE events SET
       title           = COALESCE($1, title),
       description     = COALESCE($2, description),
       category        = COALESCE($3, category),
       date            = COALESCE($4, date),
       location        = COALESCE($5, location),
       total_seats     = COALESCE($6, total_seats),
       available_seats = COALESCE($7, available_seats),
       price           = COALESCE($8, price)
     WHERE id = $9
     RETURNING *`,
    [
      fields.title ?? null,
      fields.description ?? null,
      fields.category ?? null,
      fields.date ?? null,
      fields.location ?? null,
      fields.total_seats ?? null,
      fields.available_seats ?? null,
      fields.price ?? null,
      id,
    ],
  );
  return result.rows[0];
};
