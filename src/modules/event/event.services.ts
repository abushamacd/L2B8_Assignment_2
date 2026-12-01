import bcrypt from "bcryptjs";
import type { IEventData, IEventRes } from "./event.interfaces";
import { AppError } from "../../errorFormating/appError";
import config from "../../config/env";
import jwt, { type JwtPayload } from "jsonwebtoken";
import {
  createEventRepo,
  deleteEventById,
  findEventById,
  getEventRepo,
  getEventsRepo,
  hasConfirmedBookings,
} from "./event.repository";
import { updateable_fields } from "./event.constants";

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

// update event service
export const updateEventService = async (
  eventId: number,
  userId: number,
  payload: Record<string, unknown>,
) => {
  const fields: Record<string, unknown> = {};
  for (const field of updateable_fields) {
    if (payload?.[field] !== undefined) {
      fields[field] = payload[field];
    }
  }

  if (Object.keys(fields).length === 0) {
    throw new AppError("At least one updatable field is required");
  }
};

// delete event service
export const getEventService = async (id: number) => {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event id");
  }

  const result = await getEventRepo(id);
  const row = result.rows[0];
  if (!row) {
    throw new AppError("Event not found");
  }

  const { organizer_user_id, organizer_name, organizer_email, ...event } = row;

  return {
    ...event,
    organizer: {
      id: organizer_user_id,
      name: organizer_name,
      email: organizer_email,
    },
  };

  return result;
};

// get event service
export const deleteEventService = async (eventId: number, userId: number) => {
  console.log(eventId, userId);
  if (!Number.isInteger(eventId) || eventId <= 0) {
    throw new AppError("Invalid event id");
  }

  const event = await findEventById(eventId);
  if (!event) {
    throw new AppError("Event not found");
  }

  if (event.organizer_id !== userId) {
    throw new AppError("You are not the event owner");
  }

  const confirmed = await hasConfirmedBookings(eventId);

  if (confirmed) {
    throw new AppError("Cannot delete an event that has confirmed bookings");
  }

  await deleteEventById(eventId);
  return null;
};
