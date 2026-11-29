import bcrypt from "bcryptjs";
import type { IEventData, IEventRes } from "./event.interfaces";
import { AppError } from "../../errorFormating/appError";
import config from "../../config/env";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { createEventRepo } from "./event.repository";

// sign up service
export const createEventService = async (
  payload: IEventData,
  organizerId: number,
): Promise<IEventRes> => {
  const result = await createEventRepo(payload, organizerId);

  return result;
};
