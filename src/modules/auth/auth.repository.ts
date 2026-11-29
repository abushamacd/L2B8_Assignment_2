import { pool } from "../../config/db";
import { AppError } from "../../errorFormating/appError";
import type { IUser } from "../../interface/user";

// sign up repository
export const signUpRepo = async (payload: IUser) => {
  const { name, email, password, role } = payload;
  const hasEmail = await pool.query(
    `
    SELECT * FROM users WHERE email=$1  
      `,
    [email],
  );

  if (hasEmail?.rows[0]?.email === email) {
    throw new AppError("Email already registered");
  }

  const result = await pool.query(
    `
  INSERT INTO users (name, email, password,role)
  VALUES ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING * 
    `,
    [name, email, password, role],
  );
  delete result.rows[0].password;
  return result.rows[0];
};
