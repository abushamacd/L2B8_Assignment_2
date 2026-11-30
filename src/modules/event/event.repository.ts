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
