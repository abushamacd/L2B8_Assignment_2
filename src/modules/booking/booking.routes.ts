import express from "express";
import reqValidetor from "../../middleware/reqValidetor";
import { createBookingZod } from "./booking.validations";
import { createBooking } from "./booking.controllers";
import auth from "../../middleware/auth";
const router = express.Router();

router.route("/").post(auth(), reqValidetor(createBookingZod), createBooking);

export default router;
