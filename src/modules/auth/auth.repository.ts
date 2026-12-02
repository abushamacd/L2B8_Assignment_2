import { pool } from "../../config/db";
import type { IUser } from "../../interface/user";
import type { IAuthSignin } from "./auth.interfaces";

// Check the email
export const checkEmail = async (email: string) => {
  const result = await pool.query(
    `
    SELECT * FROM users WHERE email=$1  
    `,
    [email],
  );
  delete result?.rows[0]?.password;
  return result?.rows[0];
};

// Create user
export const createUser = async (payload: IUser) => {
  const { name, email, password, role } = payload;

  const result = await pool.query(
    `
  INSERT INTO users (name, email, password,role)
  VALUES ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING * 
    `,
    [name, email, password, role],
  );
  delete result?.rows[0]?.password;
  return result?.rows[0];
};

// User login
export const loginUser = async (payload: IAuthSignin) => {
  const result = await pool.query(
    `
    SELECT * FROM users WHERE email=$1  
      `,
    [payload?.email],
  );

  return result?.rows[0];
};
