import express from "express";
import reqValidetor from "../../middleware/reqValidetor";
import {
  createEvent,
  deleteEvent,
  getEvent,
  getEvents,
  updateEvent,
} from "./event.controllers";
import { ENUM_USER_ROLE } from "../../enums/user";
import auth from "../../middleware/auth";
import { createEventZod } from "./event.validations";
const router = express.Router();

router
  .route("/")
  .post(
    auth(ENUM_USER_ROLE.ORGANIZER),
    reqValidetor(createEventZod),
    createEvent,
  )
  .get(getEvents);

router
  .route("/:id")
  .get(getEvent)
  .patch(auth(ENUM_USER_ROLE.ORGANIZER), updateEvent)
  .delete(auth(ENUM_USER_ROLE.ORGANIZER), deleteEvent);

export default router;
