import express from "express";
import reqValidetor from "../../middleware/reqValidetor";
import { logInZod, signUpZod } from "./auth.validations";
import { logIn, signUp } from "./auth.controllers";

const router = express.Router();

router.route("/signup").post(reqValidetor(signUpZod), signUp);
router.route("/login").post(reqValidetor(logInZod), logIn);

export default router;
