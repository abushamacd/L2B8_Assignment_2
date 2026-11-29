import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import type { Role } from "../enums/user";
import config from "../config/env";
import { pool } from "../config/db";
import { AppError } from "../errorFormating/appError";
import type { AuthUser } from "../modules/auth/auth.interfaces";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const header = req.headers?.authorization;

      const token = header?.startsWith("Bearer ")
        ? header.slice(7).trim()
        : header?.trim();

      if (!token) {
        throw new AppError("You are not authorized");
      }

      const decode = jwt.verify(
        token as string,
        config.jwt_secret,
      ) as JwtPayload;

      const user = await pool.query(
        `
        SELECT * FROM users WHERE id=$1
        `,
        [decode.id],
      );

      if (user.rowCount === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found!!",
        });
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        return res.status(401).json({
          success: false,
          message: "You have no permission",
        });
      }

      req.user = decode;

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;
