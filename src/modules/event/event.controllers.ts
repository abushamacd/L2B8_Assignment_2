import { type Request, type Response } from "express";
import { sendRes } from "../../utils/sendRes";
import { tryCatch } from "../../utils/tryCatch";
import { signInService, signUpService } from "./event.services";
import type { IUser, IUserRes } from "../../interface/user";
import type { ILoginData } from "./event.interfaces";

// sign up controller
export const signUp = tryCatch(async (req: Request, res: Response) => {
  const result = await signUpService(req.body);
  sendRes<IUserRes>(res, {
    success: true,
    message: `Sign up successfully`,
    data: result,
  });
});

// login controller
export const logIn = tryCatch(async (req: Request, res: Response) => {
  const result = await signInService(req.body);
  sendRes<ILoginData>(res, {
    success: true,
    message: `Login successfully`,
    data: result,
  });
});
