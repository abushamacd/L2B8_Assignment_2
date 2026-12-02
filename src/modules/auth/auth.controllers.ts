import type { Request, Response } from "express";
import { sendRes } from "../../utils/sendRes";
import { tryCatch } from "../../utils/tryCatch";
import { signInService, signUpService } from "./auth.services";
import type { IUserRes } from "../../interface/user";
import type { ILoginData } from "./auth.interfaces";

// User sign up
export const signUp = tryCatch(async (req: Request, res: Response) => {
  const result = await signUpService(req.body);
  sendRes<IUserRes>(res, {
    success: true,
    message: `User registered successfully`,
    data: result,
  });
});

// User login
export const logIn = tryCatch(async (req: Request, res: Response) => {
  const result = await signInService(req.body);
  sendRes<ILoginData>(res, {
    success: true,
    message: `Login successfully`,
    data: result,
  });
});
