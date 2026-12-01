import { pool } from "../../config/db";
import { AppError } from "../../errorFormating/appError";
import type { IUser } from "../../interface/user";
import type { IAuthSignin } from "./auth.interfaces";

// User sign up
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

// User login
export const logInRepo = async (payload: IAuthSignin) => {
  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1  
      `,
    [payload?.email],
  );

  return user.rows[0];
};
