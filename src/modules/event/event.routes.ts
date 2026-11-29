import express from "express";
import reqValidetor from "../../middleware/reqValidetor";
import { logIn, signUp } from "./event.controllers";
import { ENUM_USER_ROLE } from "../../enums/user";
import auth from "../../middleware/auth";
import { createEventZod } from "./event.validations";
const router = express.Router();

router
  .route("/")
  .post(auth(ENUM_USER_ROLE.ORGANIZER), reqValidetor(createEventZod), signUp);

export default router;
