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
import type { IEventRes } from "./event.interfaces";

// create event controller
export const createEvent = tryCatch(async (req: Request, res: Response) => {
  const result = await createEventService(req.body, req.user!.id);
  sendRes<IEventRes>(res, {
    success: true,
    message: `Event create successfully`,
    data: result,
  });
});

// create event controller
export const getEvents = tryCatch(async (req: Request, res: Response) => {
  const search =
    typeof req.query.search === "string" ? req.query.search : undefined;
  const result = await getEventsService(search);
  sendRes(res, {
    success: true,
    message: `Events get successfully`,
    data: result,
  });
});

// create event controller
export const getEvent = tryCatch(async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const result = await getEventService(id);
  sendRes(res, {
    success: true,
    message: `Events get successfully`,
    data: result,
  });
});

// update event controller
export const updateEvent = tryCatch(async (req: Request, res: Response) => {
  const eventId = Number(req.params.id);
  const result = await updateEventService(eventId, req.user?.id, req.body);
  sendRes(res, {
    success: true,
    message: `Events update successfully`,
    data: result,
  });
});

// delete event controller
export const deleteEvent = tryCatch(async (req: Request, res: Response) => {
  const eventId = Number(req.params.id);
  const result = await deleteEventService(eventId, req.user?.id);
  sendRes(res, {
    success: true,
    message: `Events delete successfully`,
    data: result,
  });
});
