import bcrypt from "bcryptjs";
import type { IEventData, IEventRes } from "./event.interfaces";
import { AppError } from "../../errorFormating/appError";
import config from "../../config/env";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { createEventRepo, getEventsRepo } from "./event.repository";

// create event service
export const createEventService = async (
  payload: IEventData,
  organizerId: number,
): Promise<IEventRes> => {
  const result = await createEventRepo(payload, organizerId);

  return result;
};

// create event service
export const getEventsService = async (payload: string | undefined) => {
  const result = await getEventsRepo(payload);
  return result;
};
