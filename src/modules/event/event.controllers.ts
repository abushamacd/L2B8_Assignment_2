import { type Request, type Response } from "express";
import { sendRes } from "../../utils/sendRes";
import { tryCatch } from "../../utils/tryCatch";
import {
  createEventService,
  deleteEventService,
  getEventService,
  getEventsService,
  updateEventService,
} from "./event.services";
import type { IEventRes, IEventWithOrganizer } from "./event.interfaces";

// Create event
export const createEvent = tryCatch(async (req: Request, res: Response) => {
  const result = await createEventService(req.body, req.user?.id);
  sendRes<IEventRes>(res, {
    success: true,
    message: `Event created successfully`,
    data: result,
  });
});

// Get all events
export const getEvents = tryCatch(async (req: Request, res: Response) => {
  const search =
    typeof req.query.search === "string" ? req.query.search : undefined;
  const result = await getEventsService(search);
  sendRes<IEventRes[]>(res, {
    success: true,
    message: `Events retrieved successfully`,
    data: result,
  });
});

// Get event by Id
export const getEvent = tryCatch(async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const result = await getEventService(id);
  sendRes<IEventWithOrganizer>(res, {
    success: true,
    message: `Events retrieved successfully`,
    data: result,
  });
});

// Update event
export const updateEvent = tryCatch(async (req: Request, res: Response) => {
  const eventId = Number(req.params.id);
  const result = await updateEventService(eventId, req.user?.id, req.body);
  sendRes<IEventRes>(res, {
    success: true,
    message: `Events update successfully`,
    data: result,
  });
});

// Delete event
export const deleteEvent = tryCatch(async (req: Request, res: Response) => {
  const eventId = Number(req.params.id);
  const result = await deleteEventService(eventId, req.user?.id);
  sendRes<null>(res, {
    success: true,
    message: `Event deleted successfully`,
    data: result,
  });
});
