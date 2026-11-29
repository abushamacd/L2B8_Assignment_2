import express from "express";
import reqValidetor from "../../middleware/reqValidetor";
import { signUpZod } from "./auth.validations";
import { signUp } from "./auth.controllers";
const router = express.Router();

router.route("/signup").post(reqValidetor(signUpZod), signUp);

export default router;
